import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch06: readonly ModularComparisonSpec[] = [
  {
    "pairId": "cargo-and-freight-agents-vs-customs-brokers",
    "locale": "zh",
    "title": "货运代理与单证操作员 vs 报关员与企业关务：订舱单写 12 箱、装箱单写 11 箱，谁先动手",
    "shortTitle": "锁差异 vs 对申报",
    "description": "同一票货，订舱单 12 箱、装箱单 11 箱。货代操作要让这 1 箱的差异停在截单之前，报关岗要让申报值与实际货物一致。本文比较两岗在差异锁定、委托授权、申报主体与查验协作上的分界，并附一份只用纸面记录的差异处理练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "货运代理与单证操作员对「这票货在承运环节的文书与实际出货状态是否对齐」负责：订舱、截单、提单与装箱单的版本由他锁定，差异要交托运人确认。报关员与企业关务对「申报主体、委托范围和申报内容」负责：谁有资格申报、按谁的授权申报、申报值以哪份原件为准，是另一条线。箱数差 1 箱时，前者管这票货能不能按时上船，后者管申报值与货物是否一致；同一份装箱单，两个人看的是不同的问题。",
      "roleA": {
        "badgeTitle": "货运代理与单证操作员",
        "riasecLabel": "霍兰德 前三维 CER · 档案码 CE",
        "aliases": "招聘里写作海运操作、空运客服操作、单证内勤、报关助理、货代操作。岗位名只作检索。看实际工作说明是否有舱单、授权报关、时段协调或运费交接。",
        "keywords": "订舱与截单、提单草稿、装箱单版本、托运人确认"
      },
      "roleB": {
        "badgeTitle": "报关员与企业关务",
        "riasecLabel": "霍兰德 前三维 CER · 档案码 CE",
        "aliases": "招聘里写报关员、关务专员、进出口单证、关务主管。报关企业内做受托申报，与收发货人企业内部做关务，授权来源不同。",
        "keywords": "申报主体、委托书、商品编码、查验协作"
      },
      "interviewBoundaryTitle": "面谈先问三件事：差异谁锁、申报谁签、查验谁到场",
      "interviewBoundaryQuestions": [
        "发现单证数字不一致时，我有权暂停截单吗？还是要等主管？",
        "这家单位的申报由内部关务做，还是委托报关企业？我的名字会不会出现在委托书上？",
        "查验或改单发生时，谁到场、谁签字、费用由哪一方承担？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CE 与 CE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一票货过两道门：承运门与申报门",
      "summary": "货代线把舱位、单证与实物状态对齐，关务线把委托、编码与申报值对齐。两条线在同一份装箱单上相遇，但各自的放行条件不同。",
      "ariaLabel": "货运代理单证流程与报关申报流程的分工及交接节点",
      "leftZoneTitle": "承运这一侧",
      "leftSteps": [
        {
          "title": "接单与订舱",
          "detail": "按托运人委托订舱，锁定起运港、船名航次、箱型与件数，形成订舱确认"
        },
        {
          "title": "截单前核对",
          "detail": "把订舱单、装箱单、提单草稿与商业发票逐项对齐，件数、重量、体积不一致就停下来"
        },
        {
          "title": "差异回传与放单",
          "detail": "差异书面回传托运人，取得确认后改单；未确认前不放提单，也不替客户改数"
        }
      ],
      "centerZoneTitle": "同一份装箱单：件数、重量与申报要素",
      "upperBridge": {
        "title": "申报状态回货运端",
        "line1": "申报状态与查验通知",
        "line2": "改单或补充材料要求"
      },
      "lowerBridge": {
        "title": "托运资料交报关端",
        "line1": "提单草稿与装箱单版本",
        "line2": "贸易条款与收货人信息"
      },
      "rightZoneTitle": "申报这一侧",
      "rightSteps": [
        {
          "title": "核委托与主体",
          "detail": "确认申报主体是收发货人还是受委托报关企业，委托书范围与有效期是否覆盖本票"
        },
        {
          "title": "编制申报数据",
          "detail": "按发票、装箱单、提单与合同填申报要素，编码与价格来源留痕"
        },
        {
          "title": "申报后跟踪",
          "detail": "接收回执、配合查验、按海关要求改单，异常交责任方书面确认"
        }
      ]
    },
    "matrix": {
      "title": "都叫「跟单」，但一个保船期，一个保申报",
      "summary": "七行对照：责任对象、文书、交付、出错后果、节奏、入行与越界。后两行折叠，点开才显示。",
      "roleAColumn": "货代与单证",
      "roleBColumn": "报关与关务",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountable",
          "dimension": "对什么负责",
          "roleA": "这票货的文书与实际出货状态是否一致，能否按船期放单。",
          "roleB": "申报主体是否有资格、申报值是否与原件和货物一致。",
          "defaultVisible": true
        },
        {
          "id": "document",
          "dimension": "手上的核心文件",
          "roleA": "订舱确认、提单草稿、装箱单、商业发票、到港通知。",
          "roleB": "委托书、合同、发票、装箱单、提运单、申报要素表。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什么",
          "roleA": "一票能上船、能对账、状态可查的货。",
          "roleB": "一份主体合法、数据可追、能通过审核的申报。",
          "defaultVisible": true
        },
        {
          "id": "error",
          "dimension": "出错的代价",
          "roleA": "件数错会导致舱单与提单不符，改单费与滞箱费落在谁头上要争很久。",
          "roleB": "申报值错会触发改单、查验甚至处罚，责任落在申报主体。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "跟着船期与航班走，截单前后是高峰，船期落在夜间时要在非上班时间盯船。",
          "roleB": "跟着通关时效走，口岸与办公室两头跑，查验要临时到场。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行看什么",
          "roleA": "看能不能独立对完一票三单，知不知道自己没权改数。",
          "roleB": "看能不能说清申报主体与委托范围，编码判断有没有依据。",
          "defaultVisible": false
        },
        {
          "id": "line",
          "dimension": "最容易越界的一步",
          "roleA": "为了赶截单，按客户口头说的数改装箱单，不留书面确认。",
          "roleB": "以岗位名义替企业签字申报，或超出委托书范围办理。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "截单前 20 分钟，四份文件两个数",
      "summary": "纸面情境：一票海运整箱，订舱单写 12 箱，装箱单写 11 箱，商业发票写 12 箱。提单草稿按 11 箱出。船公司截单时间还剩 20 分钟。",
      "triggerLabel": "先改哪一份，谁说了算：",
      "triggerBody": "货代操作发现四份文件不一致。客户在电话里说「就 11 箱，装箱单是对的」。仓库回话说实际装柜 11 箱，第 12 箱留在库内待下一票。要不要按 11 箱放单，报关那边要不要同步改。",
      "triggerCaveat": "件数、时间与船期均为纸面设定，只用于练习差异锁定与授权确认，不对应任何真实提单、报关单或企业。",
      "rows": [
        {
          "stage": "先锁差异",
          "roleLabel": "货代与单证（模拟）",
          "tone": "roleA",
          "verifiedFacts": "订舱单 12 箱、装箱单 11 箱、发票 12 箱、提单草稿 11 箱；差异恰为 1 箱，且表内列的是四份运输或交易文件，未送舱单草稿在申报栏另列。",
          "openGaps": "客户口头说 11 箱，但没有书面确认；未送的申报草稿是否仍列第 12 箱，待两端核对。",
          "actionAndApproval": "暂停放单，把四份文件与仓库实装记录并排留存，请托运人以书面形式确认 11 箱，并注明第 12 箱去向。"
        },
        {
          "stage": "再对申报",
          "roleLabel": "报关与关务（模拟）",
          "tone": "roleB",
          "verifiedFacts": "本票申报尚未提交。报关委托书只包含申报和代缴税费，有效期至本月底。货代另凭托运人的订舱指示办理。",
          "openGaps": "申报还未送出，要核对草稿及发票是否仍按 12 箱。已经送出的另一个案件才要核提交状态与更正程序。",
          "actionAndApproval": "请收发货主体核对委托文件和实装记录。报关企业经办只准备草稿，由依法有权的申报主体在核对并签章后决定是否报送。"
        },
        {
          "stage": "谁签字收口",
          "roleLabel": "托运人与两岗会签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "差异 12 − 11 = 1 箱。装箱单 11 箱与实装一致。发票件数交原出单人核，题面没有申报金额。",
          "openGaps": "改单费用由谁承担未写进委托书；下一票是否合并第 12 箱没有安排。",
          "actionAndApproval": "承运文件由授权出单方在确认装载后更正，发票由原出单人签改。关务只更新未报草稿。两端复核后可按各自权限内部交件，海关放行另核。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这票处理干净",
      "recoveryAcceptanceCriteria": "各份单据的有效版可追溯，箱数和申报状态对齐，托运人书面确认留存，改单费用责任有记录。报关和承运资料各走授权复核，漏项仍待核。",
      "defenseLayerNote": "两岗的分界不在谁更细心，而在改错的对象不同：货代改的是承运文书，改错影响船期与费用；关务改的是申报数据，改错影响主体与合规。"
    },
    "payAndCerts": {
      "title": "薪酬：中国侧只有一套行业数，美国侧一个是精确职业、一个是母职业",
      "summary": "大陆用运输、仓储和邮政业年平均工资作背景，适用范围取决于用人单位行业。美国货代有单列职业数据，报关只有合规专员母类数据。",
      "salaryHeading": "先问这套数属于谁",
      "salaryBody": "国家统计局本页所引表没有单列两职，可核的是行业门类：2025 年城镇非私营单位「交通运输、仓储和邮政业」133,981 元／年，私营单位 73,133 元／年。两个职业在本页引用的都是这一张表，因此不存在两套数——把同一对数字相减得到零，说明的是口径相同，不是「两岗一样多」。若某家报关企业实际登记在租赁和商务服务业，它的工资会落在另一张行业表里，本页数字就不适用，须按签约单位的行业重新核。\n\n要核货运侧的同地待遇，先看负责订舱、异常跟进和交接中的哪几段。让人事把固定月薪、写入合同的保证月数、夜班加班与年度奖分列。夜班或周末轮值只按书面排班算；由工单追踪延伸到客户赔付建议的责任，另问是否列入职级。不同公司都叫货代操作，班次和服务范围仍可不同。\n\n看报关一侧，问签约主体是货运代理、专业报关还是货主内部。把材料录入、申报资料复核、客户授权和海关放行分开核，确认岗位能独立接哪种交件以及谁复核。比较同城同级聘书时，将保证的年收入除以合同工时，再把已确认的固定津贴、条件性奖金和未计薪待机单列。",
      "certs": [
        {
          "name": "报关单位备案与受托申报主体",
          "officialScope": "《海关进出口货物申报管理规定》明确申报主体为进出口货物收发货人或受委托的报关企业，受委托方须依授权范围办理，并对提交的单证负责。",
          "workplaceBoundary": "岗位名称不产生申报权。单证内勤、报关助理可以整理资料，正式申报须由具备主体资格的单位与有授权的经办人完成。",
          "verificationTips": "问清本单位是自行申报还是委托报关企业；委托书由谁签、覆盖哪些事项、有效期到哪天。",
          "officialLinks": [
            {
              "label": "海关进出口货物申报管理规定（海关总署第 277 号令）",
              "href": "https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=103077",
              "note": "第二条、第四条、第十四条界定申报主体、备案与委托责任。"
            },
            {
              "label": "海关货物申报政务服务办事指南",
              "href": "https://online.customs.gov.cn/static/pages/guides/000629002001/000629002001.html",
              "note": "申报受理范围与办理口径的官方入口。"
            }
          ]
        },
        {
          "name": "国际货运代理企业备案",
          "officialScope": "国际货运代理企业须按《国际货运代理企业备案（暂行）办法》办理备案，属企业组织义务，不是个人执业资格。",
          "workplaceBoundary": "企业完成备案，不等于每位员工都有对外签署或申报的权限；个人权限来自单位内部授权与岗位职责。",
          "verificationTips": "问清备案主体是哪家公司；外包或劳务合同下，你的签约单位与实际用工单位是否同一家。",
          "officialLinks": [
            {
              "label": "国际货运代理企业备案（暂行）办法",
              "href": "https://www.mofcom.gov.cn/zfxxgk/zc/gz/art/2021/art_fbb5e7fe0eef48d79f5168feb2166f0b.html",
              "note": "商务部发布，界定备案对象与义务。"
            },
            {
              "label": "北京市商务局 2026 年度国际货运代理企业业务备案通知",
              "href": "https://sw.beijing.gov.cn/tzgg/202604/t20260414_4581865.html",
              "note": "具名地区与年度的备案办理样本，其他地区按其主管部门通知执行。"
            }
          ]
        },
        {
          "name": "美国侧：个人报关执照（CBP）",
          "officialScope": "美国海关与边境保护局要求个人执照申请人满足公民身份、年龄、品行、通过执照考试并在合格后三年内申请等条件，经调查批准后取得。",
          "workplaceBoundary": "在报关行工作不等于持照；持照人另有「负责监督」义务。中国境内岗位不适用该执照，本行仅作跨境岗位对照。",
          "verificationTips": "看到「报关员」头衔时，问清是美国执照、企业资质，还是仅内部制单岗。",
          "officialLinks": [
            {
              "label": "CBP Customs Broker Guidance",
              "href": "https://www.cbp.gov/sites/default/files/2025-08/Version%202.0%20-%20Customs%20Broker%20Guidance.pdf",
              "note": "执照、负责监督与报关业务范围的官方说明。"
            },
            {
              "label": "19 CFR Part 111 Customs Brokers",
              "href": "https://www.ecfr.gov/current/title-19/chapter-I/part-111",
              "note": "联邦法规原文，界定报关业务的边界。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "谈薪前先核四件事",
      "interviewChecklistQuestions": [
        {
          "label": "薪资结构",
          "question": "固定月薪之外，有没有夜班津贴、截单加班费或按票计提？书面 Offer 上怎么分项？"
        },
        {
          "label": "定级依据",
          "question": "这家单位把报关资质、商品编码判断能力算进职级和奖金评定吗？"
        },
        {
          "label": "重复劳动占比",
          "question": "新人前半年主要做录单、复印、跑单，还是能接触整票判断？"
        },
        {
          "label": "同城折算",
          "question": "同城同类岗位给到的月薪、班次与通勤时间分别是多少？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：想练的手艺，与能接受的班",
      "summary": "技能栏看你愿不愿意为一票货的准确性负责；条件栏看你受不受得了船期与查验的打断。两栏互不计分。",
      "skillsHeading": "我想练成的手艺",
      "skillsOptions": [
        {
          "id": "doc-set",
          "track": "roleA",
          "label": "把一票的单证对成一份",
          "summary": "愿意逐项比对件数、重量、体积与收发货人，把差异写成一句话而不是凭印象改数。",
          "interviewQuestions": [
            "一票货一般要核几份文件？谁来复核我的核对结果？"
          ]
        },
        {
          "id": "carrier-talk",
          "track": "roleA",
          "label": "跟船公司打交道",
          "summary": "愿意在截单压力下向承运人确认舱位与改单规则，而不是把客户的话直接转过去。",
          "interviewQuestions": [
            "改单要走谁的审批？改单费怎么算？"
          ]
        },
        {
          "id": "hs-code",
          "track": "roleB",
          "label": "把编码判断讲出依据",
          "summary": "愿意为每个税号说明归类理由，保留商品说明、用途与材质证据。",
          "interviewQuestions": [
            "编码由谁最终确认？有争议时走什么程序？"
          ]
        },
        {
          "id": "inspection",
          "track": "roleB",
          "label": "陪查验并留记录",
          "summary": "愿意在口岸现场核对封志、件数与标签，把查验过程写成可复查的记录。",
          "interviewQuestions": [
            "查验由谁到场？产生的费用与时间怎么算？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "deadline",
          "track": "roleA",
          "label": "被截单时间追着跑",
          "summary": "能接受每天有几个固定时点必须交件，交不出就要解释。",
          "interviewQuestions": [
            "截单时间是固定的吗？忙季一天几票？"
          ]
        },
        {
          "id": "night",
          "track": "roleA",
          "label": "夜里盯船与值班",
          "summary": "能接受船期落在夜间，需要在非工作时间处理改单与到港通知。",
          "interviewQuestions": [
            "夜班或值班怎么轮？有没有补休？"
          ]
        },
        {
          "id": "policy-change",
          "track": "roleB",
          "label": "规则会变",
          "summary": "能接受申报要求与系统界面调整，需要持续重学，而不是一次学会用到底。",
          "interviewQuestions": [
            "政策更新由谁传达？有没有内部培训？"
          ]
        },
        {
          "id": "liability",
          "track": "roleB",
          "label": "签字要担责",
          "summary": "能接受自己的名字出现在申报记录上，出错要按授权范围说明。",
          "interviewQuestions": [
            "哪些文件需要我签？出错时单位怎么处理？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请对方讲一次最近发生的单证不一致：谁先发现、停了哪一步、最后谁签字放行？"
      ],
      "crossTrackNote": "两栏可以交叉勾，但别混着算分。用一票真实货物走一遍：你是更愿意守船期，还是更愿意守申报。",
      "offlinePrintHint": "打印后写下你能接受的每月夜班数、可承受的截单高峰频次，面谈时对照对方的实际排班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：11 箱还是 12 箱",
      "summary": "只用纸面记录，不登录任何系统。先算差异，再判谁能改，最后写放行条件。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 43-5011.00 货运代理任务",
          "href": "https://www.onetonline.org/link/details/43-5011.00",
          "note": "件数记录、运单核对与状态追踪的任务来源。"
        },
        {
          "label": "O*NET 13-1041.08 报关员任务",
          "href": "https://www.onetonline.org/link/details/13-1041.08",
          "note": "申报、归类与税费安排的任务来源。"
        },
        {
          "label": "海关总署｜进出境运输工具舱单管理办事指南",
          "href": "https://online.customs.gov.cn/static/pages/guides/000629018002/000629018002.html",
          "note": "舱单和总分提单的关联。题面只处理未送草稿。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "货代轨 · 锁差异",
        "instruction": "列出各单据的箱数、实装差值和书面确认人；对照舱单及提单草稿，写清改哪个栏、保留哪个栏以及留档原件。 两轨都说明内部交件与海关放行各需要什么。"
      },
      "taskB": {
        "title": "关务轨 · 对申报",
        "instruction": "写进口方、受托经办和授权范围；核实装箱数后写申报草案状态，并指出发票差异由谁核实。当前未报送，写清放行条件。 两轨都说明内部交件与海关放行各需要什么。"
      },
      "rubricTitle": "自查：一个数、两条边界",
      "rubricHeading": "两条共用加各轨一条",
      "rubricPassRule": "两条共用项都成立，且本轨那一条也成立，才算完成；把 12 箱写成实装数，本页退回。",
      "rubricItems": [
        "共用一｜算对：12 − 11 = 1 箱，差异为 1 箱，实装 11 箱。",
        "共用二｜书面确认、核签更正及两端复核齐备前，内部不交件；海关放行另核。",
        "货运｜舱单 12 改 11，提单保持 11，保留仓库原件。",
        "关务｜区分进口方与报关方，只拟 11 箱草案，发票差异留授权核实。"
      ],
      "sampleAnswerALabel": "货代轨样答：",
      "sampleAnswerA": "订舱单、发票、舱单草稿列 12 箱，装箱单列 11 箱，与实装一致，差一箱留库。留仓库原件与托运人书面确认。授权出单人将舱单改为 11，提单保持 11，发票交原出单方核签。书面确认、更正核准和两端复核齐备后才内部交件，海关放行另核。",
      "sampleAnswerBLabel": "关务轨样答：",
      "sampleAnswerB": "青屿采购委托海岬报关组编制申报并代缴税款。12−11 差一箱，按实装 11 拟未报草稿，送有权申报主体复核签章。发票由原出单方更正。书面确认、更正核签和两端复核齐备后才内部交件；海关放行另核。",
      "showPublicLinkNotes": true,
      "factSummary": "订舱单、商业发票和待送舱单草稿各列 12 箱，装箱单与提单草稿列 11 箱。仓库实装 11 箱，另留一箱，下一票尚未订舱。\n\n电话后，托运人补交书面确认，说明实装与留库状况。进口方青屿采购已授权海岬报关组编制申报和代缴税款。申报未提交。\n\n各授权出单人核签本方文件。内部交件前须齐备托运人书面确认、经批准的更正文件和两端复核。海关放行须另有记录，本题没有。"
    },
    "tools": {
      "title": "先确认你要守的是船期，还是申报",
      "summary": "同一天里，货代怕误船，关务怕申报对不上。四个入口按你手上的材料挑一个。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "单证与申报谁负责",
          "description": "把承运文书、申报主体与授权边界并排看。",
          "purposeHint": "两份招聘都写「熟悉进出口单证」，看不出差别时用。",
          "ctaLabel": "并排看两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "面谈前的核对页",
          "description": "把差异处理、申报主体与改单权限写成问题清单。",
          "purposeHint": "准备面试货代或关务岗，怕问不清权限时用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "文书核对偏好自评",
          "description": "看你更愿意追单证版本，还是更愿意钻规则条文。",
          "purposeHint": "两边都做过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "时限与担责适应测试",
          "description": "梳理你对截单压力与签字责任的接受度。",
          "purposeHint": "想进关务岗，但不确定能不能担责时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "货运代理与单证操作员",
          "href": "/zh/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "报关员与企业关务",
          "href": "/zh/career/jobs/customs-brokers"
        }
      ]
    },
    "faqs": [
      {
        "id": "diff-one-carton",
        "question": "订舱和装箱记录不一致，能直接改单吗？",
        "answer": "先把不一致的记录交给相应出单方核对。物流文件看所处运输环节和实际装运情况，申报文件还要核企业委托范围及有权提交人。没有书面更正前，保留原版与未结状态。"
      },
      {
        "id": "two-sides",
        "question": "两岗都跟进出口单证，转岗难吗？",
        "answer": "难点不在软件操作，而在责任对象换人。货代要对船期与承运文书负责，关务要对申报主体与申报值负责。从货代转关务，要重新学委托关系、编码归类与申报后果；从关务转货代，要重新学舱位、截单与承运人规则。"
      },
      {
        "id": "pay-gap",
        "question": "货代和关务岗位的待遇怎么比较？",
        "answer": "把底薪、加班、旺季津贴与计件绩效拆开。货代端可以核协调出入库、单据差异和异常升级是否入级；关务端核申报资料复核、授权层级和合规交付是否影响级别。只复制运单状态、接触不到短装或改单复核的岗位，容易缺少可证明的独立责任。以同城同级下的保证发薪月数与付费排班年化底薪，另列旺季工时与交通成本。行业均值和其他市场的父组不用于报两岗差额。"
      },
      {
        "id": "license",
        "question": "做报关一定要考证吗？",
        "answer": "中国大陆的申报资格落在单位主体上：收发货人自行申报，或委托已备案的报关企业，由有授权的经办人办理。岗位名称本身不产生申报权，制单、助理类岗位可以先做资料整理。\n\n同一家公司可以同时承接订舱和报关，但应分别核对它以什么身份接单。《国际货物运输代理业管理规定》第十七条将订舱、制单等列为可受托办理的业务，并要求需另行登记的业务按有关规定办理。《海关报关单位备案管理规定》第二条界定了在海关备案的单位。看录用通知时，确认岗位只做运输文件，还是也为已备案的主体准备报关资料，以及谁复核提交。"
      },
      {
        "id": "ai-boundary",
        "question": "AI 能替这两岗做什么？",
        "answer": "规则化的比对可以做：把订舱单、装箱单、发票的件数与重量逐项对出来，标出不一致的字段，生成待确认清单。不能替的是判断与担责：这一箱到底装没装、按哪个数申报、谁签这份委托，仍要有授权的人核原件。企业自报的智能制单与审单案例，说明的是该企业内部流程，不能推及其他公司。"
      },
      {
        "id": "overtime",
        "question": "加班多不多？",
        "answer": "取决于岗位落在哪个环节。截单前后、船期密集期与查验临时到场，是两岗共同的忙点。具体频次各公司差异很大，本页不给比例，面谈时直接问最近三个月的加班时长与补休方式。"
      },
      {
        "id": "career-path",
        "question": "做了几年单证，往上走是什么？",
        "answer": "货代侧的去向包括操作主管、航线或大客户协调，交付物从一票变成一条线；关务侧的去向包括关务主管、合规与贸易合规，交付物从一份申报变成一套内部规则。两条路的共同点是都要能解释「为什么这么定」，而不只是把表填完。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位年平均工资（表 2、表 5）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "交通运输、仓储和邮政业：非私营 133,981 元、私营 73,133 元。门类均值，两职引用同一张表。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读（统计范围与法人单位口径）",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与口径说明：城镇地区就业人数五人及以上法人单位。"
          }
        ]
      },
      {
        "id": "cn-rules",
        "title": "申报与备案依据",
        "links": [
          {
            "label": "海关进出口货物申报管理规定",
            "href": "https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=103077",
            "note": "申报主体、备案与受委托报关的责任划分。"
          },
          {
            "label": "海关货物申报政务服务办事指南",
            "href": "https://online.customs.gov.cn/static/pages/guides/000629002001/000629002001.html",
            "note": "受理范围与办理要求。"
          },
          {
            "label": "国际货运代理企业备案（暂行）办法",
            "href": "https://www.mofcom.gov.cn/zfxxgk/zc/gz/art/2021/art_fbb5e7fe0eef48d79f5168feb2166f0b.html",
            "note": "企业备案义务，与个人申报权限分开判断。"
          },
          {
            "label": "国家行政法规库｜国际货物运输代理业管理规定第十七条",
            "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=404",
            "note": "订舱、制单及其他可受托业务的范围，并保留专项登记要求。"
          },
          {
            "label": "海关总署第253号令｜报关单位备案管理规定",
            "href": "https://www.gov.cn/zhengce/zhengceku/2021-11/23/5652669/files/4144f2344eee4c7b9391b8498d1ce937.pdf",
            "note": "第二条界定进出口货物收发货人和报关企业的备案主体。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "任务与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜43-5011.00 货运代理",
            "href": "https://www.onetonline.org/link/details/43-5011.00",
            "note": "件数记录、运单核对与状态追踪的任务来源。"
          },
          {
            "label": "O*NET OnLine｜13-1041.08 报关员",
            "href": "https://www.onetonline.org/link/details/13-1041.08",
            "note": "申报、归类与税费安排的任务来源；工资与就业以母职业口径发布。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码同为 CE 的出处；同码不代表同岗，也不表示可排序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美国工资、预测与执照",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，覆盖工资与薪金雇员，不含自雇。"
          },
          {
            "label": "BLS｜OEWS 分位数说明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五档分位的定义与读法。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年变化与年均空缺，与 OEWS 在岗数不是同一统计量。"
          },
          {
            "label": "CBP｜报关执照资格说明",
            "href": "https://www.help.cbp.gov/s/article/Article-1012?language=en_US",
            "note": "个人执照的申请条件，适用于美国法域。"
          }
        ]
      },
      {
        "id": "moe-freight-and-customs-training",
        "title": "教育部双岗培养与岗位面向",
        "links": [
          {
            "label": "教育部｜国际货运代理专业教学标准",
            "href": "https://www.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zyjyzyjxbz/zyjyzyjxbz_zz/zz_cjsmdl/cjsmdl_wll/202502/P020250207458123572186.pdf",
            "note": "第 5 节把货运代理服务员、报关专业人员和对应岗位群放在同一行业表，区分订舱、配载与申报。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cargo-and-freight-agents-vs-customs-brokers",
    "locale": "en",
    "title": "Cargo and Freight Agents vs. Customs Brokers: one carton missing, two different signatures",
    "shortTitle": "Lock the count vs file the entry",
    "description": "A booking says 12 cartons, the packing list says 11. The freight agent has to stop the discrepancy before cutoff; the broker has to keep the entry consistent with the goods. This comparison separates shipment control from declaration authority, with a paper-only exercise on reconciling four documents.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A cargo and freight agent owns whether the shipment record matches what actually moved: booking, cutoff, bill of lading and packing list are reconciled on that desk. A customs broker owns whether the entry is filed by someone entitled to file it, within the scope a client authorized, using values traceable to source documents. When counts disagree, the agent answers whether the freight can sail; the broker answers whether the declaration can stand. Both stamp the same file, and they are not stamping the same thing.",
      "roleA": {
        "badgeTitle": "Cargo and Freight Agents",
        "riasecLabel": "Holland top 3 CER · profile code CE",
        "aliases": "Posted as air export agent, air import agent, freight operations coordinator, import transportation agent. Ground operations add physical handling; forwarding desks lean toward billing and carrier follow-up.",
        "keywords": "booking and cutoff, air waybill, piece count, carrier follow-up"
      },
      "roleB": {
        "badgeTitle": "Customs Brokers",
        "riasecLabel": "Holland top 3 CER · profile code CE",
        "aliases": "Posted as entry writer, brokerage agent, import specialist, trade compliance analyst. Only some of these sit under a licensed broker with responsible supervision.",
        "keywords": "entry filing, classification, power of attorney, corrections"
      },
      "interviewBoundaryTitle": "Three questions before you accept either seat",
      "interviewBoundaryQuestions": [
        "Can I hold a shipment when the documents disagree, or does a supervisor decide?",
        "Is the entry filed in house or through a licensed brokerage, and whose name goes on the authorization?",
        "Who attends an exam, signs a correction and absorbs the fee when the entry has to be amended?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CE and CE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One shipment, two gates: carrier release and entry acceptance",
      "summary": "The operations desk aligns space, documents and physical status. The brokerage desk aligns authorization, classification and declared value. They meet on the same packing list with different release conditions.",
      "ariaLabel": "Freight operations flow and customs entry flow with two handoff points",
      "leftZoneTitle": "Operations desk",
      "leftSteps": [
        {
          "title": "Book and confirm",
          "detail": "Secure space against the shipper's instruction and fix vessel, flight, container type and piece count on the booking record"
        },
        {
          "title": "Reconcile before cutoff",
          "detail": "Compare booking, packing list, draft bill of lading and invoice line by line; stop when pieces, weight or volume diverge"
        },
        {
          "title": "Return the gap and release",
          "detail": "Send the discrepancy in writing, amend only after the shipper confirms, and hold the bill until that confirmation lands"
        }
      ],
      "centerZoneTitle": "Same packing list: pieces, weight, declared elements",
      "upperBridge": {
        "title": "Entry status to the cargo team",
        "line1": "Accepted, held or referred for exam",
        "line2": "Correction or additional document request"
      },
      "lowerBridge": {
        "title": "Shipping records to the broker",
        "line1": "Draft bill of lading and packing list version",
        "line2": "Terms of sale and consignee details"
      },
      "rightZoneTitle": "Brokerage desk",
      "rightSteps": [
        {
          "title": "Confirm who may file",
          "detail": "Establish whether the importer files or a brokerage does, and whether the power of attorney covers this shipment and period"
        },
        {
          "title": "Build the entry",
          "detail": "Populate declared elements from invoice, packing list, bill and contract; record where the classification and value came from"
        },
        {
          "title": "Follow through",
          "detail": "Read the response, support an exam, file a correction when required, and route exceptions to the party that owns them"
        }
      ]
    },
    "matrix": {
      "title": "Both chase paperwork, one protects the sailing, one protects the entry",
      "summary": "Seven rows: accountability, documents, output, cost of error, rhythm, entry path and the step most likely to overreach. The last two stay folded until opened.",
      "roleAColumn": "Freight operations",
      "roleBColumn": "Brokerage and trade compliance",
      "expandButtonLabel": "Show 2 more: How people get in, Where people step over the line",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "owns",
          "dimension": "What the desk owns",
          "roleA": "Whether the shipment record matches the freight that actually moved, in time for cutoff.",
          "roleB": "Whether the entry was filed by an authorized party, on values traceable to source documents.",
          "defaultVisible": true
        },
        {
          "id": "documents",
          "dimension": "Documents in play",
          "roleA": "Booking confirmation, draft bill of lading, packing list, commercial invoice, arrival notice.",
          "roleB": "Power of attorney, commercial invoice, packing list, transport document, entry summary data.",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "What gets handed over",
          "roleA": "A shipment that sails, bills correctly and can be traced by status.",
          "roleB": "An entry that survives review, with a defensible classification and value trail.",
          "defaultVisible": true
        },
        {
          "id": "error",
          "dimension": "Cost of getting it wrong",
          "roleA": "A wrong piece count breaks the manifest, triggers amendment fees and invites a demurrage argument.",
          "roleB": "A wrong declared value invites a correction, an exam, or a penalty assessed against the importer of record.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Shift pattern and setting",
          "roleA": "Built around sailing and departure times; the hours before cutoff are the peak.",
          "roleB": "Built around release timing; the desk moves between office work and terminal attendance.",
          "defaultVisible": true
        },
        {
          "id": "entry-path",
          "dimension": "How people get in",
          "roleA": "BLS lists a high school diploma and short-term on-the-job training nationally; named postings vary, and one New York import desk asks for a bachelor's degree.",
          "roleB": "Entry writing is learned on the job; holding the individual license is a separate federal process with its own eligibility rules.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where people step over the line",
          "roleA": "Editing the packing list to match a phone call so the cutoff is met, with no written confirmation on file.",
          "roleB": "Signing or filing in the company's name beyond the scope the client authorized, or treating a job title as a license.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Twenty minutes to cutoff, two carton counts",
      "summary": "Paper scenario: one ocean container. Booking shows 12 cartons, the packing list 11, the commercial invoice 12, and the draft bill of lading is written for 11. Cutoff is 20 minutes away. The manifest draft arrives separately with 12 cartons before the internal review.",
      "triggerLabel": "Which document moves first: ",
      "triggerBody": "The operations desk sees four documents that do not agree. The shipper says on the phone that 11 is correct and the warehouse confirms 11 cartons loaded, with the twelfth held back for the next booking. The desk has to decide whether to release on 11, and whether the entry desk needs to know before anything is filed.",
      "triggerCaveat": "Counts, timing and sailing are paper settings used to practise reconciliation and authority, and correspond to no real bill of lading, entry or company.",
      "rows": [
        {
          "stage": "Freeze the version",
          "roleLabel": "Freight operations (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Booking 12, packing list 11, invoice 12, draft bill 11; the four documents report two different counts, one carton apart.",
          "openGaps": "The shipper has confirmed 11 only by phone. The warehouse has the location of the held carton. Its next booking remains unconfirmed, and the entry desk still has to determine whether the unfiled draft lists the held carton.",
          "actionAndApproval": "Hold the bill, keep all four documents beside the warehouse loading record, and ask the shipper to confirm 11 in writing with the twelfth carton accounted for."
        },
        {
          "stage": "Check the entry side",
          "roleLabel": "Brokerage desk (simulated)",
          "tone": "roleB",
          "verifiedFacts": "No entry has been transmitted. The brokerage authorization covers entry and duty payment through month end. The shipper gave the freight desk separate booking instructions.",
          "openGaps": "Check whether the unfiled draft still lists the held carton. In a different case where the entry was transmitted, check filing status and amendment requirements before changing anything.",
          "actionAndApproval": "Have the importer of record confirm the carton count and written authority. The entry remains a draft. An authorized brokerage signer reviews any filing."
        },
        {
          "stage": "Close it with signatures",
          "roleLabel": "Shipper and both desks (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The loading record accounts for eleven cartons and one held carton. The invoice and the later draft manifest both list twelve. The issuer must correct the invoice before brokerage verifies the value.",
          "openGaps": "The power of attorney does not say who pays an amendment fee, and no one has booked the twelfth carton forward.",
          "actionAndApproval": "After written confirmation, the authorized issuer amends the manifest. The invoice issuer corrects the invoice and brokerage updates its unfiled draft. Each desk completes internal review of its own file. No CBP clearance is assumed."
        }
      ],
      "recoveryAcceptanceTitle": "What counts as closed",
      "recoveryAcceptanceCriteria": "Trace the current revision of each document. Reconcile carton counts, record the filing status and the shipper’s written confirmation, and identify who owns any amendment fee. Freight and brokerage each need their own authorized review.",
      "defenseLayerNote": "The split is not about who is more careful. Operations edits carriage documents, where an error costs time and money; the brokerage desk edits a declaration, where an error lands on the importer of record."
    },
    "payAndCerts": {
      "title": "Pay: an exact occupation on one side, a parent occupation on the other",
      "summary": "May 2025 OEWS reports freight agents separately and publishes a broader compliance group for the brokerage cross-reference.",
      "salaryHeading": "Read the label before the number",
      "salaryBody": "Start with the freight side, where the figure is clean. BLS puts the May 2025 median for cargo and freight agents (SOC 43-5011) at $52,260, with the distribution running $38,340 at the 10th percentile, $45,710 at the 25th, $63,390 at the 75th and $79,810 at the 90th. The survey estimates 97,670 wage and salary jobs. The separate employment projections report 6.2% growth over 2025–2035 and about 9,000 openings per year. OEWS measures straight-time gross pay and excludes overtime, shift differentials and employer benefit costs.\n\nNow the brokerage side, where the figure is a proxy. Customs brokers (O*NET-SOC 13-1041.08) have no separately collected wage series; O*NET publishes the parent occupation, compliance officers (SOC 13-1041), at a median of $80,730, with $48,220 at the 10th percentile, $61,280 at the 25th, $109,010 at the 75th and $133,720 at the 90th. Read that broad parent group on its own, since it also covers corporate, government and environmental compliance work. If you need a brokerage figure, ask the employer for the posted range or the entry-writer salary band, not the parent median.\n\nEmployment cannot be subtracted either, because the two counts are different statistics. The 97,670 figure is an OEWS survey count of wage and salary workers in May 2025; the 436,400 figure for compliance officers comes from the 2025 employment projections base, with 3.8% growth and 32,700 openings a year. One is a survey count, the other a projection baseline. An air import desk and a ground operation may use different shift terms; compare the actual written pay and roster.",
      "certs": [
        {
          "name": "Individual customs broker license (federal)",
          "officialScope": "CBP requires an individual applicant to be a U.S. citizen, at least 21 before applying, of good moral character, not a federal officer or employee, to pass the broker license examination, and to apply within three years of qualifying, subject to investigation and approval.",
          "workplaceBoundary": "Working at a brokerage is not the same as holding the license, and a licensed broker carries responsible supervision duties over employees who handle customs business. Exam eligibility starts at 18 and must not be confused with the license age.",
          "verificationTips": "Ask whether the posting sits under a licensed broker, who supervises the work, and whether the employer sponsors exam preparation.",
          "officialLinks": [
            {
              "label": "CBP Customs Broker Guidance",
              "href": "https://www.cbp.gov/sites/default/files/2025-08/Version%202.0%20-%20Customs%20Broker%20Guidance.pdf",
              "note": "Licensing, responsible supervision and the scope of customs business."
            },
            {
              "label": "19 CFR Part 111",
              "href": "https://www.ecfr.gov/current/title-19/chapter-I/part-111",
              "note": "The regulation behind the license and its supervision duties."
            }
          ]
        },
        {
          "name": "No license for freight agents, but regulated cargo rules apply",
          "officialScope": "Cargo and freight agents hold no federal occupational license. Air cargo security rules and carrier-specific acceptance requirements still bind the work that moves.",
          "workplaceBoundary": "A freight agent's documentation work does not confer authority to conduct customs business for others; those questions route to the brokerage function.",
          "verificationTips": "Ask which security training is required, who signs off on screening records, and where the customs question goes.",
          "officialLinks": [
            {
              "label": "49 CFR Part 1548: indirect air carrier scope",
              "href": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-XII/subchapter-C/part-1548",
              "note": "Federal air cargo security framework that shapes screening and record duties."
            },
            {
              "label": "O*NET Cargo and Freight Agents",
              "href": "https://www.onetonline.org/link/details/43-5011.00",
              "note": "Task and preparation profile for the occupation."
            }
          ]
        },
        {
          "name": "State minimum wage and overtime floor",
          "officialScope": "Federal overtime rules cover non-exempt employees after 40 hours in a workweek; states set their own minimums, and California publishes its rate separately from the federal floor.",
          "workplaceBoundary": "Shift premiums and cutoff overtime are set by employer policy and any applicable agreement, so the statutory floor is a starting point rather than a pay expectation.",
          "verificationTips": "Ask how overtime is calculated for after-hours cutoff work and whether shift differentials count toward the regular rate.",
          "officialLinks": [
            {
              "label": "California minimum wage information",
              "href": "https://www.dir.ca.gov/dlse/minimum_wage.htm",
              "note": "A named-state sample; other states publish their own rates."
            },
            {
              "label": "BLS Occupational Outlook Handbook: logisticians",
              "href": "https://www.bls.gov/ooh/business-and-financial/logisticians.htm",
              "note": "A different occupation with broader planning scope, useful for separating coordination from planning."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four things to settle before talking money",
      "interviewChecklistQuestions": [
        {
          "label": "Pay structure",
          "question": "Beyond base salary, is there a shift differential, cutoff overtime or per-shipment incentive, and how is each written in the offer?"
        },
        {
          "label": "Leveling",
          "question": "Does this employer count licensing or classification judgement toward job level and bonus review?"
        },
        {
          "label": "Routine share",
          "question": "In the first six months, how much of the week is data entry versus owning a full file?"
        },
        {
          "label": "Local comparison",
          "question": "What do comparable postings in this metro pay for the same shift pattern and commute?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns, two different tolerances",
      "summary": "The skills column asks what you want to get good at. The conditions column asks what you can absorb. They are not scored together.",
      "skillsHeading": "What I want to get good at",
      "skillsOptions": [
        {
          "id": "reconcile",
          "track": "roleA",
          "label": "Reconcile four documents",
          "summary": "You want to line up pieces, weight and consignee across booking, packing list, bill and invoice without guessing.",
          "interviewQuestions": [
            "How many documents does a typical file involve, and who checks my reconciliation?"
          ]
        },
        {
          "id": "carrier",
          "track": "roleA",
          "label": "Work the carrier relationship",
          "summary": "You are willing to confirm space and amendment rules with the carrier instead of passing a customer's instruction straight through.",
          "interviewQuestions": [
            "Who approves an amendment, and how is the fee handled?"
          ]
        },
        {
          "id": "classify",
          "track": "roleB",
          "label": "Defend a classification",
          "summary": "You want to explain why a code applies, keeping the product description, use and material evidence on file.",
          "interviewQuestions": [
            "Who has final say on a code, and what happens when the importer disagrees?"
          ]
        },
        {
          "id": "exam",
          "track": "roleB",
          "label": "Support an exam",
          "summary": "You are willing to stand at the terminal and record seals, carton counts and labels in a form someone can review later.",
          "interviewQuestions": [
            "Who attends an exam, and how are the time and cost allocated?"
          ]
        }
      ],
      "conditionsHeading": "Working conditions I can accept",
      "conditionsOptions": [
        {
          "id": "cutoff",
          "track": "roleA",
          "label": "Living by cutoff",
          "summary": "Several fixed times a day decide whether your work is on time, and missing one needs an explanation.",
          "interviewQuestions": [
            "Are cutoffs fixed, and how many files run in peak season?"
          ]
        },
        {
          "id": "nights",
          "track": "roleA",
          "label": "Nights and on-call",
          "summary": "Sailings and departures land outside office hours, and amendments arrive with them.",
          "interviewQuestions": [
            "How is the night or on-call rotation built, and is it compensated?"
          ]
        },
        {
          "id": "rule-change",
          "track": "roleB",
          "label": "Rules that keep moving",
          "summary": "Filing requirements and system screens change, so the job never settles into one learned routine.",
          "interviewQuestions": [
            "Who circulates regulatory updates, and is there internal training?"
          ]
        },
        {
          "id": "liability",
          "track": "roleB",
          "label": "Your name on the record",
          "summary": "Your identity appears on filing records, and an error has to be explained within your authority.",
          "interviewQuestions": [
            "Which documents require my signature, and what happens internally when one is wrong?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask for one recent discrepancy: who found it, which step stopped, and who signed the release."
      ],
      "crossTrackNote": "Cross the columns if you like, but do not add them up. Walk one real shipment end to end and notice which half of the work you would rather defend.",
      "offlinePrintHint": "Write down how many night shifts a month and how many cutoff peaks a week you can absorb, then hold the answer against the employer's actual schedule."
    },
    "desktopExercise": {
      "sectionTitle": "5 minutes on paper: eleven cartons or twelve",
      "summary": "Paper only, no system access. Count the gap, decide who may change what, then write the release condition.",
      "publicLinksHeading": "Public originals you can check: ",
      "publicLinks": [
        {
          "label": "O*NET 43-5011.00 cargo and freight agents",
          "href": "https://www.onetonline.org/link/details/43-5011.00",
          "note": "Source for piece-count records, waybill checks and status tracing."
        },
        {
          "label": "O*NET 13-1041.08 customs brokers",
          "href": "https://www.onetonline.org/link/details/13-1041.08",
          "note": "Source for entry work, classification and duty arrangements."
        },
        {
          "label": "U.S. eCFR | Vessel cargo declaration quantity",
          "href": "https://www.ecfr.gov/current/title-19/chapter-I/part-4/subject-group-ECFR9356f0b8b5be866/section-4.7a",
          "note": "Section 4.7a(c)(4)(v) identifies the external packaging unit for this type of cargo declaration. The paper exercise uses cartons."
        }
      ],
      "factSummaryHeading": "Case facts (paper setting): ",
      "taskA": {
        "title": "Operations track: freeze the count",
        "instruction": "List the count gap and who confirms it in writing. Compare the manifest and bill drafts, identify which count changes and which stays, and name the source record to keep. Distinguish internal release from customs clearance."
      },
      "taskB": {
        "title": "Brokerage track: hold the entry",
        "instruction": "Identify importer, agent and authorization. Give the supported draft entry count, who resolves the invoice difference, and what paperwork is required before release. Nothing has been filed. Distinguish internal release from customs clearance."
      },
      "rubricTitle": "Self-check: one number, two boundaries",
      "rubricHeading": "Two shared items plus one per track",
      "rubricPassRule": "Both shared items and your track item must hold. Declaring 12 with 11 loaded sends the page back.",
      "rubricItems": [
        "Shared 1: the gap is 12 minus 11, which is one carton, and the load is 11.",
        "Shared 2: internal release requires written confirmation, approved corrections and separate reviews. CBP clearance remains unverified.",
        "Operations | Correct manifest 12 to 11, leave bill at 11 and retain the loading record.",
        "Brokerage | Name importer and agent, draft for eleven, and refer the invoice discrepancy to its issuer."
      ],
      "sampleAnswerALabel": "Operations sample: ",
      "sampleAnswerA": "The booking, invoice and manifest draft say twelve. The warehouse record, packing list and bill draft say eleven, a one-carton difference. Retain the warehouse record and the entry about the held carton. After written shipper confirmation, the authorized issuer changes the manifest count to eleven; keep the bill at eleven. Send the invoice discrepancy back to its issuer. Send the confirmed eleven and warehouse record to brokerage for its entry draft. Internal release requires written confirmation, approved corrections and both desk reviews. CBP clearance remains unverified.",
      "sampleAnswerBLabel": "Brokerage sample: ",
      "sampleAnswerB": "Blue Quay Supply is the importer. Harbor Point Brokerage may prepare the entry and arrange duty payment. The draft manifest lists 12 cartons and the loading record shows 11, so 12 minus 11 is a one-carton gap. Draft for the 11 loaded cartons, then refer it to the licensed broker. The invoice issuer resolves the discrepancy. Internal release needs written shipper confirmation, both approved corrections and both desk reviews. CBP clearance stays unverified.",
      "showPublicLinkNotes": true,
      "factSummary": "File: booking, invoice and draft manifest each list 12 cartons. Packing list and draft bill show 11. The warehouse logged 11 loaded and the last carton on hold for a later booking. No entry has been filed.\n\nBlue Quay Supply is the importer. Its written authorization names Harbor Point Brokerage to prepare the entry and arrange duty payment. After the phone call, the shipper adds written confirmation. No onward booking is confirmed. The manifest issuer and invoice issuer each control corrections to their documents.\n\nInternal release of the file requires written confirmation, approved corrections and separate desk reviews. The licensed broker reviews before filing. CBP clearance is separate. The case provides no clearance record."
    },
    "tools": {
      "title": "Decide which half you want to defend",
      "summary": "One desk protects the sailing, the other protects the declaration. Pick the entry that matches the material in front of you.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two-role view",
          "tone": "neutral",
          "title": "Who owns documents, who owns filing",
          "description": "Set carriage paperwork beside declaration authority and release conditions.",
          "purposeHint": "Use when both postings say import documentation and you cannot tell them apart.",
          "ctaLabel": "Put both desks side by side",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action notes",
          "tone": "accent",
          "title": "Pre-interview worksheet",
          "description": "Turn discrepancy handling, filing authority and amendment fees into questions.",
          "purposeHint": "Use before an interview when the authority boundary is unclear.",
          "ctaLabel": "Write the questions down",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Documentation versus rule digging",
          "description": "See whether you lean toward chasing versions or reading the regulation.",
          "purposeHint": "Use when you have done both and want to pick a direction.",
          "ctaLabel": "Take the interest test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Deadline and liability fit",
          "description": "Sort out how much cutoff pressure and signature risk you want.",
          "purposeHint": "Use when the filing side appeals but the accountability worries you.",
          "ctaLabel": "Review work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation files",
      "profileLinks": [
        {
          "label": "Cargo and Freight Agents",
          "href": "/en/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "Customs Brokers",
          "href": "/en/career/jobs/customs-brokers"
        }
      ]
    },
    "faqs": [
      {
        "id": "count-gap",
        "question": "Can the same number serve every shipment document?",
        "answer": "Check the unit of measure and purpose before copying a figure. A transport document may count cartons while a declaration can use the statutory quantity unit for a particular commodity. An accurate value in one record may need conversion or confirmation before it applies to another."
      },
      {
        "id": "title-trap",
        "question": "Does an entry writer job title mean I am a licensed broker?",
        "answer": "A brokerage entry writer works under the licensed broker’s responsible supervision. Importers can handle their own customs business, including through authorized regular employees, under the federal exception. The individual license is a separate federal process with citizenship, age, character and examination conditions.\n\nFor U.S. ocean exports, the Federal Maritime Commission separately licenses U.S.-based businesses acting as ocean freight forwarders. Those businesses reserve carrier space and prepare shipment documents. For a U.S. import where a broker transacts customs business in the client's name, CBP requires the broker to obtain the power of attorney directly from that client. Ask who handles the space reservation and who can represent the importer. A company offering both services should be able to identify the authority it uses for each."
      },
      {
        "id": "pay-question",
        "question": "How should I compare freight and brokerage offers?",
        "answer": "Start with base pay, guaranteed hours, overtime and any seasonal or per-file supplements. Ask whether freight coordination grades reward resolving document discrepancies and owning the warehouse handoff. Brokerage grades may distinguish preparing a file from reviewing or signing within written authority. A role with only tracking updates or bulk data entry may give little practice reconciling records. Compare guaranteed annual cash at the same port, grade and roster. Run a separate peak-season scenario, including commute and paid overtime, instead of treating a wider wage group as a broker salary."
      },
      {
        "id": "ai-role",
        "question": "Can software file the entry or clear the shipment on its own?",
        "answer": "It can compare fields, flag mismatches and draft a description. It cannot decide whether the goods that loaded match the paper, whether a code is defensible, or who is authorized to file. DHL described AI-generated item descriptions for international express bookings in November 2026 with customer review; that is one company's workflow, not evidence about filing authority."
      },
      {
        "id": "hours",
        "question": "How much overtime is normal?",
        "answer": "Both desks cluster around fixed deadlines rather than a predictable week, and peak periods differ by mode and port. This page does not estimate a share; ask for the last three months of actual overtime and how it was compensated."
      },
      {
        "id": "switch",
        "question": "Can I move from one desk to the other later?",
        "answer": "Yes, and the gap is knowledge rather than seniority. Moving to brokerage means learning authorization, classification and the consequences of a wrong declaration. Moving to operations means learning space, cutoff and carrier rules, where the cost of an error shows up as time and money."
      },
      {
        "id": "china-context",
        "question": "Do these U.S. figures apply if I work outside the United States?",
        "answer": "They do not. Licensing, filing authority and wage statistics are jurisdiction-specific. In China, the declaring party is the importer or exporter or an authorized brokerage, and the national statistics publish industry averages rather than figures for either occupation, so a U.S. median cannot be converted or compared."
      }
    ],
    "sourceGroups": [
      {
        "id": "us-wage",
        "title": "Pay, industry rows and projections",
        "links": [
          {
            "label": "BLS OEWS tables, May 2025",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "National estimates for wage and salary workers; self-employed workers are outside the survey."
          },
          {
            "label": "BLS OEWS wage definition",
            "href": "https://www.bls.gov/oes/oes_ques.htm",
            "note": "Explains straight-time gross pay and the exclusions for overtime, shift differentials and employer benefit costs."
          },
          {
            "label": "BLS industry-specific OEWS estimates",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "Industry rows behind the four industry medians cited for cargo and freight agents."
          },
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 change and annual openings; a projection base, not an OEWS survey count."
          }
        ]
      },
      {
        "id": "us-license",
        "title": "Licensing and cargo security",
        "links": [
          {
            "label": "CBP broker licensing eligibility",
            "href": "https://www.help.cbp.gov/s/article/Article-1012?language=en_US",
            "note": "Eligibility conditions for the individual license."
          },
          {
            "label": "19 CFR Part 111 Customs Brokers",
            "href": "https://www.ecfr.gov/current/title-19/chapter-I/part-111",
            "note": "Regulatory text on licensing and responsible supervision."
          },
          {
            "label": "49 CFR Part 1548: indirect air carrier scope",
            "href": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-XII/subchapter-C/part-1548",
            "note": "Security framework affecting air cargo screening records."
          },
          {
            "label": "Federal Maritime Commission: ocean freight forwarder licensing",
            "href": "https://www.fmc.gov/about/bureaus-offices/bureau-of-enforcement-investigations-and-compliance-beic/office-of-compliance/ocean-transportation-intermediaries/",
            "note": "Defines U.S. ocean freight forwarding duties and the business-level license."
          },
          {
            "label": "CBP Customs Broker Guidance: powers of attorney",
            "href": "https://www.cbp.gov/sites/default/files/2025-08/Version%202.0%20-%20Customs%20Broker%20Guidance.pdf#page=72",
            "note": "Section E explains the direct client-to-broker authorization requirement."
          },
          {
            "label": "DHL Express: digital shipping tool announcement",
            "href": "https://www.dhl.com/discover/en-us/news-and-insights/reports-and-press-releases/dhl-empowered-by-digital",
            "note": "First-party example of AI-assisted item descriptions with customer review, limited to DHL’s published workflow."
          },
          {
            "label": "CBP on filing for oneself or using a customs broker",
            "href": "https://cbpcomplaints.cbp.gov/s/article/Article-1169?language=en_US",
            "note": "U.S. importer responsibility and the broker’s authority to act for clients."
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "Task and interest profiles",
        "links": [
          {
            "label": "O*NET 43-5011.00 cargo and freight agents",
            "href": "https://www.onetonline.org/link/details/43-5011.00",
            "note": "Duties, work context and preparation level for the freight side."
          },
          {
            "label": "O*NET 13-1041.08 customs brokers",
            "href": "https://www.onetonline.org/link/details/13-1041.08",
            "note": "Duties for the brokerage side; wage and employment data are published for the parent occupation."
          },
          {
            "label": "O*NET interest type file, version 31.0",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the shared CE code; identical codes do not rank the occupations."
          }
        ]
      },
      {
        "id": "named-samples",
        "title": "Named employer and state samples",
        "links": [
          {
            "label": "Expeditors air import agent, Uniondale, New York",
            "href": "https://jobs.smartrecruiters.com/Expeditors/744000162395749-air-import-agent-thursday-monday-3-00pm-12-00am-",
            "note": "One named posting with salary, schedule and education stated; proves existence, not a market rate."
          },
          {
            "label": "Southwest freight and cargo agent workgroup",
            "href": "https://careers.southwestair.com/us/en/freight-and-cargo-agent-workgroup",
            "note": "Ground operations duties including physical handling and shift coverage."
          },
          {
            "label": "California minimum wage information",
            "href": "https://www.dir.ca.gov/dlse/minimum_wage.htm",
            "note": "Named-state statutory floor; other states publish separate rates."
          }
        ]
      },
      {
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Compliance officer group wage distribution",
            "href": "https://www.onetonline.org/link/localwages/13-1041.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          }
        ]
      },
      {
        "id": "commerce-two-desk-overview",
        "title": "U.S. Commerce comparison",
        "links": [
          {
            "label": "International Trade Administration: customs brokers and freight forwarders",
            "href": "https://www.trade.gov/customs-brokers-and-freight-forwarders",
            "note": "Published for shippers. Compare importer representation with export transport services; a company role is broader than the cargo-agent occupation."
          }
        ]
      }
    ]
  },
  {
    "pairId": "cargo-and-freight-agents-vs-customs-brokers",
    "locale": "zh-TW",
    "title": "貨運承攬與運輸文件人員 vs 報關從業與專責報關人員：裝箱單少一箱，兩邊簽的不是同一件事",
    "shortTitle": "顧船期 vs 顧申報",
    "description": "訂艙單寫 12 箱，裝箱單寫 11 箱，同一票貨在承攬端與報關端會走到不同的判斷。本文比較文件版本鎖定、委託授權、申報主體與查驗配合的分工，並附一份只用紙面紀錄的差異處理練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "貨運承攬與運輸文件人員負責「這票貨在承攬端的文件與實際裝運是否對得上」：訂艙、截單、提單與裝箱單的版本由他鎖定，落差要回頭找託運人確認。報關從業與專責報關人員負責「申報主體、委託範圍與申報內容」：誰有資格申報、依誰的委託申報、申報值以哪份原件為準，是另一條線。同樣少一箱，前者決定這票貨能不能如期裝船，後者決定申報能不能成立。",
      "roleA": {
        "badgeTitle": "貨運承攬與運輸文件人員",
        "riasecLabel": "何倫 前三維 CER · 檔案碼 CE",
        "aliases": "職缺名稱可見海運承攬操作、空運客服、文件人員、報關助理、承攬業務助理。面談時問哪份文件由你交、是否接觸報關端及誰有申報授權。",
        "keywords": "訂艙與截單、提單草稿、裝箱單版本、託運人確認"
      },
      "roleB": {
        "badgeTitle": "報關從業與專責報關人員",
        "riasecLabel": "何倫 前三維 CER · 檔案碼 CE",
        "aliases": "職缺名稱可見報關人員、關務專員、進出口文件、關務主管。報關業內承辦受託申報，與進出口廠商內部關務，授權來源不同。",
        "keywords": "申報主體、委任書、稅則歸類、查驗配合"
      },
      "interviewBoundaryTitle": "面談先問三件事：落差誰鎖、申報誰簽、查驗誰到場",
      "interviewBoundaryQuestions": [
        "發現文件數字不一致時，我可以先暫停截單嗎？還是要等主管決定？",
        "這家公司的申報由內部關務辦理，還是委由報關業？我的名字會不會出現在委任書上？",
        "遇到查驗或更正申報時，誰到場、誰簽名、費用由哪一方負擔？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CE 與 CE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一票貨過兩道關：承攬放行與申報受理",
      "summary": "承攬端把艙位、文件與實際裝運對齊，報關端把委任、稅則與申報值對齊。兩端在同一份裝箱單上交會，放行條件卻不一樣。",
      "ariaLabel": "貨運承攬文件流程與報關申報流程的分工與交接",
      "leftZoneTitle": "承攬這一端",
      "leftSteps": [
        {
          "title": "接單與訂艙",
          "detail": "依託運人指示訂艙，把起運港、船名航次、櫃型與件數固定在訂艙紀錄上"
        },
        {
          "title": "截單前核對",
          "detail": "把訂艙單、裝箱單、提單草稿與商業發票逐項對齊，件數、重量或材積不符就停下來"
        },
        {
          "title": "回報落差與放單",
          "detail": "落差以書面回報託運人，取得確認後才更正；未確認前不放提單，也不替客戶改數量"
        }
      ],
      "centerZoneTitle": "同一份裝箱單：件數、重量與申報要素",
      "upperBridge": {
        "title": "申報狀態回貨運端",
        "line1": "受理、留置或轉查驗",
        "line2": "更正或補件要求"
      },
      "lowerBridge": {
        "title": "託運資料交報關端",
        "line1": "提單草稿與裝箱單版本",
        "line2": "交易條件與收貨人資訊"
      },
      "rightZoneTitle": "報關這一端",
      "rightSteps": [
        {
          "title": "確認誰能申報",
          "detail": "釐清是廠商自行申報或委由報關業辦理，委任書的範圍與期間是否涵蓋本票"
        },
        {
          "title": "編製申報內容",
          "detail": "依發票、裝箱單、提單與契約填申報要素，稅則與價格的來源要留痕"
        },
        {
          "title": "申報後追蹤",
          "detail": "讀回傳狀態、配合查驗、依規定辦理更正，異常交由責任方書面確認"
        }
      ]
    },
    "matrix": {
      "title": "同樣在追文件，一邊守船期，一邊守申報",
      "summary": "七列對照：責任對象、文件、交付、出錯代價、作息、入行與越界。後兩列收合，點開才顯示。",
      "roleAColumn": "承攬與文件",
      "roleBColumn": "報關與關務",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "owns",
          "dimension": "對什麼負責",
          "roleA": "這票貨的文件與實際裝運是否一致，能否趕上截單放行。",
          "roleB": "申報主體是否有資格、申報值是否與原件及貨物相符。",
          "defaultVisible": true
        },
        {
          "id": "documents",
          "dimension": "手上的核心文件",
          "roleA": "訂艙紀錄、提單草稿、裝箱單、商業發票、到港通知。",
          "roleB": "委任書、契約、發票、裝箱單、提單、申報要素表。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什麼",
          "roleA": "一票能裝船、能對帳、狀態可查的貨。",
          "roleB": "一份主體適法、數據可追、能通過審核的申報。",
          "defaultVisible": true
        },
        {
          "id": "error",
          "dimension": "出錯的代價",
          "roleA": "件數錯會讓艙單與提單不符，更正費與延滯費的負擔歸屬要在放單前談清。",
          "roleB": "申報值錯會引發更正、查驗甚至處分，責任落在申報主體。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "作息與場所",
          "roleA": "跟著船期與航班走，截單前是尖峰，船期落在夜間時需在非上班時間追船。",
          "roleB": "跟著通關時效走，辦公室與口岸兩頭跑，查驗要臨時到場。",
          "defaultVisible": true
        },
        {
          "id": "entry-path",
          "dimension": "入行怎麼看",
          "roleA": "看能不能獨立對完一票四份單據（發票、裝箱單、提單草稿、倉庫實裝紀錄），知不知道自己沒有改數的權限。",
          "roleB": "看能不能說清申報主體與委任範圍，稅則判斷有沒有依據。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "為了趕截單，依客戶電話就把裝箱單改成對方說的數量，沒有留下書面確認。",
          "roleB": "以職稱名義替公司簽署申報，或超出委任書範圍辦理。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "截單前二十分鐘，四份文件兩個數",
      "summary": "紙面情境：一票海運整櫃，訂艙單寫 12 箱，裝箱單寫 11 箱，商業發票寫 12 箱，提單草稿依 11 箱出。距離截單還有二十分鐘。",
      "triggerLabel": "先改哪一份，誰說了算：",
      "triggerBody": "承攬端發現四份文件對不上。託運人在電話裡說「就 11 箱，裝箱單是對的」，倉庫回報實際裝櫃 11 箱，第 12 箱留在倉內等下一票。要不要依 11 箱放單，報關端要不要同步處理。",
      "triggerCaveat": "件數、時間與船期皆為紙面設定，只用來練習落差鎖定與授權確認，不對應任何真實提單、報單或公司。",
      "rows": [
        {
          "stage": "先鎖版本",
          "roleLabel": "承攬與文件（模擬）",
          "tone": "roleA",
          "verifiedFacts": "訂艙單 12 箱、裝箱單 11 箱、發票 12 箱、提單草稿 11 箱；落差正好 1 箱，此處列運送及交易文件，未送艙單草稿在申報欄另列。",
          "openGaps": "託運人所說的 11 箱只有電話紀錄。未送的申報草稿是否仍列第 12 箱，須請報關端確認。",
          "actionAndApproval": "暫停放單，把四份文件與倉庫裝櫃紀錄並列留存，請託運人以書面確認 11 箱，並註明第 12 箱去向。"
        },
        {
          "stage": "再看申報",
          "roleLabel": "報關與關務（模擬）",
          "tone": "roleB",
          "verifiedFacts": "本票尚未送出申報。報關委任只含申報及代繳稅費，有效至月底。承攬端另憑託運人的訂艙指示處理。",
          "openGaps": "本票只核未送草稿是否仍列 12 箱。若其他案件已送出，要先查送件狀態及適用的更正方式。",
          "actionAndApproval": "先留未送草稿，備妥進口人的委任與託運人的書面紀錄。由專責報關人員審核與辦理簽證；授權員工可依規定上傳佐證文件。"
        },
        {
          "stage": "誰簽字收尾",
          "roleLabel": "託運人與兩端會簽（模擬）",
          "tone": "roleA",
          "verifiedFacts": "倉庫紀錄有十一箱實裝和一箱留置。發票仍列十二箱，由開立方核更正件數。題面未列價格。",
          "openGaps": "更正費用由誰負擔未寫進委任書；第 12 箱是否併下一票也沒有安排。",
          "actionAndApproval": "有權出單人依書面確認更正運送文件，發票由開立方更新，報關端據新版整理未送草稿。兩端各自做內部複核，海關是否放行另查。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這票處理乾淨",
      "recoveryAcceptanceCriteria": "各份單據的有效版可追溯，箱數及申報狀態核對，託運人書面確認在卷，更正費用的責任有紀錄。承攬與報關分別經授權複核。",
      "defenseLayerNote": "兩端的分界不在誰更細心，而在改錯的對象不同：承攬端改的是運送文件，錯了傷船期與費用；報關端改的是申報內容，錯了傷主體與適法性。"
    },
    "payAndCerts": {
      "title": "臺灣職類與美國職業統計各怎麼讀",
      "summary": "臺灣表 3 及表 10 分列報關員與運輸事務人員，兩列各自涵蓋多項工作，無法拆出專責報關與承攬文件的薪資。",
      "salaryHeading": "先確認這組數字屬於誰",
      "salaryBody": "勞動部職類別薪資調查表 3「報關員（含報驗、船務人員）」114 年 7 月平均經常性薪資新臺幣 40,780 元，113 年平均全年薪資所得 57.6 萬元；運輸及倉儲業表 10 同職類的合計為 37,324 元、50.3 萬元，其中「其他運輸輔助業」同職類為 35,582 元、46.5 萬元。同年度「運輸事務人員（含稽查、調度、管理、航務）」表 3 為 48,324 元、77.0 萬元，表 10 運輸及倉儲業合計為 48,257 元、77.0 萬元。兩列都是全時受僱的職類平均，涵蓋的工作方式、職等與班表各異，不能由這些平均推算兩個職缺的待遇差。\n\n在臺灣比較貨運承攬職缺時，把底薪、保證發給月數、夜間或假日的輪值津貼先分開。急單通知與實際加班也分開問，核是否計薪、怎麼登記、由誰核准。要比較兩個職缺的職等，確認一個人負責的是訂艙與轉件，還是也要追異常、辦交接及對客戶回覆。\n\n報關職缺則把補件、複核與業主正式委任分開看。是否依案件計獎、旺季支援是否另有津貼，由書面條款確認。先把同地同級的固定年額和受僱工時換成可比單位，再另列加班、實報實銷及有條件的分紅。加給計算若未載於聘書，先保留待核。",
      "certs": [
        {
          "name": "報關業設置與專責報關人員",
          "officialScope": "報關業受託辦理報關，須設置專責報關人員。新任人員須通過專門職業及技術人員考試的專責報關人員考試；符合規定的既有海關資格測驗及格人員得繼續任職。任職後，由報關業向服務關區辦理登記並申請報關證。",
          "workplaceBoundary": "受委任的報關業辦理報關，專責報關人員負責審核與簽證，辦理連線申報時要核電子資料和文件一致。依規定可授權員工上傳發票、裝箱單等進口文件，上傳不代替報單審核。",
          "verificationTips": "問清楚這家報關業的專責報關人員是誰、我的工作會不會涉及簽證，以及委任書由誰具名。",
          "officialLinks": [
            {
              "label": "報關業設置管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0350007",
              "note": "查報關業設置、受託及專責報關人員規定。"
            },
            {
              "label": "關稅法：委託報關與專責審核",
              "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=G0350001&flno=22",
              "note": "委託報關業辦理報關與專責報關人員審核簽證分開。"
            }
          ]
        },
        {
          "name": "承攬業：公司登記與個人權限分開看",
          "officialScope": "海運承攬運送業與航空貨運承攬業依航業法與民用航空相關規定辦理許可與登記，屬公司層級的義務。",
          "workplaceBoundary": "公司完成登記，不代表每位員工都能對外簽署或申報；個人權限來自公司內部授權與職務說明。",
          "verificationTips": "問清楚錄取後簽約的是哪家公司，外包或派遣情況下實際用工單位是否同一家。"
        },
        {
          "name": "美國側：個人報關執照",
          "officialScope": "美國海關與邊境保護局要求個人執照申請人具備公民身分、年齡、品行條件，通過執照考試並於合格後三年內提出申請，經調查核准後取得。",
          "workplaceBoundary": "在報關行工作不等於持有執照，持照人另負監督責任。臺灣職缺不適用該執照，此列僅作跨法域對照。",
          "verificationTips": "看到「報關」職稱時，問清楚是美國執照、公司資格，還是僅內部製單工作。",
          "officialLinks": [
            {
              "label": "CBP Customs Broker Guidance",
              "href": "https://www.cbp.gov/sites/default/files/2025-08/Version%202.0%20-%20Customs%20Broker%20Guidance.pdf",
              "note": "執照、監督責任與報關業務範圍的官方說明。"
            },
            {
              "label": "19 CFR Part 111",
              "href": "https://www.ecfr.gov/current/title-19/chapter-I/part-111",
              "note": "聯邦法規原文，界定報關業務邊界。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "談薪水前先核四件事",
      "interviewChecklistQuestions": [
        {
          "label": "薪資結構",
          "question": "固定月薪之外，有沒有夜間津貼、截單加班費或按票獎金？書面 Offer 怎麼分項？"
        },
        {
          "label": "職級依據",
          "question": "這家公司會把報關資格或稅則判斷能力算進職級與獎金評定嗎？"
        },
        {
          "label": "重複工作比重",
          "question": "新人前半年主要做建檔、影印、跑件，還是能接觸整票判斷？"
        },
        {
          "label": "同城折算",
          "question": "同城市同類職缺給的月薪、班別與通勤時間各是多少？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的手藝，與能接受的班",
      "summary": "技能欄問你願不願意為一票貨的正確性負責；條件欄問你受不受得了船期與查驗的打斷。兩欄不合併計分。",
      "skillsHeading": "我想練成的手藝",
      "skillsOptions": [
        {
          "id": "doc-set",
          "track": "roleA",
          "label": "把一票的文件對成一份",
          "summary": "願意逐項比對件數、重量、材積與收發貨人，把落差寫成一句話，而不是憑印象改數。",
          "interviewQuestions": [
            "一票貨通常要核幾份文件？我的核對結果由誰複核？"
          ]
        },
        {
          "id": "carrier-talk",
          "track": "roleA",
          "label": "跟船公司與航空公司打交道",
          "summary": "願意在截單壓力下向運送人確認艙位與更正規則，而不是把客戶的話直接轉過去。",
          "interviewQuestions": [
            "更正要走誰的核准？更正費怎麼算？"
          ]
        },
        {
          "id": "tariff",
          "track": "roleB",
          "label": "把稅則判斷講出依據",
          "summary": "願意為每個稅則號別說明歸類理由，保留型錄、用途與材質證明。",
          "interviewQuestions": [
            "稅則由誰最終確認？有爭議時走什麼程序？"
          ]
        },
        {
          "id": "inspection",
          "track": "roleB",
          "label": "陪查驗並留紀錄",
          "summary": "願意在口岸現場核對封條、件數與標籤，把查驗過程寫成可複查的紀錄。",
          "interviewQuestions": [
            "查驗由誰到場？產生的費用與時間怎麼算？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "cutoff",
          "track": "roleA",
          "label": "被截單時間追著跑",
          "summary": "能接受每天有幾個固定時點必須交件，交不出來就要說明。",
          "interviewQuestions": [
            "截單時間固定嗎？旺季一天幾票？"
          ]
        },
        {
          "id": "night",
          "track": "roleA",
          "label": "夜間追船與值班",
          "summary": "能接受船期落在夜間，需要在非上班時間處理更正與到港通知。",
          "interviewQuestions": [
            "夜班或值班怎麼輪？有沒有補休？"
          ]
        },
        {
          "id": "rule-change",
          "track": "roleB",
          "label": "規則會變動",
          "summary": "能接受申報規定與系統介面調整，需要持續重學，而不是學一次用到底。",
          "interviewQuestions": [
            "法規更新由誰傳達？有沒有內部培訓？"
          ]
        },
        {
          "id": "liability",
          "track": "roleB",
          "label": "簽名要負責",
          "summary": "能接受自己的名字出現在申報紀錄上，出錯要依授權範圍說明。",
          "interviewQuestions": [
            "哪些文件需要我簽？出錯時公司怎麼處理？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "請對方講一次最近發生的文件不一致：誰先發現、停了哪一步、最後由誰簽字放行？"
      ],
      "crossTrackNote": "兩欄可以交叉勾，但不要混著算分。拿一票真實貨物走一遍：你更願意守船期，還是更願意守申報。",
      "offlinePrintHint": "列印後寫下你能接受的每月夜班數與可承受的截單尖峰頻率，面談時對照對方的實際班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5分鐘紙面處理：十一箱還是十二箱",
      "summary": "只看紙面紀錄，不登入任何系統。先算落差，再判誰能改，最後寫放行條件。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 43-5011.00 貨運承攬任務",
          "href": "https://www.onetonline.org/link/details/43-5011.00",
          "note": "件數紀錄、提單核對與狀態追蹤的任務來源。"
        },
        {
          "label": "O*NET 13-1041.08 報關任務",
          "href": "https://www.onetonline.org/link/details/13-1041.08",
          "note": "申報、歸類與稅費安排的任務來源。"
        },
        {
          "label": "財政部｜海關管理承攬業辦法",
          "href": "https://law-out.mof.gov.tw/LawContent.aspx?id=GL009915&media=print",
          "note": "海運貨物艙單的提單號碼、包裝及件數欄位。"
        }
      ],
      "factSummaryHeading": "題面材料（紙面設定）：",
      "taskA": {
        "title": "承攬軌 · 鎖落差",
        "instruction": "列單據的箱數差、書面確認人及須留存的原件。對照艙單與提單草稿，指出哪一欄須改、哪一欄保留。 兩軌都說明內部交件與海關放行的依據。"
      },
      "taskB": {
        "title": "報關軌 · 對申報",
        "instruction": "列進口人、受託經辦及委任範圍，依實裝寫申報草稿，並指出發票差異交誰核對。尚未送件，寫清放行條件。 兩軌都說明內部交件與海關放行的依據。"
      },
      "rubricTitle": "自查：一個數字、兩條界線",
      "rubricHeading": "兩條共用加各軌一條",
      "rubricPassRule": "兩條共用項都成立，且本軌那一條也成立，才算完成；把 12 箱當成實際裝運數，本頁退回。",
      "rubricItems": [
        "共用一｜算對：12 減 11 等於 1 箱，落差 1 箱，實際裝櫃 11 箱。",
        "共用二｜書面確認、獲准更正及兩端複核後才可內部交件；海關放行另查。",
        "貨運｜艙單由十二改十一，提單保留十一，實裝原件留存。",
        "關務｜區分進口人與受託人，以十一編草稿，差異送發票出單方核對。"
      ],
      "sampleAnswerALabel": "承攬軌樣答：",
      "sampleAnswerA": "訂艙、發票、艙單草稿列 12，裝箱單和實裝均為 11 箱，差一箱留倉。留存倉庫原件及託運人書面確認。有權出單人將艙單更正為 11，提單原值保留；發票由原出單人核准更正。書面確認、核准更正與兩端複核齊備後才內部交件，海關放行另查。",
      "sampleAnswerBLabel": "報關軌樣答：",
      "sampleAnswerB": "青嶼採購是進口人，委任海岬報關組辦理申報與繳稅。十二減十一差一箱，依實裝十一編草稿，由專責報關人員覆核後始可送件。留存倉庫原件及託運人書面確認。發票所列十二仍由原出單人核對及核准改版；書面確認、艙單與發票更正核准及兩端複核齊備後才內部交件。海關放行須另有通關紀錄。",
      "showPublicLinkNotes": true,
      "factSummary": "訂艙單、商業發票及未送艙單草稿都列 12 箱，裝箱單和提單草稿列 11 箱。倉庫實裝 11 箱，另留一箱，下一票尚未安排。\n\n電話聯絡後，託運人補書面確認裝載及留倉情形。進口人青嶼採購簽署委任，由海岬報關組辦理申報及代繳稅款。申報未送出。\n\n各文件由有權出單人核准更正，經兩端複核才可內部交件。專責報關人員審核報單。海關放行須另有紀錄，本題沒有。"
    },
    "tools": {
      "title": "先確認你要守的是船期，還是申報",
      "summary": "同一天裡，承攬端怕誤船，報關端怕申報對不上。四個入口依手上的材料挑一個。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "文件與申報誰負責",
          "description": "把運送文件、申報主體與授權界線並排看。",
          "purposeHint": "兩份徵才都寫「熟悉進出口文件」，看不出差別時用。",
          "ctaLabel": "並排看兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "面談前的核對頁",
          "description": "把落差處理、申報主體與更正權限寫成問題清單。",
          "purposeHint": "準備面談承攬或關務職缺，怕問不清權限時用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "文件核對偏好自評",
          "description": "看你更願意追文件版本，還是更願意鑽規則條文。",
          "purposeHint": "兩邊都做過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "時限與責任適應測驗",
          "description": "梳理你對截單壓力與簽名責任的接受度。",
          "purposeHint": "想進關務職缺，但不確定能不能擔責時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "貨運承攬與運輸文件人員",
          "href": "/zh-TW/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "報關從業與專責報關人員",
          "href": "/zh-TW/career/jobs/customs-brokers"
        }
      ]
    },
    "faqs": [
      {
        "id": "carton-gap",
        "question": "實裝紀錄和訂艙資料有落差，應先核對什麼？",
        "answer": "先看倉庫的實裝紀錄，請託運人書面確認差異，再依文件簽發權限分工。承攬端查運送文件的交接及更正情形，報關端核對申報資料與原件是否一致。"
      },
      {
        "id": "who-files",
        "question": "在報關業上班，就等於可以簽申報嗎？",
        "answer": "先問雇主給你的權限是整理附件、上傳資料，還是審核報單。《報關業設置管理辦法》第 20 條將審核及簽證列為專責報關人員的職責，並允許授權員工上傳特定文件；連線申報的報單免實體簽章，仍要由專責人員審核。\n\n《海運承攬運送業管理規則》第 3 條與第 6 條的籌設及許可證則以海運承攬業者為對象。接到同時提供兩項服務的公司的聘書時，問清楚你負責哪一方的交件，以及誰審核報單。"
      },
      {
        "id": "tw-pay",
        "question": "在臺灣如何比較承攬與報關職缺待遇？",
        "answer": "先拆本薪、旺季加班、計件或績效，以及交通津貼。貨運端查艙單核對、短裝追蹤和異常交接是否影響職等；報關端查申報覆核、受託範圍及出件責任有沒有列入升等。只轉貼運送狀態、沒有核對單據原件的職缺，未必能累積查差異的經驗。用同港區、職等和工時折算全年保底薪資，旺季加班等依書面條件另列。"
      },
      {
        "id": "us-proxy",
        "question": "美國那組 80,730 美元是報關人員的薪水嗎？",
        "answer": "不是單獨採集的數值。那是母職業「合規專員」的中位數，涵蓋企業合規、政府合規等非報關職務。要估實際行情，看徵才頁寫的薪資區間或公司內部的職級薪幅。"
      },
      {
        "id": "ai-boundary",
        "question": "軟體可以代替人比對文件或送出申報嗎？",
        "answer": "規則化的比對可以代勞：把件數、重量與金額逐欄對出來、標出不一致的欄位、產生待確認清單。不能代的是判斷與責任：實際裝了幾箱、稅則這樣歸對不對、誰有權送出申報，仍要由有授權的人核對原件。"
      },
      {
        "id": "overtime-tw",
        "question": "這兩種工作加班多嗎？",
        "answer": "取決於職務落在哪一段。截單前後、船期密集期與臨時查驗，是兩端共同的忙點。各公司差異很大，本頁不給比例，面談時直接問最近三個月的加班時數與補休方式。"
      },
      {
        "id": "switch-tw",
        "question": "從承攬轉報關，或反過來，難在哪裡？",
        "answer": "難在責任對象換人，而不是軟體操作。轉報關要重新學委任關係、稅則歸類與申報後果；轉承攬要重新學艙位、截單與運送人規則。兩邊共通的是對數字與版本的敏感度。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查｜表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "全時受僱的報關員、運輸事務人員列。"
          },
          {
            "label": "勞動部運輸及倉儲業職類薪資｜表 10",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435010.ods",
            "note": "兩個職類的運輸及倉儲業合計，另有其他運輸輔助業的報關員列。"
          },
          {
            "label": "主計總處薪情平臺",
            "href": "https://earnings.dgbas.gov.tw/query_payroll.aspx",
            "note": "交叉核對職類與行業層級、期間與幣別。"
          },
          {
            "label": "台灣就業通薪資行情",
            "href": "https://yoursalary.taiwanjobs.gov.tw/",
            "note": "職缺樣本僅證明該職務安排存在，不等於全體行情。"
          }
        ]
      },
      {
        "id": "tw-rules",
        "title": "報關與承攬的法規依據",
        "links": [
          {
            "label": "財政部｜報關業設置管理辦法",
            "href": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006264&media=print",
            "note": "第 20 條載明審核、簽證及授權上傳的範圍。"
          },
          {
            "label": "交通部｜海運承攬運送業管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0070034",
            "note": "第 3 條與第 6 條載明海運承攬運送業者籌設及許可證。"
          },
          {
            "label": "勞動部職類別薪資調查統計結果",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "年度統計結果與表別說明，核對經常性月薪與全年薪資所得的差別。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任務與興趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜43-5011.00 貨運承攬",
            "href": "https://www.onetonline.org/link/details/43-5011.00",
            "note": "件數紀錄、提單核對與狀態追蹤的任務來源。"
          },
          {
            "label": "O*NET OnLine｜13-1041.08 報關",
            "href": "https://www.onetonline.org/link/details/13-1041.08",
            "note": "申報、歸類與稅費安排的任務來源；薪資與就業以母職業口徑發布。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職同為 CE 的來源；同碼不代表同職，也不表示可排序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美國薪資、推估與執照",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，涵蓋受僱人員，不含自營作業者。"
          },
          {
            "label": "BLS｜OEWS 分位數說明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五檔分位的定義與讀法。"
          },
          {
            "label": "BLS｜職業就業推估表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025 至 2035 年變化與年均空缺，與 OEWS 受僱就業數不是同一統計量。"
          },
          {
            "label": "CBP｜報關執照資格說明",
            "href": "https://www.help.cbp.gov/s/article/Article-1012?language=en_US",
            "note": "個人執照的申請條件，適用美國法域。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "報關業設置管理辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=G0350007",
            "note": "查報關業設置、受託及專責報關人員規定。"
          }
        ]
      },
      {
        "id": "tw-customs-salary-official-rows",
        "title": "勞動部報關與船務職類原表",
        "links": [
          {
            "label": "表 3 工業及服務業全體",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "報關員（含報驗、船務人員）的全體資料。"
          },
          {
            "label": "表 10 運輸及倉儲業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435010.ods",
            "note": "同職類在運輸及倉儲業的合計欄。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-orthodontists",
    "locale": "zh",
    "title": "牙科技工室技术员 vs 正畸医师：同一副保持器，一个按单做件，一个定方案与验收",
    "shortTitle": "做件 vs 定方案",
    "description": "一副保持器从加工单到戴入患者口中，中间隔着两套记录。技工室技术员对「这一件按哪个版本做出来、检验状态是什么」负责，正畸医师对「为什么做、做成什么样算合格」负责。本文比较两者在加工单、版本、返工与验收上的分界，并附一份只用纸面记录就能做的核对练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "牙科技工室技术员负责把设计变成可交付的实物：加工单怎么读、模型与数据怎么转成修复体、返工与检验记录怎么留。正畸医师负责判断：这个病例要不要做、做成什么形态、戴入后算不算达标，以及复诊时改还是重做。同一副保持器上，技术员回答「这一件做得对不对」，医师回答「这一件该不该这样做」。两份记录都要签字，签的不是同一层责任。",
      "roleA": {
        "badgeTitle": "牙科技工室技术员",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "招聘里写义齿技师、CAD/CAM 设计员、口腔修复体制作、技工室质控。加工、数字设计与质控三类岗位，交付物不同。",
        "keywords": "加工单、模型与口扫数据、修复体版本、返工记录"
      },
      "roleB": {
        "badgeTitle": "正畸医师",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "即口腔正畸专科医师，患者口语里的「矫正医生」。医疗机构内执业，与技工室是委托与验收关系。",
        "keywords": "诊断与方案、复诊评估、矫治器选择、验收标准"
      },
      "interviewBoundaryTitle": "面谈问清三件事：谁开单、谁判合格、谁定重做",
      "interviewBoundaryQuestions": [
        "加工单由谁签出？改设计要不要重新开单？",
        "我这边检验合格，临床端还会不会退回？退回理由谁写？",
        "返工工时怎么算？重做的材料成本由谁承担？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RIC 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。 字母相同说明两边都靠动手、分析与按规范核对吃饭；差别在首字母——技术员把现实型排在最前，动手与实物占的比重更大；医师把研究型排在最前，判断与推演占的比重更大。"
    },
    "topology": {
      "title": "一张加工单走完两段路：做出来，与判合格",
      "summary": "技工线把设计与数据变成可交付的实物，临床线把患者情况变成可执行的方案。两条线在「这一件能不能戴」这个节点交手。",
      "ariaLabel": "牙科修复体制作流程与正畸诊疗流程的分工和交接节点",
      "leftZoneTitle": "技工这一侧",
      "leftSteps": [
        {
          "title": "读单与建模",
          "detail": "核加工单的病例号、材料、配色与交件日，把口扫或模型转成可加工的数据"
        },
        {
          "title": "制作与自检",
          "detail": "按工序卡加工，逐件核边缘、厚度与咬合接触，边做边记参数"
        },
        {
          "title": "检验与交件",
          "detail": "按检验项判定合格、返工或报废，随件附版本号与检验记录再出库"
        }
      ],
      "centerZoneTitle": "同一副矫治器：加工单、模型与检验记录",
      "upperBridge": {
        "title": "订单下行",
        "line1": "设计与材料要求",
        "line2": "交件日与验收标准"
      },
      "lowerBridge": {
        "title": "实物上行",
        "line1": "成品与检验状态",
        "line2": "返工原因与版本变更"
      },
      "rightZoneTitle": "临床这一侧",
      "rightSteps": [
        {
          "title": "评估与定方案",
          "detail": "看影像与口内情况，决定是否矫治、用哪类装置、分几阶段"
        },
        {
          "title": "开单与沟通",
          "detail": "把方案写成加工单，注明关键尺寸与禁忌，向患者说明预期与复诊安排"
        },
        {
          "title": "戴入与复诊",
          "detail": "核对实物与方案是否一致，记录就位情况，决定继续、调整还是重做"
        }
      ]
    },
    "matrix": {
      "title": "都在牙科链条上，一个交实物，一个交判断",
      "summary": "八行对照：责任落点、依据、交付、出错代价、场所、入行、越界与协作摩擦。后三行折起来，点开才看到。\n\n教育部的专业实训规范将修复工艺、正畸工艺等训练分列。对照用人单位的岗位单，确认你需保留设计确认、生产状态、验收或退回原因中的哪些记录。地方定制式义齿监管可用来理解设计机构和加工企业的分工，保持器的实际分类仍须另查原件。",
      "roleAColumn": "技工室制作",
      "roleBColumn": "正畸临床",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountable",
          "dimension": "责任落在哪里",
          "roleA": "这一件是否按加工单的版本与材料做出来，检验状态是否如实。",
          "roleB": "这个病例该不该做、做成什么形态、戴入后算不算达标。",
          "defaultVisible": true
        },
        {
          "id": "basis",
          "dimension": "判断依据",
          "roleA": "加工单、模型或口扫数据、工序卡与检验项。",
          "roleB": "影像、口内检查、既往记录与患者主诉。",
          "defaultVisible": true
        },
        {
          "id": "handover",
          "dimension": "交出什么",
          "roleA": "带版本号与检验记录的成品，能直接进入临床使用或返工。",
          "roleB": "一份可执行的方案与加工单，以及戴入后的复诊判断。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出错先伤到谁",
          "roleA": "尺寸或材料错，患者要多跑一趟，返工吃掉工时与材料。",
          "roleB": "方案或验收判断错，患者承受不必要的疗程或延误。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "工作场所与节拍",
          "roleA": "技工室固定工位，按件计节奏，赶交件日时连轴。",
          "roleB": "诊室按预约排程，复诊密度决定一天被切成几段。",
          "defaultVisible": true
        },
        {
          "id": "entry-route",
          "dimension": "入行的门槛",
          "roleA": "看会不会读单、能不能独立完成一件并自检出问题。 上海同济口腔医院的一次招聘，技工中心岗位要求口腔医学技术专业、本科及以上。",
          "roleB": "先核医师执业注册和执业范围。正畸专科训练及院方岗位条件沿实际招聘另外确认。 同份医院招聘的正畸医师岗要求口腔正畸学博士。这个学历门槛属于该次招聘。",
          "defaultVisible": false
        },
        {
          "id": "line-cross",
          "dimension": "最容易越界的一步",
          "roleA": "自行改动设计参数让件好做，却不回单确认。",
          "roleB": "口头让技工室「看着改」，不给书面变更。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "协作里最容易吵的点",
          "roleA": "临床退回件不写原因，只能靠猜重做。",
          "roleB": "技工室交件晚于约诊，患者已在候诊区。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十件保持器：十二件已交付、三件返工、五件待检",
      "summary": "纸面情境：一批二十件保持器，加工单要求膜片 0.9 毫米。技工室记录显示十二件已交付临床，三件因边缘不密合返工，五件待检。临床端反馈其中一件戴入后患者自觉压迫。",
      "triggerLabel": "这算制作问题，还是方案问题：",
      "triggerBody": "技工室记录的厚度与委制单所写值一致，但未载公差。临床反馈有不适，原因仍待原开单医师复核。交件计划已晚两天。",
      "triggerCaveat": "件数、膜片厚度与反馈内容均为纸面设定，只用于练习记录判读与责任交接，不对应任何真实病例、患者或技工所，也不含任何处置建议。",
      "rows": [
        {
          "stage": "先把记录摆齐",
          "roleLabel": "技工室制作（模拟）",
          "tone": "roleA",
          "verifiedFacts": "二十件中十二件已交付、三件返工、五件待检；返工原因为边缘不密合；检验记录按件编号，膜片批号可追。",
          "openGaps": "加工单未写厚度允许偏差；返工件的重做次数没有累计。",
          "actionAndApproval": "把二十件的检验记录与批号整理成一页对照，标出返工与待检件，交质量负责人复核后再出库。"
        },
        {
          "stage": "再分清层次",
          "roleLabel": "正畸临床（模拟）",
          "tone": "roleB",
          "verifiedFacts": "反馈压迫的那一件，其膜片厚度与加工单一致；患者主观感受未与厚度记录建立对应关系。",
          "openGaps": "是设计需要调整，还是这一件就位不良，现有记录不足以判断。",
          "actionAndApproval": "由接诊医师复核该件就位情况并写明结论；若需改设计，重新开单并注明变更点，不由技工室口头改。"
        },
        {
          "stage": "谁来收口",
          "roleLabel": "两方会签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "已交付 12 件、返工 3 件、待检 5 件，合计 20 件，与投料批次数量一致。",
          "openGaps": "返工工时的归属未写进委外合同；变更单的模板还没有。",
          "actionAndApproval": "返工件按新单重做并单独编号；变更一律走书面单；两方各留一份签署页，才算这批结清。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这批处理完",
      "recoveryAcceptanceCriteria": "核对总件数及每件检验状态，并记录返工原因和次数。涉及设计变更时，由原开单医师书面签署变更单，技工端签收归档；无设计变更时沿用原有效委托单。",
      "defenseLayerNote": "分界不在手艺高低，而在承诺对象不同：技术员承诺这一件按单做到了，医师承诺这个方案对这个病例成立。"
    },
    "payAndCerts": {
      "title": "薪酬：两侧分属两个行业门类，减出来的差额不是职业差",
      "summary": "制造业与卫生和社会工作均值只能说明签约单位所在行业。岗位待遇按实际合同上的现金、工时与职责拆开核。",
      "salaryHeading": "先分清两张表各管谁",
      "salaryBody": "中国大陆这一侧，两个职业都只有行业门类数字。技工室技术员归在制造业：2025 年城镇非私营单位 113,594 元、私营 76,055 元。正畸医师归在卫生和社会工作：非私营 146,266 元、私营 75,631 元。两个门类的单位构成完全不同，相减得到的 32,672 元（非私营）是行业差，不是「正畸比技工多赚三万二」。私营一侧更能说明问题：75,631 减 76,055 等于负 424 元，方向都反了。这正说明门类均值不能拿来当职业比较，只能用来判断你签约的那家单位落在哪个行业。\n\n在同一城市，先区分医院直接聘用、劳务派遣与技工中心或技工所承接加工。上海同济口腔医院一份招聘分别给出技工中心与正畸临床的学历门槛，公告没有公布工资，因此可拿来核入行路线，不能用来推薪资差。正畸聘任另核注册场所、是否有导师复核、是否承担独立病例，以及聘书如何记录这些条件。\n\n固定薪、计件和质量责任分开列。技工岗位如果按交付计件，核何时算验收、返工是另计还是扣回，培训与耗材谁支付。正畸岗如果有绩效，核按出诊、病例阶段或机构约定哪一项计算，并单列带教、记录和复核时间。用同城同职级的保证年额对照正常工时，把尚未经书面确认的绩效估算留空。",
      "certs": [
        {
          "name": "定制式义齿的生产管理",
          "officialScope": "定制式义齿按医疗器械管理，生产企业须具备相应生产条件并留存记录；其管理类别与具体办理要求按现行《医疗器械分类目录》核定，本页不代作分类判断。",
          "workplaceBoundary": "在生产许可覆盖的场所与范围内制作才合规；个人手艺再好，也不能在无资质场所对外接单生产。",
          "verificationTips": "问清技工所的生产许可范围、产品注册证号，以及检验记录由谁签。",
          "officialLinks": [
            {
              "label": "国家药监局｜定制式义齿检查指导原则",
              "href": "https://www.cfdi.org.cn/cfdi/resource/news/16941.html",
              "note": "2026 年 11 月 1 日起施行的检查文件。核设备、记录与质量管理，具体产品分类另查。"
            }
          ]
        },
        {
          "name": "医师执业注册与专科训练",
          "officialScope": "口腔医师须取得医师资格并完成执业注册，按注册的地点、类别和范围执业。应聘正畸岗位，再对照医院招聘要求核专科训练及进修经历。",
          "workplaceBoundary": "医师资格、执业注册范围与医院招聘认定的专科能力分开查。跨注册范围执业受医师法约束。",
          "verificationTips": "问清执业注册的机构与范围、正畸病例由谁带教复核。",
          "officialLinks": [
            {
              "label": "国家卫生健康委《医师执业注册管理办法》（2026 年修订）",
              "href": "https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=106176",
              "note": "政府法规库转载现行办法。查注册及执业地点、类别和范围。"
            }
          ]
        },
        {
          "name": "两侧都不是「考个证就能干」",
          "officialScope": "技工侧的核心是生产资质加手上功夫，没有全国统一的执业资格考试；临床侧先核医师资格与注册，正畸岗位再按用人条件核训练和经验。",
          "workplaceBoundary": "技工侧的培训证书多为能力证明，不能替代生产许可；临床侧的进修证明不能替代执业注册。",
          "verificationTips": "看到「认证」「结业」字样时，问它由谁发、能证明什么、能不能替代许可。"
        }
      ],
      "interviewChecklistTitle": "入职前把四件事问明白",
      "interviewChecklistQuestions": [
        {
          "label": "计件方式",
          "question": "按件计还是按月薪？返工件算不算工时？"
        },
        {
          "label": "交件压力",
          "question": "旺季一天要出几件？加急单占比多少？"
        },
        {
          "label": "质量口径",
          "question": "检验由谁做？判废的标准写在哪份文件里？"
        },
        {
          "label": "成长路径",
          "question": "从单一工序到独立完成一件，一般要多久？谁带？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的手艺，与受得了的节拍",
      "summary": "技能栏问的是你愿不愿意为一件实物负责到底；条件栏问的是你能不能在交件压力下保持稳定。两栏不合并计分。",
      "skillsHeading": "我愿意练的三样本事",
      "skillsOptions": [
        {
          "id": "read-order",
          "track": "roleA",
          "label": "把加工单读透",
          "summary": "愿意逐项确认病例号、材料、配色与交件日，不确定就回单问，不靠猜。",
          "interviewQuestions": [
            "加工单谁签出？改设计要不要重新开单？"
          ]
        },
        {
          "id": "digital-design",
          "track": "roleA",
          "label": "把数字设计做稳",
          "summary": "愿意在软件里把参数落到可加工的程度，并保留每次修改的版本。",
          "interviewQuestions": [
            "设计文件怎么命名？旧版本保留多久？"
          ]
        },
        {
          "id": "self-check",
          "track": "roleA",
          "label": "自己先检出问题",
          "summary": "愿意在交件前按检验项逐条自查，而不是等临床退回。",
          "interviewQuestions": [
            "检验项有几条？谁复核？"
          ]
        },
        {
          "id": "clinical-judgement",
          "track": "roleB",
          "label": "把方案讲清楚",
          "summary": "愿意向患者说明为什么这样设计、要复诊几次、可能遇到什么。",
          "interviewQuestions": [
            "初诊沟通一般留多长时间？"
          ]
        }
      ],
      "conditionsHeading": "我受得了的工作节奏",
      "conditionsOptions": [
        {
          "id": "deadline-pressure",
          "track": "roleA",
          "label": "赶交件日",
          "summary": "能接受某些周必须连轴赶件，交不出来就要解释。",
          "interviewQuestions": [
            "交件日怎么定？赶不及时谁来协调？"
          ]
        },
        {
          "id": "repetition",
          "track": "roleA",
          "label": "长时间重复同一工序",
          "summary": "能接受一天里大量时间在做同一类动作，仍保持同样精度。",
          "interviewQuestions": [
            "工序是固定分工还是轮岗？"
          ]
        },
        {
          "id": "appointment-load",
          "track": "roleB",
          "label": "被预约切碎的一天",
          "summary": "能接受一天被切成很多段，每段只够处理一个患者的问题。",
          "interviewQuestions": [
            "日均接诊量多少？复诊占几成？"
          ]
        },
        {
          "id": "long-cycle",
          "track": "roleB",
          "label": "疗程以年计",
          "summary": "能接受同一批患者跟一两年，结果要很久才看得到。",
          "interviewQuestions": [
            "中途换医师或转诊怎么交接？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请对方讲一次最近的退回件：谁发现问题、原因怎么写、最后谁签字重做？"
      ],
      "crossTrackNote": "两栏可以交叉勾，但别混着算。拿一件真实成品走一遍：你更愿意把它做出来，还是更愿意判断它该不该这样做。",
      "offlinePrintHint": "打印后写下你能接受的每周加急件数、每日重复工序时长，面谈时对照对方的排产表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面核对：二十件保持器怎么清账",
      "summary": "只用纸面记录，不接触患者也不操作设备。先核件数，再标状态，最后写清谁改设计。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 51-9081.00 牙科技工任务",
          "href": "https://www.onetonline.org/link/details/51-9081.00",
          "note": "修复体制作、检验与记录的任务来源。"
        },
        {
          "label": "O*NET 29-1023.00 正畸医师任务",
          "href": "https://www.onetonline.org/link/details/29-1023.00",
          "note": "评估、方案与复诊追踪的任务来源。"
        },
        {
          "label": "国家药监局｜定制式义齿检查指导原则",
          "href": "https://www.cfdi.org.cn/cfdi/resource/news/16941.html",
          "note": "核查定制式义齿生产记录。题内厚度要求另由纸面委制单给出。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "技工轨 · 清状态",
        "instruction": "写三行：① 十二加三加五是否等于投料数；② 待检件与返工件分别怎么标；③ 你要补哪两项记录。"
      },
      "taskB": {
        "title": "临床轨 · 定变更",
        "instruction": "先用一行核对批次总数，分开待检和返工状态，说明返工需另编号。另写三行：① 现有记录能不能判断压迫原因；② 若需改设计，走哪份单；③ 这一件在结论出来前算什么状态。"
      },
      "rubricTitle": "自查：一个等式加两条边界",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "rubricPassRule": "两条共用项与本轨那一条都成立才算完成；把待检件算进已交付，本页退回。",
      "rubricItems": [
        "共用一｜对得上：12 + 3 + 5 = 20，与投料批次一致。",
        "共用二｜不会混：待检与返工单独标，返工另编号。",
        "技工轨｜向开单医师书面确认允许偏差，另留逐件检验记录。",
        "临床轨｜变更重新开单并书面签署，结论前该件不判合格。"
      ],
      "sampleAnswerALabel": "技工轨样答：",
      "sampleAnswerA": "纸面设定下：12 加 3 加 5 等于 20，与投料数一致。待检 5 件标「待检」不并入合格，返工 3 件重新编号并注明原因。记录未写允许偏差，向开单医师请求书面澄清；另留逐件检验记录。",
      "sampleAnswerBLabel": "临床轨样答：",
      "sampleAnswerB": "纸面设定下：先对账，12 加 3 加 5 是 20，五个待检不能并入合格，三件返工要另给编号。再看这一件：现有记录不足以判断压迫原因，因为厚度与单一致、已有佩戴后压迫的回报，但缺客观就位检查结果。需改设计就由开单医师重新开单、写明变更点并作书面签署。结论出来前，这一件按「待临床复核」处理，不判合格也不报废。",
      "showPublicLinkNotes": true,
      "factSummary": "批次。 保持器 20 件，加工单要求膜片 0.9 毫米，未写允许偏差。\n\n记录。 已交付 12 件；返工 3 件（边缘不密合）；待检 5 件。\n\n反馈。 临床端报告 1 件戴入后患者自觉压迫，该件厚度与加工单一致。\n\n规则。 待检不计入合格；返工须重新编号；变更设计须重新开单，不得口头修改。\n\n题设要求原开单医师批准并以书面签署确认任何设计变更。"
    },
    "tools": {
      "title": "先分清你想做件，还是想定方案",
      "summary": "一个签字保的是这件的尺寸与状态，一个签字保的是这个方案对不对。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "制作与诊断谁负责",
          "description": "把加工单、验收标准与责任主体并排看。",
          "purposeHint": "两份招聘都写「熟悉口腔修复」，看不出差别时用。",
          "ctaLabel": "两岗对照看",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "面谈提问页",
          "description": "把计件方式、检验口径与变更流程写成问题。",
          "purposeHint": "准备进技工所或诊所，怕问不清责任时用。",
          "ctaLabel": "填写提问页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "动手与判断偏好自评",
          "description": "看你更愿意把件做出来，还是更愿意判断该不该做。",
          "purposeHint": "两边都试过、想定一个方向时做这项。",
          "ctaLabel": "做兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "节拍与重复度适应测试",
          "description": "梳理你对赶件、重复工序与长疗程的接受度。",
          "purposeHint": "想进技工所，但不确定受不受得了节拍时用。",
          "ctaLabel": "看节奏适配",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "牙科技工室技术员",
          "href": "/zh/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "正畸医师",
          "href": "/zh/career/jobs/orthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "技工室觉得设计不合理，能自己改吗？",
        "answer": "不能。改动设计参数属于方案层，须由开单的医师重新下单并注明变更点。技工室可以提出疑问、写进沟通记录，但不能用「这样更好做」当理由擅自改，否则出了问题无法追溯是哪一版。"
      },
      {
        "id": "pay-industry",
        "question": "牙科技工和正畸岗位的收入能怎么比？",
        "answer": "工资表口径不同时，先看同城同级的书面给付：底薪、计件或绩效、休息日与加班、培训及材料费用。技工岗位可核病例制作记录、返工复核及质量职责是否入级；正畸岗位可核实际聘任、授权范围及诊疗记录责任怎样进入绩效。低价只做接件或重复录模、缺少复核反馈的职位，不等同病例质量经验。按保证发薪月数折为年包，再分别估算计件数量、培训自费和班次。"
      },
      {
        "id": "entry",
        "question": "做技工要什么证？做正畸要什么证？",
        "answer": "技工侧看生产资质与手上功夫：定制式义齿按医疗器械管理，管理类别与生产许可要求须按现行分类目录核对，不是有手艺就能接单。口腔医师需取得资格并完成注册，按登记范围执业。申请正畸岗位时另查医院要求的专科训练、进修与病例经验。"
      },
      {
        "id": "same-letters",
        "question": "两岗字母一样只是顺序不同，说明什么？",
        "answer": "说明两边的兴趣结构接近，但落点不同。技术员 RIC 把现实型放最前，动手占比大；医师 IRC 把研究型放最前，判断占比大。顺序读不出谁能下诊断，也不能当职级。"
      },
      {
        "id": "outlook",
        "question": "技工室岗位是不是在减少？",
        "answer": "美国数据显示 2025 至 2035 年该职业约减少 5.9%、约两千人，但每年仍有约三千六百个空缺，主要来自替补。中国侧没有同口径的职业预测，本页不给趋势判断。想判断本地行情，看当地技工所的招聘频次与交件周期。"
      },
      {
        "id": "ai",
        "question": "数字化和 AI 会替掉哪一段？",
        "answer": "规则化的部分已经在替：口扫数据整理、排版、生成初版设计、比对版本差异。不能替的是判断与担责：这批模型能不能用、这件该不该放行、这个方案对这个病例成不成立。设备与软件文档不能代替人批准，验收仍要签字。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "两个门类的工资原表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位年平均工资（制造业与卫生门类）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "制造业非私营 113,594、私营 76,055；卫生和社会工作非私营 146,266、私营 75,631。门类均值，无职业分项。"
          },
          {
            "label": "国家统计局｜行业分类与工资统计口径说明",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "说明统计范围与法人单位口径，跨门类不可直接比较。"
          }
        ]
      },
      {
        "id": "cn-credential",
        "title": "器械与执业依据",
        "links": [
          {
            "label": "国家药监局｜定制式义齿检查指导原则",
            "href": "https://www.cfdi.org.cn/cfdi/resource/news/16941.html",
            "note": "国家药监局文件，由药品审核查验中心转载，附定制式义齿检查指导原则。"
          },
          {
            "label": "国家卫生健康委员会｜医师执业注册",
            "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992842.html",
            "note": "《中华人民共和国医师法》第十三、十四条支持执业注册及范围。"
          }
        ]
      },
      {
        "id": "task-interest",
        "title": "任务与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜51-9081.00 牙科技工",
            "href": "https://www.onetonline.org/link/details/51-9081.00",
            "note": "制作、检验与记录的任务来源。"
          },
          {
            "label": "O*NET OnLine｜29-1023.00 正畸医师",
            "href": "https://www.onetonline.org/link/details/29-1023.00",
            "note": "评估、方案与复诊追踪的任务来源。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码 RIC 与 IRC 的出处；同字母异序只表示强度顺序。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "美国工资、行业列与预测",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，仅覆盖受雇人员。"
          },
          {
            "label": "BLS｜2025 年 5 月行业与职业交叉估计",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "牙医诊所 51,380 与医疗设备制造 47,280 的行业口径来自合并组 51-9080，非本细分职业单独采集。"
          },
          {
            "label": "BLS｜职业就业预测表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年变化与年均空缺；与 OEWS 在岗数不是同一统计量。"
          }
        ]
      },
      {
        "id": "dental-zh-production-and-training",
        "title": "制作、培训与委托机构原件",
        "links": [
          {
            "label": "北京市药监局｜定制式义齿生产检查要点",
            "href": "https://yjj.beijing.gov.cn/yjj/ztzl48/ylqxjgfwzn/jdjczn61/747883/index.html",
            "note": "应用限定制式义齿。用来比较任务记录与生产管理，不给保持器做法规分类。"
          },
          {
            "label": "北京市药监局｜增材制造定制式义齿技术审评规范",
            "href": "https://yjj.beijing.gov.cn/yjj/ztzl48/ylqxjgfwzn/jsscgfzl64/wycp73/326120810/index.html",
            "note": "仅说明该类产品的设计机构与生产企业分工。"
          },
          {
            "label": "上海市药监局｜定制式口腔义齿外协加工监管",
            "href": "https://www.shanghai.gov.cn/gwk/search/content/362780a7f999433e9b31a425c368618d",
            "note": "上海外协加工职责与适用范围，非所有口腔器械的规则。"
          },
          {
            "label": "教育部｜高职口腔医学技术专业实训规范",
            "href": "https://www.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zxyqsbzbgf/202112/P020211231305325941094.pdf",
            "note": "查口腔修复与正畸工艺训练分项，学历训练不能替代临床授权。"
          }
        ]
      },
      {
        "id": "tongji-lab-and-ortho-hiring",
        "title": "同院两岗招聘原件",
        "links": [
          {
            "label": "上海同济口腔医院｜技工中心与正畸科招聘",
            "href": "https://kouqiang.tongji.edu.cn/info/1020/4284.htm",
            "note": "2026 年 11 月公告第二节。临床医师表列口腔正畸科，下一项列技工中心。仅证明该院该轮要求。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-orthodontists",
    "locale": "en",
    "title": "Dental Laboratory Technicians vs. Orthodontists: one appliance, two signatures",
    "shortTitle": "Build the piece vs own the plan",
    "description": "An appliance passes through a prescription, a bench and a chair. The technician answers whether this unit was built to the order and what state it is in; the orthodontist answers whether this plan fits this patient and whether the unit is acceptable. The comparison separates fabrication records from clinical judgement, with a paper-only count reconciliation.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A dental laboratory technician owns the physical result: whether the unit matches the written order, which material and version were used, and what the inspection record says. An orthodontist owns the decision behind it: whether treatment is appropriate, what the appliance should accomplish, and whether what came back is acceptable in the mouth. On one retainer, the technician answers whether it was made correctly and the orthodontist answers whether it should have been made this way at all.",
      "roleA": {
        "badgeTitle": "Dental Laboratory Technicians",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Posted as dental technician, CAD/CAM designer, crown and bridge technician, removable technician, quality coordinator. Bench, digital design and inspection roles hand over different things.",
        "keywords": "work order, scan or model, appliance version, remake log"
      },
      "roleB": {
        "badgeTitle": "Orthodontists",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "A dental specialty; patients say braces doctor or aligner doctor. Works in a practice and orders appliances from a lab, in house or commercial.",
        "keywords": "diagnosis and plan, progress review, appliance selection, acceptance criteria"
      },
      "interviewBoundaryTitle": "Three answers to get before you take the bench or the chair",
      "interviewBoundaryQuestions": [
        "Who signs the work order, and does a design change require a new one?",
        "If my inspection passes a unit, can the practice still reject it, and who writes the reason?",
        "How are remake hours counted, and who absorbs the material cost?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RIC and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One work order, two stretches of road",
      "summary": "The bench turns a design into a traceable object; the clinic turns a patient's condition into a plan someone can execute. They meet at the question of whether this unit goes in the mouth.",
      "ariaLabel": "Dental appliance fabrication flow and orthodontic care flow with handoff points",
      "leftZoneTitle": "On the bench",
      "leftSteps": [
        {
          "title": "Read the order",
          "detail": "Confirm case number, material, shade and due date, then convert the scan or model into something machinable"
        },
        {
          "title": "Fabricate and self-check",
          "detail": "Work the routing sheet, check margins, thickness and contacts piece by piece, and record parameters as you go"
        },
        {
          "title": "Inspect and ship",
          "detail": "Mark each unit pass, remake or scrap against the inspection list, and send it out with version and record attached"
        }
      ],
      "centerZoneTitle": "Same appliance: order, model and inspection sheet",
      "upperBridge": {
        "title": "Order goes down",
        "line1": "Design and material requirements",
        "line2": "Due date and acceptance criteria"
      },
      "lowerBridge": {
        "title": "Object comes back",
        "line1": "Finished unit and its state",
        "line2": "Remake reason and version change"
      },
      "rightZoneTitle": "In the clinic",
      "rightSteps": [
        {
          "title": "Assess and plan",
          "detail": "Read imaging and the mouth, decide whether to treat, which appliance and how many stages"
        },
        {
          "title": "Write the order",
          "detail": "Turn the plan into instructions with dimensions and constraints, and explain the expected course to the patient"
        },
        {
          "title": "Seat and review",
          "detail": "Check the unit against the plan, record how it seated, and decide to continue, adjust or remake"
        }
      ]
    },
    "matrix": {
      "title": "Same dental chain, one hands over an object, one hands over a decision",
      "summary": "Eight rows: where accountability sits, what each side reads, what gets handed over, who gets hurt first, the room you work in, how people enter, and the two lines people cross. The last three stay folded.",
      "roleAColumn": "Laboratory fabrication",
      "roleBColumn": "Orthodontic practice",
      "expandButtonLabel": "Show 3 more: How people enter, Where the line gets crossed, What the two sides argue about",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountable",
          "dimension": "Where accountability sits",
          "roleA": "Whether this unit matches the ordered version and material, and whether the inspection state is honest.",
          "roleB": "Whether this patient should be treated, what the appliance must achieve, and whether it is acceptable.",
          "defaultVisible": true
        },
        {
          "id": "reads",
          "dimension": "What each side reads",
          "roleA": "Work order, scan or model, routing sheet, inspection criteria.",
          "roleB": "Imaging, intraoral findings, prior records, what the patient reports.",
          "defaultVisible": true
        },
        {
          "id": "hands-over",
          "dimension": "What leaves the bench or the clinic",
          "roleA": "A finished unit with version and inspection record, ready to seat or remake.",
          "roleB": "An executable plan and order, then a seating decision at the next visit.",
          "defaultVisible": true
        },
        {
          "id": "hurt-first",
          "dimension": "Who is hurt first by an error",
          "roleA": "A wrong dimension or material costs the patient another trip and eats bench hours.",
          "roleB": "A wrong plan or acceptance call costs the patient an unnecessary course or a delay.",
          "defaultVisible": true
        },
        {
          "id": "room",
          "dimension": "Room and tempo",
          "roleA": "A fixed bench, piece-rate rhythm, long stretches when a due date closes in.",
          "roleB": "An operatory on an appointment grid, with the day cut into short blocks.",
          "defaultVisible": true
        },
        {
          "id": "way-in",
          "dimension": "How people enter",
          "roleA": "Whether you can read an order and finish a unit that survives your own inspection. The U.S. Department of Labor task profiles put work to prescription and inspection against specifications on this track.",
          "roleB": "Degree, license and specialty training; missing one means you cannot treat independently. The same task profiles also include appliance fabrication for orthodontists. Follow the decision: defining a treatment goal and fitting an appliance on a patient belong to the clinical track.",
          "defaultVisible": false
        },
        {
          "id": "crossing",
          "dimension": "Where the line gets crossed",
          "roleA": "Changing a design parameter because it builds easier, without going back to the order.",
          "roleB": "Telling the lab to use its judgement, with no written change on file.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "What the two sides argue about",
          "roleA": "A rejected unit comes back with no stated reason, so the remake is guesswork.",
          "roleB": "A unit arrives after the patient is already in the waiting room.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Twenty retainers: twelve delivered, three remade, five waiting",
      "summary": "Paper scenario: a batch of 20 retainers ordered at 0.9 mm material. The lab log shows 12 delivered to the clinic, three remade for poor marginal fit and five still awaiting inspection. The clinic reports that one seated unit felt tight to the patient.",
      "triggerLabel": "Is this a fabrication problem or a plan problem: ",
      "triggerBody": "The lab’s thickness record matches the value on the order. The order gives no tolerance. The clinic records discomfort; the treating orthodontist still needs to review its cause. The delivery date passed two days ago.",
      "triggerCaveat": "Counts, thickness and the reported sensation are paper settings for practising record reading and handoff. They refer to no real patient, case or laboratory, and the page offers no clinical guidance.",
      "rows": [
        {
          "stage": "Lay the records out",
          "roleLabel": "Laboratory fabrication (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Of 20 units, 12 were delivered, three remade for marginal fit and five await inspection; each unit carries a number and a traceable material lot.",
          "openGaps": "The order states no tolerance for thickness, and remake counts are not accumulated per unit.",
          "actionAndApproval": "Put all 20 inspection entries and lot numbers on one sheet, flag remakes and pending units, and have quality review it before anything else ships."
        },
        {
          "stage": "Separate the layers",
          "roleLabel": "Orthodontic practice (simulated)",
          "tone": "roleB",
          "verifiedFacts": "The unit reported as tight matches the ordered thickness, and no record links the patient's report to a measured dimension.",
          "openGaps": "Whether the plan needs changing or that one unit seated poorly cannot be settled from the file as it stands.",
          "actionAndApproval": "The treating orthodontist reviews how the unit seated and records a conclusion; if the plan changes, a new order states the change rather than the lab adjusting informally."
        },
        {
          "stage": "Close the batch",
          "roleLabel": "Lab intake and inspection (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Twelve delivered plus three remade plus five pending equals 20, matching the batch that entered production.",
          "openGaps": "The supply agreement does not allocate remake hours, and no change-order template exists yet.",
          "actionAndApproval": "The ordering orthodontist signs any written design change. The lab acknowledges receipt, records inspection separately, assigns a new remake number and files the order before closing."
        }
      ],
      "recoveryAcceptanceTitle": "When the batch counts as closed",
      "recoveryAcceptanceCriteria": "Counts reconcile, every unit has an inspection state, each remake has a reason and count, and any design change carries the ordering orthodontist’s signature and a lab receipt. Miss one and the batch stays open.",
      "defenseLayerNote": "The split is not craftsmanship. The technician promises this unit was built as ordered; the orthodontist promises this plan holds for this patient."
    },
    "payAndCerts": {
      "title": "Pay: two exact occupations, two different working arrangements",
      "summary": "Both U.S. figures describe a single occupation, so they can be subtracted. What they cannot tell you is what an owner-operator earns, because the survey leaves the self-employed out.",
      "salaryHeading": "Same survey, different coverage",
      "salaryBody": "The bench figure first. BLS puts the May 2025 median for dental laboratory technicians (SOC 51-9081) at $49,610, with $36,660 at the 10th percentile, $40,420 at the 25th, $62,070 at the 75th and $76,940 at the 90th. The published median hourly rate is $23.85. The 10th percentile is a distribution point, not a starting wage. Employment is about 34,400, projected to fall 5.9% by 2035, roughly 2,000 jobs, while about 3,600 openings a year are projected, including replacement openings. The industry rows are published on the combined 51-9080 group, so a dental office at $51,380 and medical equipment manufacturing at $47,280 describe that broader group, not this subcategory on its own.\n\nThe clinic figure sits far above it, and the arithmetic is legitimate because both are single occupations. Orthodontists (SOC 29-1023) show a May 2025 median of $289,140, with $99,850 at the 10th percentile, $146,580 at the 25th, $342,300 at the 75th and $416,000 at the 90th; employment is 6,210 with roughly 200 openings a year including replacement. Subtract $49,610 from $289,140 and you get $239,530. That number is real as a difference between two medians, but read the coverage before you treat it as a career target: OEWS counts wage and salary workers, so an orthodontist who owns the practice may sit outside the table entirely.\n\nCompare the time and cost of the two entry routes separately from employee wages. A lab offer may include on-the-job learning; an orthodontic offer may require a dental degree, residency and licensure. A named Nevada posting illustrates the latter requirements for one employer. For a same-location comparison, subtract your own training and unpaid time from a timeline of guaranteed earnings. The wage distributions do not measure the cause of the gap or an individual earnings ceiling.",
      "certs": [
        {
          "name": "State dental license plus specialty training",
          "officialScope": "Orthodontists practice as licensed dentists who have completed accredited specialty training. A named Nevada posting asks for a DDS or DMD, an accredited orthodontic residency and a Nevada dental license by the first day.",
          "workplaceBoundary": "A dental license alone does not make someone an orthodontist; the specialty training is separate. Requirements sit with each state board, so a license in one state does not carry to another automatically.",
          "verificationTips": "Ask which state board issued the license, whether the residency was accredited, and who covers supervision of auxiliaries.",
          "officialLinks": [
            {
              "label": "O*NET Orthodontists profile",
              "href": "https://www.onetonline.org/link/details/29-1023.00",
              "note": "Task, preparation and work context profile for the specialty."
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
          "name": "Bench preparation and lab requirements",
          "officialScope": "For a bench employee, distinguish role-specific training from state laboratory regulation. Texas requires qualifying labs to have a certified technician, subject to statutory exceptions. Washington registers dental laboratories and sets conditions for a designated person under its qualifying routes.",
          "workplaceBoundary": "An employee may assist with fabrication under the applicable laboratory arrangement. Training does not authorize a technician to diagnose, revise a prescription or approve clinical use.",
          "verificationTips": "Ask what training the lab provides, what must be written on the work order, who may authorize changes and who signs inspection.",
          "officialLinks": [
            {
              "label": "O*NET Dental Laboratory Technicians profile",
              "href": "https://www.onetonline.org/link/details/51-9081.00",
              "note": "Task, tool and preparation profile for the bench side."
            },
            {
              "label": "BLS OOH data for occupations without a full profile",
              "href": "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
              "note": "Wage, education and outlook row used for this occupation."
            },
            {
              "label": "Washington dental laboratory registration",
              "href": "https://doh.wa.gov/licenses-permits-and-certificates/facilities-z/dental-laboratories",
              "note": "The state describes lab registration and qualifying personnel conditions."
            }
          ]
        },
        {
          "name": "Laboratory and dental practice permissions",
          "officialScope": "Texas and Florida regulate dental laboratories. Texas addresses a certified technician at qualifying laboratories and specifies exceptions; Florida requires biennial registration for covered dental laboratories.",
          "workplaceBoundary": "Laboratory registration and a technician credential govern different responsibilities from the dentist's authority to diagnose or set treatment. A prosthodontics or orthodontics role may also require specialty training or employer credentialing.",
          "verificationTips": "For a laboratory opening, ask who holds the registration and what the designated technician does. For the clinician track, check state licensure and the posting's specialty and privileging requirements.",
          "officialLinks": [
            {
              "label": "Texas dental laboratory statute",
              "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.266.htm",
              "note": "Sections 266.151–.152 address registration, certified technician requirements and exceptions."
            },
            {
              "label": "Florida dental laboratory registration statute",
              "href": "https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&Search_String=&URL=0400-0499%2F0466%2FSections%2F0466.032.html",
              "note": "Section 466.032 addresses operation and biennial registration of a laboratory."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four items to settle before the first day",
      "interviewChecklistQuestions": [
        {
          "label": "How you are paid",
          "question": "Is pay hourly or per unit, and do remakes count toward hours worked?"
        },
        {
          "label": "Peak load",
          "question": "How many units leave the bench on a heavy day, and what share is rush work?"
        },
        {
          "label": "Quality call",
          "question": "Who inspects, and where is the scrap or remake standard written down?"
        },
        {
          "label": "Learning curve",
          "question": "How long before someone owns a case end to end, and who trains them?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the craft you want, the pace you can hold",
      "summary": "The skills column is about owning an object through inspection. The conditions column is about staying accurate when due dates compress. They are not scored together.",
      "skillsHeading": "Three things I want to get steady at",
      "skillsOptions": [
        {
          "id": "order-reading",
          "track": "roleA",
          "label": "Read an order properly",
          "summary": "You want to confirm case number, material, shade and date, and ask rather than guess when something is missing.",
          "interviewQuestions": [
            "Who signs the order, and does a design change need a new one?"
          ]
        },
        {
          "id": "cad",
          "track": "roleA",
          "label": "Make digital design machinable",
          "summary": "You want parameters good enough to produce, with every revision recoverable.",
          "interviewQuestions": [
            "How are design files named, and how long are old versions kept?"
          ]
        },
        {
          "id": "inspection",
          "track": "roleA",
          "label": "Catch your own defects",
          "summary": "You want to run the inspection list yourself before a unit leaves, not after a clinic rejects it.",
          "interviewQuestions": [
            "How many inspection points are there, and who double-checks?"
          ]
        },
        {
          "id": "explaining",
          "track": "roleB",
          "label": "Explain a plan out loud",
          "summary": "You want to tell a patient why this appliance, how many visits, and what could change.",
          "interviewQuestions": [
            "How long is a new-patient consultation, and who handles follow-up questions?"
          ]
        }
      ],
      "conditionsHeading": "Pace I can hold",
      "conditionsOptions": [
        {
          "id": "due-dates",
          "track": "roleA",
          "label": "Due dates that bunch up",
          "summary": "Some weeks require long stretches at the bench, and a missed date needs explaining.",
          "interviewQuestions": [
            "How are due dates set, and who renegotiates when the bench is overloaded?"
          ]
        },
        {
          "id": "repetition",
          "track": "roleA",
          "label": "The same step for hours",
          "summary": "Much of the day is one repeated motion, and the precision still has to hold.",
          "interviewQuestions": [
            "Is the bench split by station or rotated?"
          ]
        },
        {
          "id": "grid",
          "track": "roleB",
          "label": "A day cut into slots",
          "summary": "The schedule fragments the day into short blocks, each with a different patient.",
          "interviewQuestions": [
            "How many patients a day, and what share are progress checks?"
          ]
        },
        {
          "id": "long-course",
          "track": "roleB",
          "label": "Cases that run for years",
          "summary": "You follow the same patients for a long time before the result is visible.",
          "interviewQuestions": [
            "How are cases handed over when a clinician leaves or a patient transfers?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask for one recent remake: who noticed, what reason was recorded, and who signed off on rebuilding it."
      ],
      "crossTrackNote": "Cross the columns if you want, but keep the scores apart. Hold one finished unit in your hand and ask whether you would rather make it or decide whether it should exist.",
      "offlinePrintHint": "Note how many rush units a week and how many hours of one repeated step you can take, then compare with the lab's production board."
    },
    "desktopExercise": {
      "sectionTitle": "5 minutes on paper: reconciling twenty retainers",
      "summary": "Records only. No patient contact, no equipment, no clinical instruction. Reconcile the count, mark each state, then say who may change the design.",
      "publicLinksHeading": "Public documents behind this exercise: ",
      "publicLinks": [
        {
          "label": "O*NET 51-9081.00 dental laboratory technicians",
          "href": "https://www.onetonline.org/link/details/51-9081.00",
          "note": "Fabrication, inspection and record tasks behind this exercise."
        },
        {
          "label": "O*NET 29-1023.00 orthodontists",
          "href": "https://www.onetonline.org/link/details/29-1023.00",
          "note": "Assessment, planning and progress review tasks."
        },
        {
          "label": "BLS wage and employment data for this occupation",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "Context for the pay figures quoted on this page."
        }
      ],
      "factSummaryHeading": "Case facts (paper setting): ",
      "taskA": {
        "title": "Bench track: reconcile the states",
        "instruction": "Three lines. Show whether the counts add up to the batch; say how pending and remade units are marked; name the two records you would add."
      },
      "taskB": {
        "title": "Clinic track: own the change",
        "instruction": "First reconcile the batch total and mark the pending and renumbered remake units. Then use three lines to say whether the file can settle the cause, name the document for a design change, and state what the unit counts as before a conclusion."
      },
      "rubricTitle": "Self-check: one equation, two boundaries",
      "rubricHeading": "Check shared and track-specific criteria",
      "rubricPassRule": "Both shared items plus your track item must hold. Counting pending units as delivered sends the page back.",
      "rubricItems": [
        "Shared 1: 12 plus 3 plus 5 equals 20, matching the batch.",
        "Shared 2: pending and remade units are marked separately, and remakes get new numbers.",
        "Bench: record the missing tolerance, request written clarification from the prescriber and log each inspection.",
        "Clinic: a design change needs a new written order signed by the ordering orthodontist, and the unit stays unclassified until a conclusion is recorded."
      ],
      "sampleAnswerALabel": "Bench sample: ",
      "sampleAnswerA": "On the paper facts: 12 plus 3 plus 5 is 20, which matches the batch. The five pending units stay marked pending and are excluded from the passed count, and the three remakes get new numbers with the reason attached. I would flag the missing tolerance, request written clarification from the prescribing orthodontist, and log each inspection.",
      "sampleAnswerBLabel": "Clinic sample: ",
      "sampleAnswerB": "On the paper facts: first the count, 12 plus 3 plus 5 gives 20, the five pending units do not join the accepted total and the three remakes take new numbers. Then this unit: the file cannot settle the cause, because thickness matches the order and the complaint is recorded without objective seating findings. For a design change, have the prescribing orthodontist issue and sign a new written order. Until that orthodontist records a conclusion, that unit stays neither accepted nor scrapped.",
      "showPublicLinkNotes": true,
      "factSummary": "Batch. 20 retainers ordered at 0.9 mm; the order states no tolerance.\n\nLog. 12 delivered, 3 remade for marginal fit, 5 awaiting inspection.\n\nReport. One seated unit felt tight; its thickness matches the order.\n\nRules. Pending units never count as passed; remakes get new numbers; the prescribing orthodontist reviews the fit concern and issues a new written order for any design change. In this exercise, only the orthodontist who issued the order signs a design revision. The lab acknowledges receipt without approving the revision."
    },
    "tools": {
      "title": "Pick the side you would rather defend",
      "summary": "One signature stands behind a unit's dimensions; the other stands behind a plan. Choose by the material you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two-role view",
          "tone": "neutral",
          "title": "Fabrication versus clinical ownership",
          "description": "Set the work order, acceptance criteria and accountable party side by side.",
          "purposeHint": "Use when two postings both mention dental appliances and neither is clear.",
          "ctaLabel": "See both files side by side",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action notes",
          "tone": "accent",
          "title": "Interview question sheet",
          "description": "Turn pay method, inspection standards and change control into questions.",
          "purposeHint": "Use before a lab or practice interview when responsibility is vague.",
          "ctaLabel": "Turn them into questions",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Making versus judging",
          "description": "See whether you lean toward building the piece or deciding whether it should exist.",
          "purposeHint": "Use when you have tried both and want to commit to one.",
          "ctaLabel": "Start the interest test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Tempo and repetition fit",
          "description": "Sort out how much deadline pressure and repeated work you want.",
          "purposeHint": "Use when the bench appeals but the production pace worries you.",
          "ctaLabel": "Check the pace fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation files",
      "profileLinks": [
        {
          "label": "Dental Laboratory Technicians",
          "href": "/en/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "Orthodontists",
          "href": "/en/career/jobs/orthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "change-request",
        "question": "Can the lab adjust a design when it looks wrong on the bench?",
        "answer": "It can raise the question, but not make the change. Design belongs to the prescribing clinician, so a revision travels on a new written order. Informal adjustment leaves two versions in circulation and no way to explain later which one was used."
      },
      {
        "id": "pay-gap",
        "question": "What should I compare besides the two wage figures?",
        "answer": "Compare bases, guaranteed paid hours, case-based payments and any lab, equipment or training costs. On the lab side, check how documented quality review, remake accountability and the complexity of assigned cases affect grade. On the orthodontic side, check clinical responsibilities and how the practice allocates paid time and any production-based pay. Filling intake fields or rekeying orders without feedback does little to demonstrate either kind of responsibility. Normalize guaranteed annual compensation at the same location and grade before modeling contingent volume. Education and occupational wage distributions describe different things, and the data do not establish one as the cause of the other."
      },
      {
        "id": "license",
        "question": "Do I need a license to work on the bench?",
        "answer": "Training for ordinary bench jobs can come from a vocational program, an associate degree or supervised work. Check which person must meet the laboratory’s legal qualification. Texas generally requires a registered commercial dental lab to designate at least one Certified Dental Technician, subject to statutory exceptions. Washington requires a qualifying CDT or licensed dentist in the applicable laboratory supervision role. Those rules affect who may run or supervise the lab. Ask the employer whether the vacancy is an ordinary technician role, the designated qualified role or a lab operator position."
      },
      {
        "id": "letters",
        "question": "The two interest codes use the same letters. Does that mean the jobs are similar?",
        "answer": "It means the interest structure overlaps, not that the work does. Realistic first on the bench reflects hands-on fabrication; investigative first in the clinic reflects diagnosis and planning. The order shows relative strength and says nothing about who may treat a patient."
      },
      {
        "id": "decline",
        "question": "Is the technician job disappearing?",
        "answer": "BLS projects a 5.9% decline from 2025 to 2035, about 2,000 jobs, while about 3,600 openings a year still arise from replacement. Those two numbers point in different directions on purpose: a shrinking occupation can still hire steadily because people leave. Read the local hiring pattern before drawing a conclusion about one city."
      },
      {
        "id": "automation",
        "question": "What does software actually take over here?",
        "answer": "The repeatable parts: organising scan data, nesting a design, generating a first draft, comparing versions, flagging a mismatch against the order. What stays human is approval and consequence: whether this model is usable, whether this unit passes, whether this plan fits this patient. A software report does not sign an inspection record."
      }
    ],
    "sourceGroups": [
      {
        "id": "us-pay",
        "title": "Two occupation series and their industry rows",
        "links": [
          {
            "label": "BLS OEWS tables, May 2025",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Medians and percentiles for both occupations, covering employees rather than owners."
          },
          {
            "label": "BLS industry and occupation estimates",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "Dental office and medical equipment manufacturing rows, published on the combined 51-9080 group."
          },
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Decline, replacement openings and projected change through 2035."
          }
        ]
      },
      {
        "id": "us-credential",
        "title": "Licensing and preparation",
        "links": [
          {
            "label": "O*NET Orthodontists",
            "href": "https://www.onetonline.org/link/details/29-1023.00",
            "note": "Specialty tasks and preparation level."
          },
          {
            "label": "O*NET Dental Laboratory Technicians",
            "href": "https://www.onetonline.org/link/details/51-9081.00",
            "note": "Bench tasks, tools and training routes."
          },
          {
            "label": "BLS OEWS orthodontist profile by area",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=290000&measure=13&occupation=291023&year=2025",
            "note": "State and metro views of the same occupation."
          }
        ]
      },
      {
        "id": "interest",
        "title": "Interest codes used on this page",
        "links": [
          {
            "label": "O*NET interest type file, version 31.0",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of RIC and IRC; identical letters in a different order are not a ranking."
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
            "href": "https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&Search_String=&URL=0400-0499%2F0466%2FSections%2F0466.032.html",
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
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Dental laboratory technician national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/51-9081.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          }
        ]
      },
      {
        "id": "us-ortho-office-lab-scope",
        "title": "Lab fabrication and orthodontic office roles",
        "links": [
          {
            "label": "American Association of Orthodontists: orthodontic office careers",
            "href": "https://aaoinfo.org/orthodontic-staff-career/",
            "note": "See Clinical Roles, especially Laboratory Technician and Records Technician."
          },
          {
            "label": "American Dental Association: dental laboratory technician",
            "href": "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
            "note": "See job responsibilities and training."
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-orthodontists",
    "locale": "zh-TW",
    "title": "牙體技術師 vs 齒顎矯正科牙醫師：同一副維持器，一個按委製單製作，一個定計畫與驗收",
    "shortTitle": "做件 vs 定計畫",
    "description": "一副維持器從委製單到戴入患者口內，中間隔著兩套紀錄。牙體技術師對「這一件依哪個版本做出來、檢驗狀態是什麼」負責，齒顎矯正科牙醫師對「為什麼做、做到什麼程度算合格」負責。本文比較兩者在委製單、版本、重製與驗收上的分界，並附一份只用紙面紀錄就能完成的核對練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "牙體技術師負責把設計做成可交付的實物：委製單怎麼讀、模型與口掃資料怎麼轉成贋復物、重製與檢驗紀錄怎麼留。齒顎矯正科牙醫師負責判斷：這個病例要不要做、做成什麼形態、戴入後算不算達到目標，以及回診時要調整還是重做。同一副維持器上，技術師回答「這一件做得對不對」，醫師回答「這一件該不該這樣做」。",
      "roleA": {
        "badgeTitle": "牙體技術師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "職缺名稱可見牙體技術師、數位牙技師、瓷牙技術員、牙體技術所品管。製作、數位設計與品管三類職務，交出的東西不同。",
        "keywords": "委製單、模型與口掃、贋復物版本、重製紀錄"
      },
      "roleB": {
        "badgeTitle": "齒顎矯正科牙醫師",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "即牙科矯正專科醫師，患者口中說的「矯正醫師」。於醫療機構執行業務，與牙體技術所之間是委製與驗收關係。",
        "keywords": "診斷與計畫、回診評估、裝置選擇、驗收標準"
      },
      "interviewBoundaryTitle": "面談問清三件事：誰開單、誰判合格、誰決定重製",
      "interviewBoundaryQuestions": [
        "委製單由誰簽具？改設計要不要重新開單？",
        "我這邊檢驗合格，臨床端還會不會退回？退回理由由誰寫？",
        "重製工時怎麼計？材料成本由哪一方負擔？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RIC 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一張委製單走兩段路：做出來，與判合格",
      "summary": "牙技端把設計與資料變成可交付的實物，臨床端把患者情況變成可執行的事項。兩端在「這一件能不能戴」這個節點交手。",
      "ariaLabel": "牙科贋復物製作流程與齒顎矯正照護流程的分工與交接",
      "leftZoneTitle": "牙技這一端",
      "leftSteps": [
        {
          "title": "讀單與建模",
          "detail": "確認病例編號、材料、比色與交件日，把口掃或模型轉成可製作的資料"
        },
        {
          "title": "製作與自檢",
          "detail": "依製程單作業，逐件核邊緣、厚度與咬合接觸，邊做邊記參數"
        },
        {
          "title": "檢驗與交件",
          "detail": "依檢驗項目判定合格、重製或報廢，隨件附版本與檢驗紀錄再出所"
        }
      ],
      "centerZoneTitle": "同一副裝置：委製單、模型與檢驗紀錄",
      "upperBridge": {
        "title": "委製下行",
        "line1": "設計與材料要求",
        "line2": "交件日與驗收標準"
      },
      "lowerBridge": {
        "title": "實物上行",
        "line1": "成品與檢驗狀態",
        "line2": "重製原因與版本變更"
      },
      "rightZoneTitle": "臨床這一端",
      "rightSteps": [
        {
          "title": "評估與定計畫",
          "detail": "看影像與口內情況，決定是否矯正、用哪一類裝置、分幾階段"
        },
        {
          "title": "開單與說明",
          "detail": "把計畫寫成委製單，註明關鍵尺寸與限制，向患者說明預期與回診安排"
        },
        {
          "title": "戴入與回診",
          "detail": "核對實物與計畫是否一致，記錄就位情形，決定續用、調整或重製"
        }
      ]
    },
    "matrix": {
      "title": "同一條牙科鏈，一邊交實物，一邊交判斷",
      "summary": "八列對照：責任落點、依據、交付、出錯代價、場所、入行、越界與摩擦。後三列收合，點開才顯示。",
      "roleAColumn": "牙技製作",
      "roleBColumn": "矯正臨床",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountable",
          "dimension": "責任落在哪裡",
          "roleA": "這一件是否依委製單的版本與材料做出來，檢驗狀態是否屬實。",
          "roleB": "這個病例該不該做、做成什麼形態、戴入後算不算達到目標。",
          "defaultVisible": true
        },
        {
          "id": "basis",
          "dimension": "判斷依據",
          "roleA": "委製單、模型或口掃資料、製程單與檢驗項目。",
          "roleB": "影像、口內檢查、既往紀錄與患者主訴。",
          "defaultVisible": true
        },
        {
          "id": "handover",
          "dimension": "交出什麼",
          "roleA": "帶版本與檢驗紀錄的成品交由牙醫師臨床驗收，再決定是否接受或退回重製。",
          "roleB": "一份可執行的計畫與委製單，以及戴入後的回診判斷。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出錯先傷到誰",
          "roleA": "尺寸或材料錯，患者要多跑一趟，重製吃掉工時與材料。",
          "roleB": "計畫或驗收判斷錯，患者承受不必要的療程或延誤。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "場所與節拍",
          "roleA": "技術所固定工位，依件數排節奏，交件日逼近時連續趕件。",
          "roleB": "診間依預約排程，回診密度決定一天被切成幾段。",
          "defaultVisible": true
        },
        {
          "id": "entry-route",
          "dimension": "入行門檻",
          "roleA": "看會不會讀單、能不能獨立完成一件並自檢出問題。 衛福部另有牙體技術師兩年培訓指引，教學醫院可依指引安排新進人員訓練。",
          "roleB": "牙醫師資格與執業登記依牙醫師規定；以齒顎矯正科專科醫師身分受聘，另核專科訓練與甄審。 齒顎矯正住院醫師走專科訓練。衛福部的機構認定標準同時列出診療、牙體技術設備與指導醫師，求職時可用來辨認哪一份職缺提供哪一類訓練。",
          "defaultVisible": false
        },
        {
          "id": "line-cross",
          "dimension": "最容易越界的一步",
          "roleA": "自行改設計參數讓件好做，卻不回單確認。",
          "roleB": "口頭要技術所「看著改」，不給書面變更。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "協作最常吵的點",
          "roleA": "臨床退回件不寫原因，只能靠猜重製。",
          "roleB": "技術所交件晚於約診，患者已在候診區。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十副維持器：十二副已交付、三副重製、五副待驗",
      "summary": "紙面情境：一批二十副維持器，委製單要求膜片 0.9 毫米。牙技所紀錄顯示十二副已交付臨床，三副因邊緣不密合重製，五副待驗。臨床端反映其中一副戴入後患者覺得壓迫。",
      "triggerLabel": "這算製作問題，還是計畫問題：",
      "triggerBody": "牙技端量測的厚度和委製單所寫數值相符，單上未載公差。診間有不適回報，原因交原開單醫師複核。已超過原交件日兩天。",
      "triggerCaveat": "件數、膜片厚度與回報內容皆為紙面設定，只用來練習紀錄判讀與責任交接，不對應任何真實病例、患者或牙體技術所，也不含任何處置建議。",
      "rows": [
        {
          "stage": "先把紀錄擺齊",
          "roleLabel": "牙技製作（模擬）",
          "tone": "roleA",
          "verifiedFacts": "二十副中十二副已交付、三副重製、五副待驗；重製原因為邊緣不密合；檢驗紀錄依件編號，膜片批號可追。",
          "openGaps": "委製單未寫厚度容許偏差；重製次數沒有逐件累計。",
          "actionAndApproval": "把二十副的檢驗紀錄與批號整理成一頁對照，標出重製與待驗件，交品管負責人複核後才出所。"
        },
        {
          "stage": "再分清層次",
          "roleLabel": "矯正臨床（模擬）",
          "tone": "roleB",
          "verifiedFacts": "反映壓迫的那一副，其膜片厚度與委製單一致；患者主觀感受尚未與厚度紀錄建立對應。",
          "openGaps": "是設計需要調整，還是這一副就位不良，現有紀錄不足以判斷。",
          "actionAndApproval": "由看診醫師複核該副就位情形並寫明結論；若要改設計，重新開單註明變更點，不由牙技端口頭修改。"
        },
        {
          "stage": "誰來收尾",
          "roleLabel": "兩方會簽（模擬）",
          "tone": "roleA",
          "verifiedFacts": "已交付 12 副、重製 3 副、待驗 5 副，合計 20 副，與投料批次數量一致。",
          "openGaps": "重製工時歸屬未寫進委製契約；變更單範本尚未建立。",
          "actionAndApproval": "重製件依新單製作並單獨編號；變更一律走書面單；兩方各留一份簽署頁，這批才算結清。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這批處理完",
      "recoveryAcceptanceCriteria": "核對件數、每件檢驗狀態與重製原因及次數。若要變更設計，由原開單牙醫師書面確認，技術端簽收留存；未變更就依原有效委製單。",
      "defenseLayerNote": "分界不在手藝高低，而在承諾對象不同：技術師承諾這一件依單做到了，醫師承諾這個計畫對這個病例成立。"
    },
    "payAndCerts": {
      "title": "薪資：本頁沒有兩職的職類數值，美國那組則是兩個精確職業",
      "summary": "先把沒有的說清楚：臺灣這一頁未取得牙體技術師與齒顎矯正科牙醫師的職類薪資。美國那一組可以相減，但要看清楚它涵蓋誰。",
      "salaryHeading": "先確認這組數字屬於誰",
      "salaryBody": "臺灣這一側，本頁沒有取得兩個職務對應職類的薪資數值，因此不給區間、也不做換算。要核實際行情，作法是拿職缺上的職稱到勞動部職類別薪資調查查詢，先確認歸在哪一個職類，再分辨表 3（工業及服務業全體）與行業別表的差別：表 3 是各業合計，行業別表才是同一行業內的比較，兩者不能互換引用。涵蓋對象依官方表別說明為準：政府機關、小學以上各級公私立學校及自營作業者不在調查範圍內，因此職缺若屬自營或合夥型態，該表本來就不涵蓋，只能另看職缺條件或同業實際行情。查到數字後還要對齊統計期、幣別、統計量（月經常性薪資或年薪）與職類範圍，四項有一項不同就不要拿來相減。\n\n美國這一側兩個都是精確職業，可以相減。牙體技術（SOC 51-9081）2025 年 5 月中位 49,610 美元，第 10 分位 36,660、第 90 分位 76,940 美元；合併組 51-9080 另有兩個業別中位數：牙醫診所 51,380 美元、醫療設備與用品製造 47,280 美元。只有前一筆全國數字是牙體技術員單列，業別數是合併組的背景。齒顎矯正科牙醫師（SOC 29-1023）中位 289,140 美元，第 10 分位 99,850、第 25 分位 146,580、第 75 分位 342,300、第 90 分位 416,000 美元。兩者相差 239,530 美元。\n\n這個差要配著兩件事讀。第一，OEWS 只統計受僱人員，自己開業的收入不進這張表，因此 289,140 美元是美國受僱齒顎矯正科牙醫師的中位數。若職位採診所合夥或自營，應另看書面分潤和成本。第二，入行成本差很多：技術端可以從在職訓練起步，矯正端要先完成牙醫養成、專科訓練與考試，前幾年是在付學費與延後收入。要比較兩條路，看第五年的位置比看第一份薪水有用。 就業方向也不一樣。技術端 2025 年約 34,400 人，2025 至 2035 年預估減少 5.9%、約 2,000 人，年均仍預估約 3,600 個職缺；矯正端受僱人數約 6,210 人，年均空缺約 200 個。一邊是靠替補維持的收縮職務，一邊是小規模、高門檻的專科職務。",
      "certs": [
        {
          "name": "牙體技術師法與業務範圍",
          "officialScope": "《牙體技術師法》第 1、9 條分別規定牙體技術師證書與執業登記、執業執照。第 12 條規定依牙醫師或鑲牙生開具的書面文件辦理口腔外製作、修理或加工。",
          "workplaceBoundary": "具備技術師資格，不等於可以自行決定設計；設計與否屬牙醫師的診療判斷，技術端依單製作。",
          "verificationTips": "問清牙體技術所的負責人與品管是誰、委製單是否一律書面、變更怎麼留痕。",
          "officialLinks": [
            {
              "label": "牙體技術師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
              "note": "查牙體技術師證書、執業登記、執業執照及法定書面委託。"
            }
          ]
        },
        {
          "name": "牙醫師資格與專科訓練",
          "officialScope": "齒顎矯正科牙醫師須先取得牙醫師資格並辦理執業登記，再完成專科訓練與甄審，取得該科專科醫師資格。",
          "workplaceBoundary": "有牙醫師資格不等於具備矯正專科資格；專科資格也不代表可以在任何機構執業，執業登記的機構與範圍仍要核。",
          "verificationTips": "問清專科訓練在哪裡完成、專科證書字號、以及執業登記的機構。",
          "officialLinks": [
            {
              "label": "醫師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020001",
              "note": "查醫師及牙醫師執業的法律基礎。"
            },
            {
              "label": "牙醫專科醫師分科及甄審辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020200",
              "note": "查齒顎矯正科與贋復補綴科的專科訓練和甄審制度。"
            },
            {
              "label": "考選部｜牙醫師考試資訊",
              "href": "https://wwwc.moex.gov.tw/",
              "note": "牙醫師考試類科與應考資格的官方入口。"
            }
          ]
        },
        {
          "name": "兩端都不是「受訓完就能做」",
          "officialScope": "技術端的核心是法定資格加實作能力；臨床端的核心是醫師資格、執業登記與專科訓練。兩端都沒有「上完課即可執業」的替代路徑。",
          "workplaceBoundary": "民間課程與結業證明多屬能力證明，不能替代法定資格；也不能用來對外承攬需要資格的業務。",
          "verificationTips": "看到「認證」「結業」字樣時，問它由誰核發、能證明什麼、能不能替代法定資格。"
        }
      ],
      "interviewChecklistTitle": "到職前把四件事問明白",
      "interviewChecklistQuestions": [
        {
          "label": "計酬方式",
          "question": "按月計還是按件計？重製件算不算工時？"
        },
        {
          "label": "交件壓力",
          "question": "旺季一天要出幾件？急件占比多少？"
        },
        {
          "label": "品質口徑",
          "question": "檢驗由誰做？判退的標準寫在哪一份文件裡？"
        },
        {
          "label": "養成路徑",
          "question": "從單一製程到獨立完成一件，通常要多久？由誰帶？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的手藝，與受得了的節拍",
      "summary": "技能欄問你願不願意為一件實物負責到底；條件欄問你能不能在被追件時保持穩定。兩欄不合併計分。",
      "skillsHeading": "我想練成的三樣本事",
      "skillsOptions": [
        {
          "id": "read-order",
          "track": "roleA",
          "label": "把委製單讀透",
          "summary": "願意逐項確認病例編號、材料、比色與交件日，不確定就回單問，不靠猜。",
          "interviewQuestions": [
            "委製單由誰簽具？改設計要不要重新開單？"
          ]
        },
        {
          "id": "digital",
          "track": "roleA",
          "label": "把數位設計做穩",
          "summary": "願意在軟體裡把參數調到可製作的狀態，並保留每一次修改的版本。",
          "interviewQuestions": [
            "設計檔案怎麼命名？舊版本保留多久？"
          ]
        },
        {
          "id": "self-check",
          "track": "roleA",
          "label": "自己先檢出問題",
          "summary": "願意在交件前依檢驗項目逐條自查，而不是等臨床退回。",
          "interviewQuestions": [
            "檢驗項目有幾條？由誰複核？"
          ]
        },
        {
          "id": "explain",
          "track": "roleB",
          "label": "把計畫說清楚",
          "summary": "願意向患者說明為什麼這樣設計、要回診幾次、可能遇到什麼狀況。",
          "interviewQuestions": [
            "初診說明通常留多少時間？"
          ]
        }
      ],
      "conditionsHeading": "我受得了的節拍",
      "conditionsOptions": [
        {
          "id": "due-date",
          "track": "roleA",
          "label": "被交件日追著跑",
          "summary": "能接受某些週必須連續趕件，交不出來就要說明。",
          "interviewQuestions": [
            "交件日怎麼定？趕不及時由誰協調？"
          ]
        },
        {
          "id": "repeat",
          "track": "roleA",
          "label": "長時間重複同一製程",
          "summary": "能接受一天裡大量時間在做同一類動作，精度仍要維持。",
          "interviewQuestions": [
            "製程是固定分工還是輪調？"
          ]
        },
        {
          "id": "slots",
          "track": "roleB",
          "label": "被預約切碎的一天",
          "summary": "能接受一天切成很多段，每段只夠處理一位患者的問題。",
          "interviewQuestions": [
            "每日看診量多少？回診占幾成？"
          ]
        },
        {
          "id": "long-course",
          "track": "roleB",
          "label": "療程以年計",
          "summary": "能接受同一批患者追一兩年，成果要很久才看得到。",
          "interviewQuestions": [
            "中途換醫師或轉診怎麼交接？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "請對方講一次最近的退回件：誰發現、原因怎麼寫、最後由誰簽具重製？"
      ],
      "crossTrackNote": "兩欄可以交叉勾，但不要合著算。拿一件真實成品走一遍：你更願意把它做出來，還是更願意判斷它該不該這樣做。",
      "offlinePrintHint": "列印後寫下你能接受的每週急件數與每日重複製程時數，面談時對照對方的排程表。"
    },
    "desktopExercise": {
      "sectionTitle": "5分鐘紙面核對：二十副維持器怎麼結清",
      "summary": "只看紙面紀錄，不接觸患者也不操作設備。先核件數，再標狀態，最後寫清誰能改設計。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "《牙體技術師法》第 12 條｜書面委託",
          "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=L0020150&flno=12",
          "note": "查口外矯正裝置工作與書面委託的適用範圍。練習的版本與待驗件仍來自題面。"
        },
        {
          "label": "衛福部牙醫診所牙體技術人員釋示",
          "href": "https://www.health.taichung.gov.tw/30760/91304/2482435",
          "note": "臺中市衛生局代發的主管機關解釋，區分診所內牙體技術工作與診療空間。"
        }
      ],
      "factSummaryHeading": "題面材料（紙面設定）：",
      "taskA": {
        "title": "牙技軌 · 清狀態",
        "instruction": "寫三行：① 十二加三加五是否等於投料數；② 待驗件與重製件分別怎麼標；③ 你要補哪兩項紀錄。"
      },
      "taskB": {
        "title": "臨床軌 · 定變更",
        "instruction": "先核對批次總數，標清待驗及另編號的重製件。另寫三行：① 現有紀錄能不能判斷壓迫原因；② 若要改設計，走哪一份單；③ 結論出來前這一件算什麼狀態。"
      },
      "rubricTitle": "自查：一個等式加兩條界線",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "rubricPassRule": "兩條共用項與本軌那一條都成立才算完成；把待驗件算進已交付，本頁退回。",
      "rubricItems": [
        "共用一｜對得上：12 加 3 加 5 等於 20，與投料批次一致。",
        "共用二｜不混淆：待驗與重製分開標，重製另編號。",
        "牙技軌｜向開單醫師書面確認容許偏差，另留逐件檢驗紀錄。",
        "臨床軌｜變更重新開單並書面簽具，結論前不判合格。"
      ],
      "sampleAnswerALabel": "牙技軌樣答：",
      "sampleAnswerA": "紙面設定下：12 加 3 加 5 等於 20，與投料數一致。待驗 5 副標「待驗」不併入合格，重製 3 副重新編號並註明原因。紀錄容許偏差未載，請開單醫師書面確認；另留逐件檢驗紀錄。",
      "sampleAnswerBLabel": "臨床軌樣答：",
      "sampleAnswerB": "紙面設定下：先對帳，12 加 3 加 5 是 20，五副待驗不可併入合格，三副重製要另給編號。再看這一件：現有紀錄不足以判斷壓迫原因，因為厚度與單一致、已回報戴入後壓迫，客觀就位檢查結果未記載。要改設計就由原開單醫師重開單、寫明變更點並書面簽具。結論出來前，這一件按「待臨床複核」處理，不判合格也不報廢。",
      "showPublicLinkNotes": true,
      "factSummary": "批次。 維持器 20 副，委製單要求膜片 0.9 毫米，未寫容許偏差。\n\n紀錄。 已交付 12 副；重製 3 副（邊緣不密合）；待驗 5 副。\n\n回報。 臨床端反映 1 副戴入後患者覺得壓迫，該副厚度與委製單一致。\n\n規則。 待驗不計入合格；重製須重新編號；變更設計須重新開單，不得口頭修改。\n\n本題任何設計變更均由原開單醫師核准，另開單並書面簽具。"
    },
    "tools": {
      "title": "先確認你想做件，還是想定計畫",
      "summary": "一個簽名保的是這件的尺寸與狀態，一個簽名保的是這個計畫對不對。四個入口依手上的材料挑一個。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "製作與診斷誰負責",
          "description": "把委製單、驗收標準與責任主體並排看。",
          "purposeHint": "兩份徵才都寫「熟悉牙科贋復」，看不出差別時用。",
          "ctaLabel": "兩職對照看",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "面談提問頁",
          "description": "把計酬方式、檢驗口徑與變更流程寫成問題。",
          "purposeHint": "準備進牙體技術所或診所，怕問不清責任時用。",
          "ctaLabel": "填寫提問頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "動手與判斷偏好自評",
          "description": "看你更願意把件做出來，還是更願意判斷該不該做。",
          "purposeHint": "兩邊都試過、想定一個方向時做這項。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "節拍與重複度適應測驗",
          "description": "梳理你對趕件、重複製程與長療程的接受度。",
          "purposeHint": "想進牙體技術所，但不確定受不受得了節拍時用。",
          "ctaLabel": "看節拍適配",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "牙體技術師",
          "href": "/zh-TW/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "齒顎矯正科牙醫師",
          "href": "/zh-TW/career/jobs/orthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "change",
        "question": "牙技端覺得設計不合理，可以自己改嗎？",
        "answer": "不行。改設計屬診療判斷，須由開單的牙醫師重新開具委製單並註明變更點。牙技端可以提出疑問、寫進溝通紀錄，但不能用「這樣比較好做」當理由自行修改，否則日後無法追溯是哪一版。"
      },
      {
        "id": "tw-pay",
        "question": "牙技與齒顎矯正職缺的報酬怎麼核對？",
        "answer": "先列本薪、件數或績效給付、受僱時數、訓練和工具成本。牙技可核交件品管、重製紀錄與數位檔案覆核是否算技能分級；醫療端則看正式聘任、看診與紀錄責任如何計入職等和績效。只做收件或轉檔而無法接受品管回饋的工作，對進階證據有限。兩份聘書用同縣市及同工時折算固定年額，未承諾的件量和加班另列。"
      },
      {
        "id": "us-gap",
        "question": "美國那組差了二十三萬多美元，是同一回事嗎？",
        "answer": "兩個都是精確職業的中位數，差距在算術上成立，但要配著兩件事讀：OEWS 只統計受僱人員，自營開業不進表；矯正端的養成要牙醫系、專科訓練與考試，前幾年是在付學費與延後收入。要比兩條路，看第五年的位置比看第一份薪水實際。"
      },
      {
        "id": "letters",
        "question": "兩職字母一樣只是順序不同，說明什麼？",
        "answer": "說明興趣結構接近，但重心不同。技術師 RIC 把現實型放最前，實作占比大；醫師 IRC 把研究型放最前，判斷占比大。順序讀不出誰能下診斷，也不能當職級。"
      },
      {
        "id": "decline",
        "question": "牙體技術的職務是不是在減少？",
        "answer": "美國資料顯示 2025 至 2035 年約減少 5.9%、約兩千人，但每年仍有約三千六百個空缺來自替補。兩個數字方向不同是正常的：職務總量縮小，仍然會因為人員流動而持續招募。臺灣沒有同口徑預測，本頁不給趨勢判斷。"
      },
      {
        "id": "ai",
        "question": "數位化與 AI 會接手哪一段？",
        "answer": "規則化的部分已在接手：口掃資料整理、排版、產生初版設計、比對版本差異。不能接手的是判斷與責任：這批模型能不能用、這一件該不該放行、這個計畫對這個病例成不成立。軟體報表不會代替人在檢驗紀錄上簽名。"
      },
      {
        "id": "switch",
        "question": "兩條路之間有可能互相轉換嗎？",
        "answer": "實務上少見直接互轉，因為資格路徑不同：牙技端靠法定資格與實作累積，臨床端要牙醫師資格與專科訓練。共通的是對形態與誤差的敏感度，但這不構成縮短養成流程的理由。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查動態查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "查表 3 與行業別表；本頁未取得這兩個職務的職類數值。"
          },
          {
            "label": "勞動部 114 年職類別薪資調查結果",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "年度結果與表別說明；調查不含政府機關、學校及自營作業者。"
          },
          {
            "label": "主計總處薪情平臺",
            "href": "https://earnings.dgbas.gov.tw/query_payroll.aspx",
            "note": "交叉核對職類、行業、期間與幣別。"
          },
          {
            "label": "勞動部表 3 工業及服務業職類原表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "查職類詳細列。醫事類別在此較寬，不能當成兩個精確職稱的數值。"
          },
          {
            "label": "勞動部表 18 醫療保健及社會工作服務業原表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "可核醫療保健子業受僱者職類統計。獨立牙技所或自營診所須另核適用範圍。"
          }
        ]
      },
      {
        "id": "tw-law",
        "title": "資格與業務範圍依據",
        "links": [
          {
            "label": "牙體技術師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
            "note": "查牙體技術師證書、執業登記、執業執照及法定書面委託。"
          },
          {
            "label": "考選部｜牙醫師考試",
            "href": "https://wwwc.moex.gov.tw/",
            "note": "牙醫師考試類科與應考資格。"
          }
        ]
      },
      {
        "id": "task-interest",
        "title": "任務與興趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜51-9081.00 牙體技術",
            "href": "https://www.onetonline.org/link/details/51-9081.00",
            "note": "製作、檢驗與紀錄的任務來源。"
          },
          {
            "label": "O*NET OnLine｜29-1023.00 齒顎矯正",
            "href": "https://www.onetonline.org/link/details/29-1023.00",
            "note": "評估、計畫與回診追蹤的任務來源。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職 RIC 與 IRC 的來源；同字母異序只表示強度順序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美國薪資、行業列與推估",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，僅涵蓋受僱人員。"
          },
          {
            "label": "BLS｜行業與職業交叉估計",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "牙醫診所 51,380 與醫療設備製造 47,280 屬合併組 51-9080 的行業口徑。"
          },
          {
            "label": "BLS｜職業就業推估表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025 至 2035 年變化與年均空缺，與 OEWS 受僱就業數不是同一統計量。"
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
        "id": "tw-survey-scope",
        "title": "職類別薪資調查範圍",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/?cprint=pt",
            "note": "核全時受僱對象及小學以上各級公私立學校的排除範圍。"
          }
        ]
      },
      {
        "id": "taiwan-dental-training-comparison",
        "title": "臺灣兩條訓練路徑原件",
        "links": [
          {
            "label": "衛福部｜牙體技術師兩年培訓指引",
            "href": "https://www.mohw.gov.tw/dl-100136-e30983b2-bb9e-4e17-8615-9be91ef4b5e2.html",
            "note": "供教學醫院規劃新進牙體技術師訓練，列製作、加工、檢驗等課程。"
          },
          {
            "label": "衛福部｜齒顎矯正訓練機構認定基準",
            "href": "https://www.mohw.gov.tw/dl-78816-ff18c7b1-dfd5-471c-98f5-26828922dc6f.html",
            "note": "核設施設備與人員兩欄，含獨立的牙體技術設備及指導醫師要求。適用訓練機構。"
          },
          {
            "label": "臺大醫院｜齒顎矯正科訓練",
            "href": "https://www.ntuh.gov.tw/dent/Fpage.action?fid=3710",
            "note": "院方介紹技工實驗室實習與臨床病例訓練，實習內容和聘任職種分開。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "mental-health-counselors-vs-psychiatrists",
    "locale": "zh",
    "title": "心理咨询从业者 vs 精神科医师：同一个来访者的记录，谁能写、谁必须签",
    "shortTitle": "记录与转介 vs 医疗决定",
    "description": "同一位来访者，咨询端留下谈话与评估记录，医疗端决定诊断与处方。咨询记录与医疗病历分别保存，转介按授权和必要范围共享。本文比较记录权、保密边界、危机升级与转介条件，并附一份只用纸面转介单就能完成的核对练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "心理咨询从业者负责「这段谈话里发生了什么、来访者当下需要什么支持」：评估、谈话记录、保密与告知、风险信号识别与升级，都是他的交付物。精神科医师负责「这算不算疾病、要不要用药、要不要住院」：诊断、处方与收治属于医疗决定，只有具备医师资格并在执业范围内的人能做。咨询端记咨询过程和观察，医疗端记诊断与处置。两边各保存记录；跨机构转介只交授权范围内的必要信息。",
      "roleA": {
        "badgeTitle": "心理咨询从业者",
        "riasecLabel": "霍兰德 前三维 SIC · 档案码 SI",
        "aliases": "招聘里写心理咨询师、心理健康咨询、学校心理老师、员工援助顾问、社工岗心理支持。机构性质不同，能做的事差别很大。",
        "keywords": "初始评估、谈话记录、保密与告知、转介"
      },
      "roleB": {
        "badgeTitle": "精神科医师",
        "riasecLabel": "霍兰德 前三维 ISC · 档案码 IS",
        "aliases": "医院精神科、专科医院、社区精神卫生岗位。患者口语里的「看精神科」。与心理治疗师、咨询师是协作关系，不是同一岗位。",
        "keywords": "医学诊断、处方决策、收治评估、会诊"
      },
      "interviewBoundaryTitle": "面谈问清三件事：记录谁签、危机谁接、转介谁定",
      "interviewBoundaryQuestions": [
        "这里的咨询记录由谁审核签字？出现自伤或伤人风险时，第一通电话打给谁？",
        "机构有没有医疗资质？需要医学诊断或用药时，转介到哪家医院、走什么流程？",
        "保密例外的告知在什么时候做、由谁做、怎么留痕？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SI 与 IS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一位来访者走两条线：支持与医疗",
      "summary": "咨询线把谈话变成可追踪的记录与计划，医疗线把症状变成诊断与处置。两条线在「要不要转介」这个节点交接。 两边各留自己的记录，转介按授权提供必要字段，收件结果用书面回执追踪。",
      "ariaLabel": "心理咨询流程与精神科诊疗流程的分工及转介节点",
      "leftZoneTitle": "咨询这一侧",
      "leftSteps": [
        {
          "title": "初始评估与告知",
          "detail": "说明服务性质、保密范围与例外、收费与频次，取得知情同意并留档"
        },
        {
          "title": "会谈与记录",
          "detail": "按机构模板记录主题、观察与计划，区分来访者陈述与从业者判断"
        },
        {
          "title": "识别与升级",
          "detail": "出现风险信号或超出服务范围时，按流程报告、联系监护人并转介"
        }
      ],
      "centerZoneTitle": "书面转介与回执",
      "upperBridge": {
        "title": "书面结论回咨询端",
        "line1": "医疗端结论与随访要求",
        "line2": "可否继续心理咨询"
      },
      "lowerBridge": {
        "title": "转介资料交接诊端",
        "line1": "评估摘要与风险信号",
        "line2": "已做过的支持与未解决问题"
      },
      "rightZoneTitle": "医疗这一侧",
      "rightSteps": [
        {
          "title": "接诊与医学评估",
          "detail": "采集病史、做精神状态检查，必要时安排辅助检查，形成医疗记录"
        },
        {
          "title": "诊断与处置决定",
          "detail": "在执业范围内作出诊断，决定是否用药、是否收治，并向患者说明"
        },
        {
          "title": "随访与协作",
          "detail": "安排复诊、评估疗效与风险，向转介方回复可否继续心理治疗"
        }
      ]
    },
    "matrix": {
      "title": "都在帮同一个人，但写进病历的东西不一样",
      "summary": "八行对照：权限、记录、交付、风险、节奏、入行、越界与协作。后三行折起来，点开才显示。",
      "roleAColumn": "咨询与支持",
      "roleBColumn": "精神科医疗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "authority",
          "dimension": "能做什么决定",
          "roleA": "服务方式、会谈频次、是否继续，以及何时转介。",
          "roleB": "诊断、处方、收治与出院，属医疗决定。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "写进病历的内容",
          "roleA": "来访者陈述、观察、风险评估与咨询计划。",
          "roleB": "病史、精神状态检查、诊断依据与处置方案。",
          "defaultVisible": true
        },
        {
          "id": "deliver",
          "dimension": "交付物",
          "roleA": "可追踪的会谈记录与转介摘要。",
          "roleB": "诊断结论、处方与随访安排。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "风险怎么处理",
          "roleA": "识别信号、按流程报告、联系监护人、转介急诊。",
          "roleB": "评估风险等级，决定收治与否并承担医疗责任。",
          "defaultVisible": true
        },
        {
          "id": "tempo",
          "dimension": "时间结构",
          "roleA": "按具体机构核预约时长、记录占用工时和后续服务安排。",
          "roleB": "门诊按号源，病房按班次，急诊随时打断计划。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行看什么",
          "roleA": "看受训背景、督导时数与实际接案能力，机构另设门槛。",
          "roleB": "看医师资格、执业注册与精神科专科训练，缺一项不能独立接诊。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "对来访者说「你这是抑郁症」，用诊断语言替代转介。",
          "roleB": "只看十分钟就下结论，不读咨询端交来的过程记录。",
          "defaultVisible": false
        },
        {
          "id": "coordination",
          "dimension": "协作最容易卡的地方",
          "roleA": "转介后拿不到回访结论，不知道该不该继续会谈。",
          "roleB": "转介单只写「建议就诊」，没有风险信号与既往支持。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一次转介：记录写了三页，关键信息缺两行",
      "summary": "纸面情境：一位来访者连续三周睡眠减少、工作出错，咨询端在第四次会谈后决定转介。转介单写了主诉、四次会谈主题与当前支持，但没写风险筛查结果，也没写既往治疗情况。",
      "triggerLabel": "这份转介单能不能发：",
      "triggerBody": "咨询端认为已按模板填完；医疗端回话说缺风险信息，无法判断接诊优先级。两边对「该写什么」的理解不同，来访者的预约时间已经排在两周后。",
      "triggerCaveat": "情境、次数与症状描述均为纸面设定，只用来说明记录字段与交接责任，不对应任何真实来访者，也不提供任何诊断、用药或处置建议。",
      "rows": [
        {
          "stage": "咨询端先自查",
          "roleLabel": "咨询与支持（模拟）",
          "tone": "roleA",
          "verifiedFacts": "转介单含来访者主诉、四次会谈主题、当前支持与已告知的保密例外；风险筛查一栏空白。",
          "openGaps": "空白是「未评估」还是「评估后无风险」，模板没有区分，接收方无法判断。",
          "actionAndApproval": "补填风险筛查结论与评估日期；空白栏一律写明「未评估」而不是留空，由督导复核后发出。"
        },
        {
          "stage": "医疗端接单",
          "roleLabel": "精神科医疗（模拟）",
          "tone": "roleB",
          "verifiedFacts": "收到的材料能看出症状持续与功能受影响，但缺风险信息与既往治疗记录。",
          "openGaps": "是否属于需要优先安排的情况，取决于风险信息，而这一项缺失。",
          "actionAndApproval": "由接诊医师决定是否提前安排；缺口以书面形式退回咨询端补充，不用电话口头补。"
        },
        {
          "stage": "两边对齐字段",
          "roleLabel": "双方会签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "四次会谈、一次转介、两条缺失字段；转介单发出一次、退回意见回一次，共两次书面往来。",
          "openGaps": "两家机构没有共用的转介字段清单，每次都要重新对齐。",
          "actionAndApproval": "两方约定最小字段集：主诉、风险、既往治疗、当前支持、已做过的干预；在这个模拟案例中，已登记转介，补核的是记录字段。有权团队作出决定后，收件端书面答复转介咨询人员，后者将答复归档。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次转介完成",
      "recoveryAcceptanceCriteria": "最小字段齐、风险栏有明确结论或标注未评估、退回意见有书面记录、回访结论回到咨询端。四项齐了才算闭环。",
      "defenseLayerNote": "分界不在谁更关心来访者，而在谁能承担哪种后果：咨询端承担记录与升级的责任，医疗端承担诊断与处置的责任。"
    },
    "payAndCerts": {
      "title": "薪酬：中国侧只有一套数，美国侧一边是合并组、一边是精确职业",
      "summary": "两个职业在中国落在同一个行业门类，用的是同一对数字；美国侧咨询端的数字来自合并组，不能与医师中位直接当职业差读。",
      "salaryHeading": "先看这组数字覆盖谁",
      "salaryBody": "中国大陆这一侧，两个职业都没有职业级工资，只有「卫生和社会工作」门类：2025 年城镇非私营单位 146,266 元、私营 75,631 元。两个职业引用的是同一张表，因此没有两套数——相减得零说明口径相同，不是两个岗位收入一样。真要判断某家机构的待遇，看它登记在哪个行业、编制内外差异，以及绩效怎么算。\n\n美国这一侧要分开读。咨询端的 59,350 美元不是单一职业数字，而是「物质使用、行为障碍及心理健康咨询师」合并组（SOC 21-1018）的中位，五档分位为 38,940、47,100、59,350、76,530、97,590 美元；就业 533,400 人、预计 18.4% 增长、年均约 50,500 个空缺，也都是这个合并组的口径。精神科医师（SOC 29-1223）是精确职业：中位 281,870 美元，分位 84,060、154,150、281,870、362,740、446,520 美元；就业 27,980 人（OEWS 调查口径，预测基期约 30,000 人）、7.2% 增长、年均约 900 个空缺。\n\n两个中位数覆盖不同总体。一个是精神科医师，另一个包含物质使用、行为障碍与心理健康咨询，不能据此判断两个细分岗位的实际收入次序。OEWS 也不含自营所得，并未提供足以推断私人执业收入的资料。比较岗位时另核有薪工时、底薪、奖金、督导成本与聘任责任。",
      "certs": [
        {
          "name": "心理咨询任职与医疗机构心理治疗分开核实",
          "officialScope": "《精神卫生法》区分心理咨询与心理治疗，心理治疗应当在医疗机构内开展。2026 年卫生专业技术资格考试专业目录列有心理治疗。应聘心理咨询岗位要按实际服务范围核条件；考试专业列项不能授权精神障碍诊断。",
          "workplaceBoundary": "学校、企业或社会机构的咨询岗位按实际工作与用人单位条件核查。《精神卫生法》第二十三条规定，心理咨询人员不得从事心理治疗或精神障碍的诊断、治疗。发现接受咨询的人可能患有精神障碍时，应建议其到符合法律规定的医疗机构就诊。",
          "verificationTips": "问清岗位属于医疗机构还是社会机构、入职要求的学历与督导小时、有没有督导、危机时转介到哪家医院。",
          "officialLinks": [
            {
              "label": "《精神卫生法》第 23、29、51 条",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
              "note": "分别核咨询人员业务及就诊建议义务、诊断责任和医疗机构内心理治疗的边界。"
            },
            {
              "label": "全国卫生专业技术资格考试（2026 年）及专业目录",
              "href": "https://www.huaihua.gov.cn/wsjkw/c100587/202512/73a23312619d4460a3685c7cd0e0645c.shtml",
              "note": "附件专业目录查心理治疗列项，考试条件及聘用范围分开核对。"
            }
          ]
        },
        {
          "name": "医疗端：医师资格、执业注册与专科训练",
          "officialScope": "精神科医师须取得医师资格并完成执业注册；依《精神卫生法》，精神障碍的诊断应当由具备相应资格的精神科执业医师作出。规范化培训与专科资质另有要求。",
          "workplaceBoundary": "有医师资格不等于能看精神科：执业范围与专科训练是两道门槛；心理咨询人员不能以医师名义开处方或下诊断。",
          "verificationTips": "问清执业注册的机构与范围、是否完成精神科规范化培训、急诊与会诊由谁承担。",
          "officialLinks": [
            {
              "label": "《精神卫生法》第 29、51 条",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
              "note": "分别核诊断责任、心理治疗活动的机构边界及心理治疗人员的职责。"
            },
            {
              "label": "《医师法》医师资格与执业注册原文",
              "href": "https://www.beijing.gov.cn/zhengce/zhengcefagui/202204/t20220412_2674457.html",
              "note": "医师资格、执业注册与执业范围为不同检查项。"
            }
          ]
        },
        {
          "name": "两职共用的底线：保密与例外",
          "officialScope": "心理服务中的保密义务与例外情形，依执业规范与机构制度执行；涉及自伤、伤人或法定报告事项时，按流程告知与升级。",
          "workplaceBoundary": "保密例外不是自由裁量：什么情况说、向谁说、说到什么程度，机构应有书面流程，个人不能临时决定。",
          "verificationTips": "问清保密例外的告知在初诊时怎么说明、有没有书面模板、记录保存在哪里。"
        }
      ],
      "interviewChecklistTitle": "面试时问这四句",
      "interviewChecklistQuestions": [
        {
          "label": "服务性质",
          "question": "这个岗位是医疗机构内还是社会机构？能不能对外说「治疗」？"
        },
        {
          "label": "督导安排",
          "question": "有没有固定督导？督导时数算不算工时？"
        },
        {
          "label": "危机流程",
          "question": "出现自伤风险时，第一步做什么、报告给谁、有没有值班电话？"
        },
        {
          "label": "记录责任",
          "question": "记录由谁审核？出现纠纷时，记录归机构还是个人？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：能练的本事，与要先想清楚的条件",
      "summary": "技能栏看你愿不愿意承担记录与升级的责任；条件栏看你能不能承受情绪负荷与不确定的进展。两栏不合并计分。",
      "skillsHeading": "值得先练的四项",
      "skillsOptions": [
        {
          "id": "listening",
          "track": "roleA",
          "label": "稳定地听与回应",
          "summary": "愿意在不打断的情况下听完，并把听到的内容准确复述给对方确认。",
          "interviewQuestions": [
            "机构对首次会谈的结构有要求吗？"
          ]
        },
        {
          "id": "documenting",
          "track": "roleA",
          "label": "把记录写到可交接",
          "summary": "愿意区分事实与判断，让下一位接手的人看得懂发生了什么。",
          "interviewQuestions": [
            "记录模板有几栏？审核由谁做？"
          ]
        },
        {
          "id": "escalation",
          "track": "roleA",
          "label": "按流程升级",
          "summary": "愿意在风险出现时立刻报告，而不是自己先试着处理。",
          "interviewQuestions": [
            "升级流程写在哪份文件里？"
          ]
        },
        {
          "id": "medical-reasoning",
          "track": "roleB",
          "label": "把判断依据写清楚",
          "summary": "愿意在病历里写明支持诊断的证据与排除项，而不是只写结论。",
          "interviewQuestions": [
            "科内对病历完整度有抽查吗？"
          ]
        }
      ],
      "conditionsHeading": "这类工作要你先想清楚的条件",
      "conditionsOptions": [
        {
          "id": "emotional-load",
          "track": "roleA",
          "label": "长期承接他人情绪",
          "summary": "若岗位长期安排高压力会谈，先问有没有个案督导、同伴支持及会谈间的记录时间。",
          "interviewQuestions": [
            "有没有个案讨论或同伴支持机制？"
          ]
        },
        {
          "id": "slow-progress",
          "track": "roleA",
          "label": "进展慢且不确定",
          "summary": "做了几个月未必看得到变化，评价体系也不以「治好」计。",
          "interviewQuestions": [
            "绩效怎么算？按小时还是按个案？"
          ]
        },
        {
          "id": "shift-b",
          "track": "roleB",
          "label": "值班与急诊打断",
          "summary": "病房与急诊需要轮班，计划常被突发情况打断。",
          "interviewQuestions": [
            "值班频次多少？夜班后怎么补休？"
          ]
        },
        {
          "id": "responsibility",
          "track": "roleB",
          "label": "决定要担责",
          "summary": "收治与否、用药与否的决定由你签，后果也由你承担。",
          "interviewQuestions": [
            "疑难病例有没有上级医师复核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请对方讲一次危机个案：谁先发现、按什么流程处理、事后有没有复盘？"
      ],
      "crossTrackNote": "两栏可以交叉勾，但别加总算。用一次真实转介走一遍：你更愿意写过程记录，还是更愿意签那份结论。",
      "offlinePrintHint": "打印后写下你能承受的每周个案量与情绪负荷上限，面谈时对照对方的排班与督导安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面核对：一份转介单缺了什么",
      "summary": "只读纸面材料，不接触任何来访者。先核字段，再判能不能发，最后写回访条件。",
      "publicLinksHeading": "可以对照的公开材料：",
      "publicLinks": [
        {
          "label": "O*NET 21-1014.00 心理健康咨询任务",
          "href": "https://www.onetonline.org/link/details/21-1014.00",
          "note": "评估、记录、转介与随访的任务来源。"
        },
        {
          "label": "O*NET 29-1223.00 精神科医师任务",
          "href": "https://www.onetonline.org/link/details/29-1223.00",
          "note": "诊断、处置与随访的任务来源。"
        },
        {
          "label": "BLS｜OEWS 数据表入口",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "本页引用的美国工资与就业数字来源。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "咨询轨 · 补字段",
        "instruction": "写三行：① 这份单子缺哪两栏；② 空白栏该怎么写；③ 发出前要谁复核。说明由谁在何时书面答复最终决定。"
      },
      "taskB": {
        "title": "医疗轨 · 核接收材料",
        "instruction": "写档案足以支持什么，哪些缺项要书面退回，以及由谁判断下一步。说明由谁在何时书面答复最终决定。"
      },
      "rubricTitle": "自查：两栏加两条规则",
      "rubricHeading": "两条共用加各轨一条",
      "rubricPassRule": "两条共用项与本轨那一条都成立才算完成；把空白栏当「无风险」，本页退回。",
      "rubricItems": [
        "共用一｜认得出：缺的是风险筛查与既往治疗两栏。",
        "共用二｜空白写「未评估」，待有权团队决定后归档收件端的书面答复。",
        "咨询轨｜补齐字段并由督导复核后发出。",
        "收件轨｜书面退回缺件；材料不足时保持待核，交有权团队。"
      ],
      "sampleAnswerALabel": "咨询轨样答：",
      "sampleAnswerA": "纸面设定下：缺风险筛查与既往治疗两栏。空白栏写「未评估」并注明日期，不能当作无风险。补完由督导复核再发出。 有权团队作出决定后，收件端书面答复转介咨询人员，后者将答复归档。",
      "sampleAnswerBLabel": "医疗轨样答：",
      "sampleAnswerB": "风险筛查与既往治疗均未评估，不能把空栏写成无风险。先书面回给原转介咨询人员；档案不足以判断优先级或要不要继续，按本题机构流程留待有权团队复核。 有权团队作出决定后，收件端书面答复转介咨询人员，后者将答复归档。",
      "showPublicLinkNotes": true,
      "factSummary": "来访者。 连续三周睡眠减少、工作出错，已做四次会谈，当前无用药记录。\n\n转介单。 含主诉、四次会谈主题、当前支持、保密例外告知；风险筛查一栏空白。\n\n规则。 空白须写「未评估」；退回意见走书面；回访结论须回到转介方。\n\n模拟转介表的「既往治疗」同样空白。咨询督导审核转件，收件方书面反馈遗漏；现有记录不足以给优先级或判断服务下一步，由有权团队依机构程序处理。 有权团队作出决定后，收件端书面答复转介咨询人员，后者将答复归档。"
    },
    "tools": {
      "title": "先分清你能写哪一段记录",
      "summary": "一个签名落在过程记录上，一个签名落在诊断与处置上。四个入口按你现在的阶段挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "记录权与决定权",
          "description": "把两边的记录内容、决定范围与风险处理并排看。",
          "purposeHint": "两份招聘都写「心理健康服务」，看不出边界时用。",
          "ctaLabel": "两职并排看",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "面谈前的边界清单",
          "description": "把督导、危机流程与记录责任写成必问项。",
          "purposeHint": "准备进学校、机构或医院心理岗，怕承担超出能力的责任时用。",
          "ctaLabel": "写成提问清单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "陪伴与判断的偏好",
          "description": "看你更愿意长期陪一段过程，还是更愿意快速给出判断。",
          "purposeHint": "两个方向都想过、还没决定先走哪条时用。",
          "ctaLabel": "做兴趣自评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "情绪负荷与值班适应",
          "description": "梳理你对高强度倾听、夜班与担责的接受度。",
          "purposeHint": "想进临床心理或精神科，但不清楚自己承压边界时用。",
          "ctaLabel": "核工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "心理咨询从业者",
          "href": "/zh/career/jobs/mental-health-counselors"
        },
        {
          "label": "精神科医师",
          "href": "/zh/career/jobs/psychiatrists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-diagnoses",
        "question": "咨询师能不能告诉来访者「你这是抑郁症」？",
        "answer": "不能。依《精神卫生法》，精神障碍的诊断应当由具备相应资格的精神科执业医师作出。咨询端可以描述观察到的表现、说明这些表现值得医学评估，并完成转介，但不能用诊断名词替代转介，也不能据此建议用药。"
      },
      {
        "id": "pay-same",
        "question": "两个职业在中国挣得一样多吗？",
        "answer": "现有数据回答不了。两个职业引用的是同一张行业表（卫生和社会工作，146,266 与 75,631 元），相减为零只说明口径相同，不是收入相同。要看具体差异，得看机构性质、编制内外与绩效结构，这些都不在行业均值里。"
      },
      {
        "id": "us-gap",
        "question": "美国这两行工资差能代表两岗吗？",
        "answer": "两行已发布的中位数有高低，不能据此算出两岗的精确差额。医师行是精神科医师 281,870 美元，咨询行是含精神健康及物质使用等方向的合并组 59,350 美元。OEWS 以受雇岗位为统计对象，私人执业的自雇收入不在其中。比较聘书时，要按同一地区、工时和固定给付折算，再单列值班、按次支付及督导支出。"
      },
      {
        "id": "confidentiality",
        "question": "保密是不是绝对的？",
        "answer": "不是。涉及自伤、伤人风险或法定报告事项时，保密有例外，但例外怎么执行要按机构书面流程：谁判断、向谁报告、说到什么程度。初诊时的告知和记录本身就是流程的一部分，不能等事情发生再临时决定。"
      },
      {
        "id": "entry-path",
        "question": "想做心理咨询，需要什么条件？",
        "answer": "应聘前按服务边界和机构要求核学历、训练及督导。《精神卫生法》第二十三条规定，心理咨询人员不得从事心理治疗或精神障碍的诊断、治疗。发现来访者可能患有精神障碍时，应建议到符合法律规定的医疗机构就诊。第五十一条规定心理治疗应在医疗机构内开展。2026 年卫生专业技术资格考试目录列有心理治疗，机构聘任与执业权限需要另外核实。"
      },
      {
        "id": "ai-role",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "结构化的部分可以辅助：整理会谈要点、检查记录字段是否齐全、提示模板缺项、生成随访提醒。不能做的是判断与担责：风险等级怎么判、要不要收治、诊断成不成立，必须由有资格的人面对本人作出。记录里的判断句不能由工具代写。"
      },
      {
        "id": "pay-offer",
        "question": "怎么比较心理咨询与精神科岗位的书面待遇？",
        "answer": "先分固定底薪、付费时数、按案给付、夜班津贴和督导成本。咨询端核个案记录、专业督导和在授权范围内独立负责的工作是否进入定级；医疗端核门诊或病房责任和职务聘任是否写入档级。只做排期和记录录入、无专业反馈或督导的岗位，不能当成完整实践经验。同一城市和聘任层级用保底小时数年化，取消咨询、值班、督导和继续教育的费用另列。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "同一门类的工资表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位年平均工资（卫生和社会工作）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "非私营 146,266 元、私营 75,631 元。两个职业引用同一张表，无职业分项。"
          },
          {
            "label": "国家统计局｜门类口径与统计范围说明",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "说明法人单位口径，两个职业在本表内不可区分。"
          }
        ]
      },
      {
        "id": "cn-credential",
        "title": "执业与资格依据",
        "links": [
          {
            "label": "国家卫生健康委员会｜卫生专业技术资格",
            "href": "https://www.nhc.gov.cn/",
            "note": "医疗机构内心理治疗岗位的资格管理入口。"
          },
          {
            "label": "国家卫生健康委员会｜医师执业注册",
            "href": "https://www.nhc.gov.cn/",
            "note": "医师资格、执业范围与专科培训的官方入口。"
          },
          {
            "label": "怀化市卫生健康委｜卫生专业技术资格考试通知",
            "href": "https://www.huaihua.gov.cn/wsjkw/c100587/202512/73a23312619d4460a3685c7cd0e0645c.shtml",
            "note": "心理治疗见考试专业代码 212、386；考试目录仅说明专业设置。"
          },
          {
            "label": "北京市卫健委｜精神卫生法",
            "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
            "note": "第 23、29、51 条区分咨询、精神障碍诊断和医疗机构心理治疗。"
          },
          {
            "label": "北京大学第六医院｜临床心理中心",
            "href": "https://www.pkuh6.cn/Html/Departments/Main/Index_402.html",
            "note": "可核该机构发布的科室分工、服务和督导安排。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任务与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜21-1014.00 心理健康咨询",
            "href": "https://www.onetonline.org/link/details/21-1014.00",
            "note": "评估、咨询、记录与转介的任务来源。"
          },
          {
            "label": "O*NET OnLine｜29-1223.00 精神科医师",
            "href": "https://www.onetonline.org/link/details/29-1223.00",
            "note": "诊断、处置与随访的任务来源。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两职 SI 与 IS 的出处；同字母异序只表示强度顺序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美国两组统计口径",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口（合并组与精确职业）",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "咨询侧为 21-1018 合并组，医师侧为 29-1223 精确职业。"
          },
          {
            "label": "BLS｜OEWS 分位数说明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五档分位的定义，用于读两组的分布差异。"
          },
          {
            "label": "BLS｜职业就业预测表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年增长与年均空缺；与 OEWS 在岗数分属两种统计量。"
          }
        ]
      },
      {
        "id": "counseling-zh-public-service-cases",
        "title": "社会面服务与机构工作原件",
        "links": [
          {
            "label": "国家卫生健康委｜社会心理服务体系试点任务",
            "href": "https://www.nhc.gov.cn/jkj/c100063/202004/562525075687443b9dc32cab4645b1bf.shtml",
            "note": "2020 年试点文件分列心理、教育及社工人员培训。仅作为有时期的组织实例。"
          },
          {
            "label": "国家卫生健康委｜心理卫生服务分工答复",
            "href": "https://www.nhc.gov.cn/wjw/jiany/202102/8c3e64d6afc14f938d6ad9b2ffacf359.shtml",
            "note": "查公益心理支持、医疗机构服务及转介相关安排，不用来推断某人执业。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "mental-health-counselors-vs-psychiatrists",
    "locale": "en",
    "title": "Mental Health Counselors vs. Psychiatrists: who may document care and share a referral",
    "shortTitle": "Process notes vs medical decisions",
    "description": "A person may see a counselor for ongoing support and a psychiatrist for medical evaluation. Both may document an assessment. A psychiatrist’s physician authority is separate from diagnosis allowed under a state counseling license. This comparison separates documentation authority, confidentiality limits, crisis escalation and referral conditions, with a paper-only referral check.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "If someone seeks help for a change affecting work or daily life, the counselor and psychiatrist may both assess the situation. Counseling can include assessment and a treatment plan within the state license and the practitioner’s training. A psychiatrist is a physician who can assess medical contributors and consider medication. Their records may inform one another. The license and employer define who documents which decisions.",
      "roleA": {
        "badgeTitle": "Mental Health Counselors",
        "riasecLabel": "Holland top 3 SIC · profile code SI",
        "aliases": "Find postings for licensed mental health counselor, licensed professional counselor or mental health therapist. If a job is based in a school, check whether it is a clinical mental health role or a separately credentialed school counseling role.",
        "keywords": "intake assessment, session notes, informed consent, referral"
      },
      "roleB": {
        "badgeTitle": "Psychiatrists",
        "riasecLabel": "Holland top 3 ISC · profile code IS",
        "aliases": "A medical specialty; patients say psychiatrist or medication doctor. Works alongside therapists and counselors, not as the same role.",
        "keywords": "medical evaluation, diagnosis, medication decisions, admission review"
      },
      "interviewBoundaryTitle": "Three answers before you take either chair",
      "interviewBoundaryQuestions": [
        "Who reviews and co-signs session notes here, and who takes the first call when someone discloses self-harm risk?",
        "Does this organization hold a medical license, and where does a referral go when a medical evaluation or medication review is needed?",
        "When is the confidentiality exception explained, by whom, and where is that conversation documented?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SI and IS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One person, two tracks: support and medicine",
      "summary": "The counseling track turns conversation into a traceable record and plan. The medical track turns symptoms into a diagnosis and a decision. They meet at the referral question. Each service keeps its own record. Share only the permitted referral information with the receiving service and document its reply.",
      "ariaLabel": "Counseling workflow and psychiatric care workflow with the referral handoff",
      "leftZoneTitle": "Counseling side",
      "leftSteps": [
        {
          "title": "Assess and disclose",
          "detail": "Explain what the service is, what confidentiality covers and where it ends, then document consent"
        },
        {
          "title": "Session and record",
          "detail": "Write topic, observation and plan on the agency template, keeping the client's account separate from your impression"
        },
        {
          "title": "Screen and escalate",
          "detail": "When risk signals appear or the case exceeds the service, follow the escalation route and refer"
        }
      ],
      "centerZoneTitle": "One chart: process notes and medical notes",
      "upperBridge": {
        "title": "Written response to the counselor",
        "line1": "Medical conclusion and follow-up terms",
        "line2": "Whether counseling may continue"
      },
      "lowerBridge": {
        "title": "Referral to medical intake",
        "line1": "Assessment summary and risk findings",
        "line2": "Support already provided, questions still open"
      },
      "rightZoneTitle": "Medical side",
      "rightSteps": [
        {
          "title": "Evaluate",
          "detail": "Take history, perform a mental status examination, order tests when indicated, write the medical note"
        },
        {
          "title": "Decide within scope",
          "detail": "Reach a diagnosis in the licensed scope, decide on medication or admission, and explain the reasoning"
        },
        {
          "title": "Follow up and coordinate",
          "detail": "Schedule review, reassess risk and response, and reply to the referrer about continuing therapy"
        }
      ]
    },
    "matrix": {
      "title": "Both help the same person, but the chart reads differently",
      "summary": "Eight rows: scope of decision, what goes in the record, what is delivered, how risk is handled, time structure, entry route, the line people cross, and where coordination breaks. The last three stay folded.",
      "roleAColumn": "Counseling and support",
      "roleBColumn": "Psychiatric care",
      "expandButtonLabel": "Show 3 more: What entry requires, Where the line gets crossed, Where coordination breaks",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "scope",
          "dimension": "What may be decided",
          "roleA": "Service format, session frequency, whether to continue, when to refer.",
          "roleB": "Diagnosis, medication, admission and discharge as medical decisions.",
          "defaultVisible": true
        },
        {
          "id": "chart",
          "dimension": "What enters the chart",
          "roleA": "Client account, observation, risk screening, counseling plan.",
          "roleB": "History, mental status, diagnostic support, treatment plan.",
          "defaultVisible": true
        },
        {
          "id": "delivered",
          "dimension": "What is delivered",
          "roleA": "Session records that can be handed to the next clinician, plus a referral summary.",
          "roleB": "A diagnostic conclusion, a prescription, and a follow-up schedule.",
          "defaultVisible": true
        },
        {
          "id": "risk-handling",
          "dimension": "How risk is handled",
          "roleA": "Detect, report through the route, contact emergency contacts, refer to crisis care.",
          "roleB": "Assess severity, decide on admission, carry the medical responsibility.",
          "defaultVisible": true
        },
        {
          "id": "time-structure",
          "dimension": "How the day is built",
          "roleA": "Appointment blocks can include notes, follow-up and supervision. Ask which of these are paid and how cancellations affect the schedule.",
          "roleB": "Clinic slots, ward shifts, emergencies that break the schedule.",
          "defaultVisible": true
        },
        {
          "id": "entry-route",
          "dimension": "What entry requires",
          "roleA": "Training background, supervised hours and caseload readiness, plus whatever the agency adds.",
          "roleB": "Medical degree, residency, state license; missing one means no independent practice.",
          "defaultVisible": false
        },
        {
          "id": "line",
          "dimension": "Where the line gets crossed",
          "roleA": "Recording a diagnosis without sufficient assessment or outside the counselor’s licensed scope or training.",
          "roleB": "Concluding in ten minutes without reading the counselor's process notes.",
          "defaultVisible": false
        },
        {
          "id": "coordination-gap",
          "dimension": "Where coordination breaks",
          "roleA": "The referral goes out and no answer comes back, so the counselor does not know whether to continue.",
          "roleB": "The referral note says only see a doctor, with no risk findings or prior support.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One referral, three pages written, two fields missing",
      "summary": "Paper scenario: a client reports three weeks of reduced sleep and errors at work. After a fourth session the counselor decides to refer. The form carries the presenting concern, the four session topics and current supports, but leaves risk screening and prior treatment history blank.",
      "triggerLabel": "Can this referral go out: ",
      "triggerBody": "The counselor believes the template is complete. The clinic replies that without risk information it cannot judge how soon to schedule. Each side reads the same form differently, and the client's appointment sits two weeks out.",
      "triggerCaveat": "The scenario, session count and reported symptoms are paper settings used to discuss record fields and handoff duty. They describe no real client, and this page offers no diagnostic or treatment guidance.",
      "rows": [
        {
          "stage": "Counselor checks first",
          "roleLabel": "Counseling and support (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The form includes the presenting concern, four session topics, current supports and the confidentiality explanation; the risk screening field is empty.",
          "openGaps": "An empty field could mean not assessed or assessed as no risk, and the template does not distinguish them.",
          "actionAndApproval": "Enter the screening conclusion and its date, write not assessed rather than leaving blanks, and have a supervisor review before sending."
        },
        {
          "stage": "Clinic receives it",
          "roleLabel": "Psychiatric care (simulated)",
          "tone": "roleB",
          "verifiedFacts": "The material shows duration and functional impact but carries no risk findings and no prior treatment history.",
          "openGaps": "Whether this needs priority scheduling depends on risk information, which is exactly what is missing.",
          "actionAndApproval": "The receiving clinician decides whether to move the appointment up, and requests the missing fields in writing rather than by phone."
        },
        {
          "stage": "Both agree on fields",
          "roleLabel": "Both sides countersign (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Four sessions, one referral, two missing fields; the referral went out once and the return came back once, so two written exchanges.",
          "openGaps": "The two organizations share no minimum field list, so every referral renegotiates the format.",
          "actionAndApproval": "Agree a minimum set: presenting concern, risk, prior treatment, current supports, interventions already tried. Referrals start only when those are complete."
        }
      ],
      "recoveryAcceptanceTitle": "When this referral counts as closed",
      "recoveryAcceptanceCriteria": "Minimum fields present, risk either concluded or marked not assessed, the return request documented, and the answer back with the counselor. All four, or it stays open.",
      "defenseLayerNote": "The difference is not how much each side cares. The counselor carries responsibility for the record and the escalation; the psychiatrist takes the medical evaluation and decisions within the physician role."
    },
    "payAndCerts": {
      "title": "Pay: one combined group on one side, one exact occupation on the other",
      "summary": "These two medians were not built the same way. The published psychiatrist median is higher than the published combined counseling-group median. That ordering does not establish pay for the specific counseling occupation.",
      "salaryHeading": "Check what each figure covers",
      "salaryBody": "The counseling figure is a group number. BLS publishes $59,350 as the May 2025 median for substance abuse, behavioral disorder and mental health counselors combined (SOC 21-1018), with $38,940 at the 10th percentile, $47,100 at the 25th, $76,530 at the 75th and $97,590 at the 90th. The 533,400 jobs, the 18.4% projected growth and the 50,500 annual openings all describe that same combined group, not a single occupation.\n\nThe psychiatric figure is a single occupation. Psychiatrists (SOC 29-1223) show a median of $281,870, with $84,060 at the 10th percentile, $154,150 at the 25th, $362,740 at the 75th and $446,520 at the 90th. Employment is 27,980 in the OEWS count, against roughly 30,000 on the projection base, with 7.2% growth and about 900 openings a year.\n\nRead the psychiatric occupation and the counseling group separately. The counseling group includes substance-use roles and cannot be used as a separate wage series for mental health counselors. Two further cautions matter for anyone using these numbers. OEWS covers employee straight-time gross wages. It excludes self-employment, overtime premiums, shift differentials and employer benefits. And the counselor figure pools a wide band of work, from community behavioural health to private practice, so a single posting can land well above or below the group median. Use either number only within the published scope, then ask the employer about the pay structure, appointments and caseload.",
      "certs": [
        {
          "name": "Counselor licensure, state by state",
          "officialScope": "Counseling is state licensed. Texas LPC scope includes assessment and treatment by counseling methods under Chapter 503 and excludes the practice of medicine. Florida mental health counselors may use methods within their training to assess, diagnose and treat mental and emotional disorders; prescribing and admitting to a hospital are outside the scope in Section 491.003.",
          "workplaceBoundary": "Counseling, medical decisions and independent practice have distinct training, state and employer requirements. Verify the credential and supervision attached to the actual role.",
          "verificationTips": "Ask which state issued the license, how many supervised hours were required, and whether the position is pre-license or fully licensed.",
          "officialLinks": [
            {
              "label": "O*NET Mental Health Counselors profile",
              "href": "https://www.onetonline.org/link/details/21-1014.00",
              "note": "Tasks, preparation and work context for the counseling side."
            },
            {
              "label": "BLS OOH data for occupations without a full profile",
              "href": "https://www.bls.gov/ooh/about/data-for-occupations-not-covered-in-detail.htm",
              "note": "Wage, education and outlook row used for this occupation."
            },
            {
              "label": "Texas Occupations Code §§503.003–004",
              "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.503.htm"
            },
            {
              "label": "Florida Statutes §491.003(10)",
              "href": "https://www.flsenate.gov/Laws/Statutes/2026/491.003"
            }
          ]
        },
        {
          "name": "Psychiatrist: medical license plus specialty training",
          "officialScope": "A psychiatrist completes medical school, a psychiatry residency and state licensure, and may pursue board certification. Diagnosis, prescribing and admission decisions sit within that medical scope.",
          "workplaceBoundary": "An LPC or LMHC license alone does not authorize prescribing. A psychiatry job instead asks for a physician license and evidence of specialist preparation.",
          "verificationTips": "Ask whether the role is attending, resident or fellow, who supervises, and how after-hours calls are covered.",
          "officialLinks": [
            {
              "label": "O*NET Psychiatrists profile",
              "href": "https://www.onetonline.org/link/details/29-1223.00",
              "note": "Tasks and preparation level for the medical side."
            },
            {
              "label": "BLS OEWS data for psychiatrists",
              "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=290000&measure=13&occupation=291223&year=2025",
              "note": "Wage and employment figures by area for this occupation."
            }
          ]
        },
        {
          "name": "Confidentiality limits apply to both",
          "officialScope": "Confidentiality and its exceptions are set by state law, professional codes and organizational policy. Disclosure duties around imminent risk or reportable events follow those rules rather than individual judgement.",
          "workplaceBoundary": "The exception is procedural: who decides, who is notified, how much is shared. An organization without a written route leaves each clinician improvising under pressure.",
          "verificationTips": "Ask for the written escalation policy during the interview and check whether it names a person and a phone number."
        }
      ],
      "interviewChecklistTitle": "Four questions worth asking out loud",
      "interviewChecklistQuestions": [
        {
          "label": "Setting and scope",
          "question": "Is this a licensed clinic or a community agency, and may the role use the word treatment?"
        },
        {
          "label": "Supervision",
          "question": "Is supervision scheduled, who provides it, and are those hours paid?"
        },
        {
          "label": "Crisis route",
          "question": "When someone discloses self-harm risk, what is step one and who answers the after-hours line?"
        },
        {
          "label": "Who holds the chart",
          "question": "Who reviews notes, and who holds the record if a complaint is filed?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills to practise, conditions to think through",
      "summary": "The skills column is about carrying documentation and escalation duty. The conditions column is about emotional load and uncertain progress. They are not scored together.",
      "skillsHeading": "Four things worth practising",
      "skillsOptions": [
        {
          "id": "listening",
          "track": "roleA",
          "label": "Listen without steering",
          "summary": "You want to hear someone out and repeat it back accurately before offering anything.",
          "interviewQuestions": [
            "Does the agency prescribe a structure for the first session?"
          ]
        },
        {
          "id": "notes",
          "track": "roleA",
          "label": "Write notes someone can inherit",
          "summary": "You want to separate what was said from what you concluded, so the next clinician can follow it.",
          "interviewQuestions": [
            "How many fields does the note template have, and who reviews them?"
          ]
        },
        {
          "id": "escalate",
          "track": "roleA",
          "label": "Escalate on the route",
          "summary": "You want to report risk immediately rather than improvise a plan alone.",
          "interviewQuestions": [
            "Where is the escalation policy written down?"
          ]
        },
        {
          "id": "reasoning",
          "track": "roleB",
          "label": "Show your reasoning",
          "summary": "You want to record the evidence behind a conclusion, including what you ruled out.",
          "interviewQuestions": [
            "Does the department audit note completeness?"
          ]
        }
      ],
      "conditionsHeading": "Conditions to think through first",
      "conditionsOptions": [
        {
          "id": "load",
          "track": "roleA",
          "label": "Carrying other people's distress",
          "summary": "Much of the day is spent with pain, and it follows you home unless you build a routine.",
          "interviewQuestions": [
            "Is there case consultation or peer support built into the week?"
          ]
        },
        {
          "id": "slow",
          "track": "roleA",
          "label": "Progress you cannot measure",
          "summary": "Months can pass without visible change, and success is not counted as a cure.",
          "interviewQuestions": [
            "How is performance measured here, by hour or by case?"
          ]
        },
        {
          "id": "call",
          "track": "roleB",
          "label": "Nights and interruptions",
          "summary": "Wards and emergency work run on shifts, and the plan gets interrupted.",
          "interviewQuestions": [
            "How frequent is call, and how is post-call time handled?"
          ]
        },
        {
          "id": "liability",
          "track": "roleB",
          "label": "Decisions with consequences",
          "summary": "Admission and medication decisions carry your signature and your responsibility.",
          "interviewQuestions": [
            "Are difficult cases reviewed with a senior clinician?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about one crisis case: who noticed first, which route was followed, and whether it was reviewed afterwards."
      ],
      "crossTrackNote": "Cross the columns if you like, but do not total them. Walk one referral end to end and notice whether you would rather write the process or sign the conclusion.",
      "offlinePrintHint": "Write down the weekly caseload and emotional load you can carry, then hold it against the on-call rota and supervision schedule."
    },
    "desktopExercise": {
      "sectionTitle": "5 minutes on paper: what is missing from this referral",
      "summary": "Paper only, no client contact. Check the fields, decide whether it can be sent, then write the conditions for an answer back.",
      "publicLinksHeading": "Public materials for this exercise: ",
      "publicLinks": [
        {
          "label": "O*NET 21-1014.00 mental health counselors",
          "href": "https://www.onetonline.org/link/details/21-1014.00",
          "note": "Assessment, documentation, referral and follow-up tasks."
        },
        {
          "label": "O*NET 29-1223.00 psychiatrists",
          "href": "https://www.onetonline.org/link/details/29-1223.00",
          "note": "Evaluation, treatment and follow-up tasks."
        },
        {
          "label": "Purdue counseling center: blank psychiatric referral form",
          "href": "https://www.purdue.edu/caps/pdf/508_psychiatricreferralform_fillable.pdf",
          "note": "Example from one university clinic. Read the therapy history and risk assessment fields only."
        }
      ],
      "factSummaryHeading": "Case facts (paper setting): ",
      "taskA": {
        "title": "Counseling track: fix the fields",
        "instruction": "Three lines. Name the two missing fields; state how a blank field must be written; say who reviews before it goes out. Name who returns the disposition and when."
      },
      "taskB": {
        "title": "Medical track: review the referral file",
        "instruction": "State what the incomplete packet supports, which gaps you return in writing, and who handles the next decision. Say when intake sends back the disposition."
      },
      "rubricTitle": "Self-check: two fields and two rules",
      "rubricHeading": "Two shared items plus one per track",
      "rubricPassRule": "Both shared items and your track item must hold. Reading a blank as no risk sends the page back.",
      "rubricItems": [
        "Shared 1: identify the missing risk screening and prior treatment fields.",
        "Shared 2: mark not assessed, and record intake’s written reply after the authorized team decides.",
        "Counseling: complete the fields and route them through supervision before sending.",
        "Medical intake | Return the gaps in writing and leave any next-service decision to the authorized team."
      ],
      "sampleAnswerALabel": "Counseling sample: ",
      "sampleAnswerA": "On the paper facts: risk screening and prior treatment are missing. The blank gets written as not assessed with a date, never as no risk. The supervisor reviews the revised packet. Once the authorized team decides, intake sends the written disposition to the referring counselor, who records it.",
      "sampleAnswerBLabel": "Medical sample: ",
      "sampleAnswerB": "Risk screening and prior treatment are undocumented. Mark them not assessed, never no risk. Record the three-week duration and work errors. Ask the referring counselor in writing for the missing fields. Leave priority and next steps pending. Intake sends the written disposition to the referring counselor after the authorized team decides. The referring counselor records that disposition.",
      "showPublicLinkNotes": true,
      "factSummary": "Client. Three weeks of reduced sleep and errors at work, four sessions completed, no medication on record.\n\nReferral form. Presenting concern, four session topics, current supports and the confidentiality explanation; risk screening blank.\n\nRules. Blanks are recorded as not assessed; returns go in writing; the answer must reach the referring counselor.\n\nThe mock form also leaves prior treatment blank. The counseling supervisor reviews the referral before sending. Intake sends gaps back in writing. The file does not establish priority or next steps. After the authorized team reaches a decision, intake sends the written disposition to the referring counselor."
    },
    "tools": {
      "title": "Decide which part of the chart you want to own",
      "summary": "The counseling team documents assessment and referral within its scope. The medical team records its review and clinical decision. Look at what you would own in each handoff.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two-role view",
          "tone": "neutral",
          "title": "Documentation versus decision rights",
          "description": "Set both chart sections, decision limits and risk routes beside each other.",
          "purposeHint": "Use when two postings both say behavioural health and the boundary is unclear.",
          "ctaLabel": "Set them side by side",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action notes",
          "tone": "accent",
          "title": "Boundary checklist for interviews",
          "description": "Turn supervision, crisis routing and record ownership into questions.",
          "purposeHint": "Use before an agency or hospital interview when scope worries you.",
          "ctaLabel": "Draft my questions",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Staying with the process or driving to a decision",
          "description": "See whether you prefer staying with a long process or reasoning toward a decision.",
          "purposeHint": "Use when both directions appeal and you need to choose a training path.",
          "ctaLabel": "Check my interest",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Emotional load and on-call fit",
          "description": "Sort out how much intensive listening, night work and liability you want.",
          "purposeHint": "Use when clinical work attracts you but the pressure is unclear.",
          "ctaLabel": "Review my limits",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation files",
      "profileLinks": [
        {
          "label": "Mental Health Counselors",
          "href": "/en/career/jobs/mental-health-counselors"
        },
        {
          "label": "Psychiatrists",
          "href": "/en/career/jobs/psychiatrists"
        }
      ]
    },
    "faqs": [
      {
        "id": "diagnosis",
        "question": "Can a counselor tell a client they have a specific disorder?",
        "answer": "It depends on the state license and training. Florida allows appropriately trained mental health counselors to assess, diagnose and treat mental and emotional disorders using methods within their scope. Its law does not authorize them to prescribe or independently admit patients to a hospital. Texas separately allows assessment and treatment by counseling methods and does not authorize the practice of medicine or diagnosis of physical disorders. A psychiatric evaluation addresses medical questions. Use the two board scopes to check which work a posting assigns."
      },
      {
        "id": "two-figures",
        "question": "Are the published figures a guide to a local offer?",
        "answer": "Use them as context when one figure represents a combined counseling category. Compare written base pay, guaranteed clinical hours, visit-based pay, call supplements and supervision costs. For counseling, ask how supervised hours, documented cases and responsibility within the license enter the pay grade. For psychiatry, ask how assigned clinical responsibilities and call duties affect the grade. A scheduling or intake-data role may add little independently reviewed work. Compare guaranteed annual earnings by metro, grade and appointment length with cancellations, training and call on separate lines."
      },
      {
        "id": "china",
        "question": "What if I plan to work in China instead?",
        "answer": "Under mainland China’s Mental Health Law, counselors provide counseling within its scope. Psychotherapy takes place in medical institutions, and counseling staff do not diagnose or treat mental disorders. Check the job’s actual services, credentials and appointment requirements where you plan to work. The 2025 health and social work industry rows of 146,266 and 75,631 yuan do not give occupation-specific pay."
      },
      {
        "id": "confidentiality",
        "question": "Is confidentiality ever broken?",
        "answer": "Yes, within written limits: imminent risk, reportable events, or a court order. What matters practically is procedure rather than principle, meaning who decides, who is told, and how much is shared. Ask to see the escalation policy before you accept a role."
      },
      {
        "id": "letters",
        "question": "Both codes use the same letters. Does that make the jobs similar?",
        "answer": "It means the interest structure overlaps. Social first describes sustained interaction; investigative first describes reasoning toward a conclusion. The order carries no seniority and no authority, and it cannot tell you who signs a diagnosis."
      },
      {
        "id": "tools-ai",
        "question": "What can software actually do in these roles?",
        "answer": "It can structure: summarise session content, check whether template fields are complete, flag a missing risk section, generate follow-up reminders. It cannot judge or carry responsibility. Risk level, admission and diagnosis have to come from a qualified person who has met the client, and a generated sentence is not a clinical judgement."
      }
    ],
    "sourceGroups": [
      {
        "id": "us-measures",
        "title": "The two measurement bases",
        "links": [
          {
            "label": "BLS OEWS tables, May 2025",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Combined group 21-1018 for counselors, exact occupation 29-1223 for psychiatrists."
          },
          {
            "label": "BLS percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "How to read the five distribution points used above."
          },
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Growth and annual openings on the projection base, separate from OEWS counts."
          }
        ]
      },
      {
        "id": "us-scope",
        "title": "Scope of practice references",
        "links": [
          {
            "label": "O*NET Mental Health Counselors",
            "href": "https://www.onetonline.org/link/details/21-1014.00",
            "note": "Counseling tasks including assessment, referral and documentation."
          },
          {
            "label": "O*NET Psychiatrists",
            "href": "https://www.onetonline.org/link/details/29-1223.00",
            "note": "Medical evaluation, treatment and follow-up tasks."
          },
          {
            "label": "BLS OEWS psychiatrist profile by area",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=290000&measure=13&occupation=291223&year=2025",
            "note": "State and metro views of the same occupation."
          }
        ]
      },
      {
        "id": "interest",
        "title": "Where the codes come from",
        "links": [
          {
            "label": "O*NET interest type file, version 31.0",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of SI and IS; the same letters in reverse are not a ranking."
          },
          {
            "label": "Mainland China Mental Health Law",
            "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
            "note": "Articles 23 and 51 distinguish counseling from diagnosis and medical-institution psychotherapy."
          }
        ]
      },
      {
        "id": "us-counseling-jurisdiction",
        "title": "Selected counseling jurisdictions",
        "links": [
          {
            "label": "Florida Statutes §491.003",
            "href": "https://www.flsenate.gov/Laws/Statutes/2026/0491.003",
            "note": "Locate the Florida mental health counseling definition. It applies to the stated license and scope."
          },
          {
            "label": "New York State Education Department: diagnostic privilege extension",
            "href": "https://www.op.nysed.gov/diagnostic-privilege-extension",
            "note": "The extension through June 24, 2027 applies to sites approved by the Department, not to an unrestricted license."
          }
        ]
      }
    ]
  },
  {
    "pairId": "mental-health-counselors-vs-psychiatrists",
    "locale": "zh-TW",
    "title": "心理諮商與心理健康支持人員 vs 精神科醫師：會談紀錄與病歷分開，轉介由誰回覆",
    "shortTitle": "紀錄與轉介 vs 醫療決定",
    "description": "諮商端交出觀察、已提供的支持和待核項；精神科醫師做醫療評估及處置。臺灣強制住院須依精神衛生法由指定機構向法院聲請裁定。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "諮商心理師在法定業務內做心理衡鑑、諮商與治療，輔導人員的職務權限另核。精神科醫師做診斷、治療與住院必要性評估。遇法定強制住院情形，由指定精神醫療機構依法向法院聲請裁定。交接分開諮商觀察、未評估項目與醫療端已確認的接診事項。",
      "roleA": {
        "badgeTitle": "心理諮商與心理健康支持人員",
        "riasecLabel": "何倫 前三維 SIC · 檔案碼 SI",
        "aliases": "職缺名稱可見諮商心理師、心理輔導員、學校輔導老師、員工協助方案顧問、社福機構心理支持。機構性質不同，能執行的事差很多。",
        "keywords": "初次評估、會談紀錄、保密與告知、轉介"
      },
      "roleB": {
        "badgeTitle": "精神科醫師",
        "riasecLabel": "何倫 前三維 ISC · 檔案碼 IS",
        "aliases": "醫院精神科、精神專科醫院、社區心理衛生中心。民眾口中的「看身心科」。與臨床心理師、諮商心理師是合作關係，不是同一職務。",
        "keywords": "醫療評估、診斷、處方決定、收治評估"
      },
      "interviewBoundaryTitle": "面談問清三件事：紀錄誰核、危機誰接、轉介誰定",
      "interviewBoundaryQuestions": [
        "這裡的會談紀錄由誰審閱核章？出現自傷或傷人風險時，第一通電話打給誰？",
        "機構有沒有醫療機構資格？需要診斷或用藥時，轉介到哪裡、走什麼流程？",
        "保密例外的告知在什麼時候做、由誰做、怎麼留痕？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SI 與 IS。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一位當事人走兩條線：支持與醫療",
      "summary": "諮商線把會談變成可追蹤的紀錄與計畫，醫療線把症狀變成診斷與處置。兩條線在「要不要轉介」這個節點交接。 兩端各留原始紀錄。跨單位只依允許的用途移交必要轉介欄位，並保留回覆。",
      "ariaLabel": "心理諮商流程與精神科醫療流程的分工及轉介節點",
      "leftZoneTitle": "諮商這一端",
      "leftSteps": [
        {
          "title": "初次評估與告知",
          "detail": "說明服務性質、保密範圍與例外、收費與頻率，取得同意並留存"
        },
        {
          "title": "會談與紀錄",
          "detail": "依機構範本記錄主題、觀察與計畫，區分當事人陳述與專業判斷"
        },
        {
          "title": "辨識與轉介",
          "detail": "出現風險訊號或超出服務範圍時，依流程通報、聯繫緊急聯絡人並轉介"
        }
      ],
      "centerZoneTitle": "書面轉介與回覆",
      "upperBridge": {
        "title": "書面結論回諮商端",
        "line1": "醫療端結論與追蹤要求",
        "line2": "是否可繼續心理諮商"
      },
      "lowerBridge": {
        "title": "轉介資料交收件端",
        "line1": "評估摘要與風險訊號",
        "line2": "已提供的支持與未解決的問題"
      },
      "rightZoneTitle": "醫療這一端",
      "rightSteps": [
        {
          "title": "接診與醫療評估",
          "detail": "蒐集病史、進行精神狀態檢查，必要時安排檢驗，形成醫療紀錄"
        },
        {
          "title": "診斷與處置決定",
          "detail": "在執業範圍內作出診斷，決定是否用藥、是否收治，並向當事人說明"
        },
        {
          "title": "追蹤與合作",
          "detail": "安排回診、評估風險與反應，回覆轉介端可否繼續心理諮商"
        }
      ]
    },
    "matrix": {
      "title": "都在幫同一個人，但寫進病歷的東西不同",
      "summary": "八列對照：權限、紀錄、交付、風險、時間結構、入行、越界與合作。後三列收合，點開才顯示。",
      "roleAColumn": "諮商與支持",
      "roleBColumn": "精神科醫療",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "能作什麼決定",
          "roleA": "服務形式、會談頻率、是否繼續，以及何時轉介。",
          "roleB": "診斷、處方、收治與出院，屬醫療決定。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "寫進病歷的內容",
          "roleA": "當事人陳述、觀察、風險評估與諮商計畫。",
          "roleB": "病史、精神狀態檢查、診斷依據與處置方案。",
          "defaultVisible": true
        },
        {
          "id": "deliver",
          "dimension": "交出什麼",
          "roleA": "可交接的會談紀錄與轉介摘要。",
          "roleB": "診斷結論、處方與追蹤安排。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "風險怎麼處理",
          "roleA": "辨識訊號、依流程通報、聯繫緊急聯絡人、轉介急診。",
          "roleB": "評估風險等級，決定是否收治並承擔醫療責任。",
          "defaultVisible": true
        },
        {
          "id": "tempo",
          "dimension": "時間怎麼排",
          "roleA": "依機構排約，先問每節含多少紀錄時間、臨時改約如何處理，以及哪些時段由雇主列入給薪。",
          "roleB": "門診按號源，病房按班別，急診隨時打斷排程。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行門檻",
          "roleA": "看心理師資格或受訓背景、督導時數與實際接案能力。",
          "roleB": "醫師資格與執業登記是醫師執業條件；以精神科專科醫師身分受聘，另查精神科訓練與甄審。",
          "defaultVisible": false
        },
        {
          "id": "line",
          "dimension": "最容易越界的一步",
          "roleA": "對當事人說「你有憂鬱症」，用診斷語言取代轉介。",
          "roleB": "只看十分鐘就下結論，不讀諮商端交來的過程紀錄。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "合作最常卡的地方",
          "roleA": "轉介後拿不到回覆，不知道該不該繼續會談。",
          "roleB": "轉介單只寫「建議就醫」，沒有風險訊號與已提供的支持。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一次轉介：紀錄寫了三頁，關鍵欄位空兩格",
      "summary": "紙面情境：一位當事人連續三週睡眠減少、工作出錯，諮商端在第四次會談後決定轉介。轉介單寫了主訴、四次會談主題與目前支持，但風險篩檢欄空白，也沒寫既往就醫或治療情況。",
      "triggerLabel": "這份轉介單能不能送出：",
      "triggerBody": "諮商端認為已依範本填完；醫療端回覆說缺風險資訊，無法判斷接診優先順序。兩邊對「該寫什麼」的理解不同，當事人的預約已排在兩週後。",
      "triggerCaveat": "情境、次數與症狀描述皆為紙面設定，只用來說明紀錄欄位與交接責任，不對應任何真實當事人，也不提供任何診斷、用藥或處置建議。",
      "rows": [
        {
          "stage": "諮商端先自查",
          "roleLabel": "諮商與支持（模擬）",
          "tone": "roleA",
          "verifiedFacts": "轉介單含主訴、四次會談主題、目前支持與已告知的保密例外；風險篩檢欄空白。",
          "openGaps": "空白是「未評估」還是「評估後無風險」，範本沒有區分，接收方無法判斷。",
          "actionAndApproval": "補填風險篩檢結論與評估日期；空白欄一律寫「未評估」而不是留空，經督導複核後送出。"
        },
        {
          "stage": "醫療端接單",
          "roleLabel": "精神科醫療（模擬）",
          "tone": "roleB",
          "verifiedFacts": "收到的材料看得出症狀持續與功能受影響，但缺風險資訊與既往就醫紀錄。",
          "openGaps": "是否屬於需要優先安排的情況，取決於風險資訊，而這一項缺失。",
          "actionAndApproval": "由接診醫師決定是否提前安排；缺口以書面退回諮商端補件，不用電話口頭補。"
        },
        {
          "stage": "兩邊對齊欄位",
          "roleLabel": "雙方會簽（模擬）",
          "tone": "roleA",
          "verifiedFacts": "四次會談、一次轉介、兩格缺失欄位；轉介單送出一次、退回意見回覆一次，共兩次書面往來。",
          "openGaps": "兩家機構沒有共用的轉介欄位清單，每次都要重新對齊。",
          "actionAndApproval": "先核最少資料：主訴、風險篩檢、既往治療、目前支持與已完成項目。督導複核後送件，權責團隊裁定再由收件端書面通知。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次轉介完成",
      "recoveryAcceptanceCriteria": "最小欄位齊、風險欄有明確結論或標註未評估、退回意見有書面紀錄、回覆結論回到諮商端。四項齊了才算完成轉介。",
      "defenseLayerNote": "分界不在誰更關心當事人，而在誰能承擔哪一種後果：諮商端承擔紀錄與通報的責任，醫療端承擔診斷與處置的責任。"
    },
    "payAndCerts": {
      "title": "薪資｜兩個合併職類各有公布範圍",
      "summary": "有「社工師、心理專業人員」與「醫師」兩個合併職類資料。原表未單列這兩個職名，不能拿職類平均當成個別待遇。",
      "salaryHeading": "先分清這組數字屬於哪個職類",
      "salaryBody": "臺灣這一側，諮商端可查到「社工師、心理專業人員」這個職類的數值：表 3 全體工業及服務業為每月 45,737 元、全年 64.9 萬元；同一職類在醫療保健及社會工作服務業的行業表為每月 45,716 元、全年 64.8 萬元。兩張表只差二十餘元，正好說明「表 3 與行業表要分開讀」——前者是全體，後者是同業，數值接近但意義不同。要留意的是，這個職類把社工師與心理專業人員合併發表，涵蓋範圍比「心理諮商」更寬，不能當成單一職務的行情。\n\n表 3「醫師」職類為 114 年 7 月平均經常性薪資新臺幣 180,007 元，113 年平均全年薪資所得 249.7 萬元；醫療保健及社會工作服務業表 18 的同職類合計亦為 180,007 元與 249.7 萬元。這是醫師職類的受僱平均，沒有把精神科單列，也不能當作醫院值班、診所或自營收入。\n\n美國這一側的兩組數字屬不同職業範圍，只能各自解讀。諮商端 59,350 美元是「物質使用、行為障礙及心理健康諮商師」合併組（SOC 21-1018）的中位，分位為 38,940、47,100、59,350、76,530、97,590 美元；精神科醫師（SOC 29-1223）是精確職業，中位 281,870 美元，分位為 84,060、154,150、281,870、362,740、446,520 美元。前者是合併職類，後者是單一職業。兩個中位數分別理解，不能據此計算諮商與精神科的職務薪差。OEWS 也不含自營作業者，私人執業的醫師收入不進這張表。",
      "certs": [
        {
          "name": "諮商心理師：心理師法與高考資格",
          "officialScope": "諮商心理師須考試及格、領證，並依規定辦理執業登記及加入公會。業務可包含法定範圍內的心理衡鑑、心理諮商與心理治療。精神官能症的心理諮商及心理治療須有醫師診斷，並經照會或有醫囑。",
          "workplaceBoundary": "精神疾病的醫療診斷由醫師負責。心理師的非醫療診斷性業務，按法定類別及受託範圍辦理；不可把特定診斷與照會要求外推到所有諮商。",
          "verificationTips": "問清職缺要求的是諮商心理師證書，還是輔導相關科系背景；兩者在可執行業務上差很多。",
          "officialLinks": [
            {
              "label": "心理師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
              "note": "第 13–19 條區分業務範圍、紀錄、轉介及個案同意。"
            },
            {
              "label": "考選部｜心理師考試資訊",
              "href": "https://wwwc.moex.gov.tw/",
              "note": "諮商心理師與臨床心理師考試類科及應考資格。"
            }
          ]
        },
        {
          "name": "精神科醫師：醫師資格與專科訓練",
          "officialScope": "精神科醫師須具醫師資格與執業登記，專科資格依訓練及甄審確認。醫師可在執業範圍評估診斷、處方及住院必要性。",
          "workplaceBoundary": "有醫師資格不等於具備精神科專科資格；心理師也不能以醫師名義開立處方或作出診斷。",
          "verificationTips": "問清專科訓練在哪裡完成、專科證書字號，以及值班與會診由誰承擔。",
          "officialLinks": [
            {
              "label": "醫師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020001",
              "note": "查醫師及牙醫師執業的法律基礎。"
            },
            {
              "label": "專科醫師分科及甄審辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020028",
              "note": "查本地專科名稱、訓練及甄審程序。"
            }
          ]
        },
        {
          "name": "兩邊共用的界線：精神衛生法的通報與處理",
          "officialScope": "強制住院須依法定程序。經專科醫師鑑定等程序、符合法定條件時，由指定精神醫療機構向法院聲請裁定，與一般住院評估分開。",
          "workplaceBoundary": "通報與轉介是程序義務，不是自由裁量；誰通報、向誰通報、後續由誰處理，機構應有書面流程。",
          "verificationTips": "面談時直接問：機構的緊急處置流程寫在哪份文件、值班電話由誰接。",
          "officialLinks": [
            {
              "label": "精神衛生法：強制住院",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020030",
              "note": "第 59 條說明指定精神醫療機構、鑑定及法院裁定的權責。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談時問這四句",
      "interviewChecklistQuestions": [
        {
          "label": "服務性質",
          "question": "這個職缺是醫療機構內還是社福機構？能不能對外說「治療」？"
        },
        {
          "label": "督導安排",
          "question": "有沒有固定督導？督導時數算不算工時？"
        },
        {
          "label": "危機流程",
          "question": "出現自傷風險時，第一步做什麼、通報給誰、有沒有值班電話？"
        },
        {
          "label": "紀錄責任",
          "question": "紀錄由誰審閱？發生爭議時，紀錄歸機構還是個人？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：能練的本事，與要先想清楚的條件",
      "summary": "技能欄看你願不願意承擔紀錄與通報的責任；條件欄看你能不能承受情緒負荷與不確定的進展。兩欄不合併計分。",
      "skillsHeading": "值得先練的四項",
      "skillsOptions": [
        {
          "id": "listening",
          "track": "roleA",
          "label": "穩定地聽與回應",
          "summary": "願意在不打斷的情況下聽完，並把聽到的內容準確覆述給對方確認。",
          "interviewQuestions": [
            "機構對初次會談的結構有要求嗎？"
          ]
        },
        {
          "id": "documenting",
          "track": "roleA",
          "label": "把紀錄寫到可交接",
          "summary": "願意區分事實與判斷，讓下一位接手的人看得懂發生什麼事。",
          "interviewQuestions": [
            "紀錄範本有幾欄？審閱由誰做？"
          ]
        },
        {
          "id": "escalation",
          "track": "roleA",
          "label": "依流程通報",
          "summary": "願意在風險出現時立刻通報，而不是自己先試著處理。",
          "interviewQuestions": [
            "通報流程寫在哪一份文件裡？"
          ]
        },
        {
          "id": "reasoning",
          "track": "roleB",
          "label": "把判斷依據寫清楚",
          "summary": "願意在病歷裡寫明支持診斷的證據與排除項，而不是只寫結論。",
          "interviewQuestions": [
            "科內對病歷完整度有抽查嗎？"
          ]
        }
      ],
      "conditionsHeading": "這類工作要你先想清楚的條件",
      "conditionsOptions": [
        {
          "id": "load",
          "track": "roleA",
          "label": "長期承接他人情緒",
          "summary": "個案量高的機構會接觸情緒負荷重的晤談，可先問督導及同儕支持怎麼安排。",
          "interviewQuestions": [
            "有沒有個案討論或同儕支持機制？"
          ]
        },
        {
          "id": "slow",
          "track": "roleA",
          "label": "進展慢且不確定",
          "summary": "做了幾個月未必看得到變化，評價也不以「治好」計算。",
          "interviewQuestions": [
            "績效怎麼算？按時段還是按個案？"
          ]
        },
        {
          "id": "shift",
          "track": "roleB",
          "label": "值班與急診打斷",
          "summary": "病房與急診需要輪班，計畫常被突發狀況打斷。",
          "interviewQuestions": [
            "值班頻率多少？夜班後怎麼補休？"
          ]
        },
        {
          "id": "liability",
          "track": "roleB",
          "label": "決定要負責",
          "summary": "收治與否、用藥與否的決定由你簽，後果也由你承擔。",
          "interviewQuestions": [
            "疑難個案有沒有上級醫師複核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "請對方講一次危機個案：誰先發現、依什麼流程處理、事後有沒有檢討？"
      ],
      "crossTrackNote": "兩欄可以交叉勾，但不要合著算。拿一次真實轉介走一遍：你更願意寫過程紀錄，還是更願意簽那份結論。",
      "offlinePrintHint": "列印後寫下你能承受的每週個案量與情緒負荷上限，面談時對照對方的排班與督導安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5分鐘紙面核對：一份轉介單缺了什麼",
      "summary": "只讀紙面材料，不接觸任何當事人。先核欄位，再判能不能送出，最後寫回覆條件。",
      "publicLinksHeading": "可以對照的公開材料：",
      "publicLinks": [
        {
          "label": "諮商心理師公會全聯會｜諮商醫療轉介單",
          "href": "https://www.tcpu.org.tw/legal-and-ethical-complaints/11-national-federation-of-counseling-psychologists-association-of-the-republic-of-china-public-edition-consultation-and-medical-referral-form.html",
          "note": "參考轉介與書面回覆兩聯。本題欄位及處理權責是模擬。"
        },
        {
          "label": "O*NET 29-1223.00 精神科醫師任務",
          "href": "https://www.onetonline.org/link/details/29-1223.00",
          "note": "評估、處置與追蹤的任務來源。"
        }
      ],
      "factSummaryHeading": "題面材料（紙面設定）：",
      "taskA": {
        "title": "諮商軌 · 補欄位",
        "instruction": "寫三行：① 這份單子缺哪兩欄；② 空白欄該怎麼寫；③ 送出前要誰複核。說明由誰在何時書面回覆最終決定。"
      },
      "taskB": {
        "title": "醫療軌 · 核對接收資料",
        "instruction": "寫檔案能支持哪些判斷、哪些缺項須書面退回，以及後續由誰決定。說明由誰在何時書面回覆最終決定。"
      },
      "rubricTitle": "自查：兩欄加兩條規則",
      "rubricHeading": "兩條共用加各軌一條",
      "rubricPassRule": "兩條共用項與本軌那一條都成立才算完成；把空白欄當成「無風險」，本頁退回。",
      "rubricItems": [
        "共用一｜認得出：缺的是風險篩檢與既往治療兩欄。",
        "共用二｜空白寫「未評估」，由轉介端留存收件端在權責團隊決定後發出的書面回覆。",
        "諮商軌｜補齊欄位並經督導複核後送出。",
        "收件軌｜書面退回缺件；資料不足時維持待核，由權責團隊處理。"
      ],
      "sampleAnswerALabel": "諮商軌樣答：",
      "sampleAnswerA": "紙面設定下：缺風險篩檢與既往治療兩欄。空白欄寫「未評估」並註明日期，不能當作無風險。補完請督導複核再送出。等權責團隊決定後，收件端會書面回覆，由原諮商人員留存。",
      "sampleAnswerBLabel": "醫療軌樣答：",
      "sampleAnswerB": "將風險篩檢與既往治療標未評估，書面退回這兩欄請補齊。現階段不定優先順序，交權責團隊複核。權責團隊決定後，由收件端發書面結果給原轉介諮商人員存查。",
      "showPublicLinkNotes": true,
      "factSummary": "當事人。 連續三週睡眠減少、工作出錯，已完成四次會談，目前無用藥紀錄。\n\n轉介單。 含主訴、四次會談主題、目前支持、保密例外告知；風險篩檢欄空白。\n\n規則。 空白須寫「未評估」；退回意見走書面；回覆結論須回到轉介方。\n\n模擬轉介表的「既往治療」亦空白。諮商督導複核後才轉件，收件端以書面回覆缺欄。現有資料不足以定優先順序或評估下一步，交權責團隊按機構程序處理。團隊回覆結論後，收件窗口將結果送還原諮商人員，保留書面紀錄。"
    },
    "tools": {
      "title": "先分清你能寫哪一段紀錄",
      "summary": "一個簽名落在過程紀錄上，一個簽名落在診斷與處置上。四個入口依你現在的階段挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "紀錄權與決定權",
          "description": "把兩邊的紀錄內容、決定範圍與風險處理並排看。",
          "purposeHint": "兩份徵才都寫「心理健康服務」，看不出界線時用。",
          "ctaLabel": "兩職並排看",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "面談前的界線清單",
          "description": "把督導、危機流程與紀錄責任寫成必問項。",
          "purposeHint": "準備進學校、機構或醫院心理職缺，怕承擔超出能力的責任時用。",
          "ctaLabel": "寫成提問清單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "陪伴與判斷的偏好",
          "description": "看你更願意長期陪一段過程，還是更願意快速給出判斷。",
          "purposeHint": "兩個方向都想過、還沒決定先走哪條時用。",
          "ctaLabel": "做興趣自評",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "情緒負荷與值班適應",
          "description": "梳理你對高強度傾聽、夜班與擔責的接受度。",
          "purposeHint": "想進臨床心理或精神科，但不清楚自己承壓界線時用。",
          "ctaLabel": "核工作方式",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "心理諮商與心理健康支持人員",
          "href": "/zh-TW/career/jobs/mental-health-counselors"
        },
        {
          "label": "精神科醫師",
          "href": "/zh-TW/career/jobs/psychiatrists"
        }
      ]
    },
    "faqs": [
      {
        "id": "diagnose",
        "question": "心理師能不能告訴當事人「你有憂鬱症」？",
        "answer": "精神疾病的醫療診斷由醫師負責。諮商心理師可在法定範圍做心理衡鑑、諮商與治療。若屬精神官能症的諮商或治療，須有醫師診斷，並有照會或醫囑。可記錄觀察與需要轉介的理由，別把待評估寫成醫療診斷。"
      },
      {
        "id": "tw-pay",
        "question": "諮商與精神科的聘書如何比較？",
        "answer": "拆本薪、保證班數、論次給付、值勤及督導費用。諮商端可核實務紀錄、督導及授權內個案責任如何影響職等；醫療端可核聘任級別、門診病房分工和值班給付。僅協助安排時段或輸入表單、沒有專業回饋的職缺，不等於有個案責任。按同縣市與同工時折算保底年額，取消預約、督導及進修費另列。"
      },
      {
        "id": "us-gap",
        "question": "兩個美國中位數能代表兩職的薪資差嗎？",
        "answer": "只可說已發布的統計列不同。精神科醫師是單一職業中位數 281,870 美元，諮商行是含物質使用等類別的合併組 59,350 美元。OEWS 未涵蓋自營者，因此還要依同一城市、工時與保底給付折算聘書，再另列值班、論次給付及督導成本。"
      },
      {
        "id": "confidentiality",
        "question": "保密是絕對的嗎？",
        "answer": "不是。涉及自傷、傷人風險或法定通報事項時，保密有例外；但例外怎麼執行要依書面流程：誰判斷、向誰通報、說到什麼程度。初次會談的告知與紀錄本身就是流程的一部分，不能等事情發生再臨時決定。"
      },
      {
        "id": "entry",
        "question": "想走這兩條路，資格差在哪裡？",
        "answer": "諮商端看心理師法：考試及格、取得證書、加入公會並辦執業登記，才能執行心理諮商。醫療端是醫師養成加上精神科專科訓練。兩條路的養成期與可執行業務都不同，不能互相替代。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手什麼？",
        "answer": "結構化的部分可以輔助：整理會談重點、檢查紀錄欄位是否齊全、提示範本缺項、產生追蹤提醒。不能接手的是判斷與責任：風險等級怎麼判、要不要收治、診斷成不成立，必須由具資格的人親自面對當事人作出。紀錄裡的判斷句不能由工具代寫。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查動態查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "表 3 與表 18 有醫師大類。表 18 未另列精神科，須保留此職類界線。"
          },
          {
            "label": "勞動部 114 年職類別薪資調查結果",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "年度結果與表別說明，合併職類須標註涵蓋範圍。"
          },
          {
            "label": "主計總處薪情平臺",
            "href": "https://earnings.dgbas.gov.tw/query_payroll.aspx",
            "note": "交叉核對職類、行業與期間。"
          }
        ]
      },
      {
        "id": "tw-law",
        "title": "資格與程序依據",
        "links": [
          {
            "label": "心理師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "第 13–19 條區分業務範圍、紀錄、轉介及個案同意。"
          },
          {
            "label": "精神衛生法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020030",
            "note": "查精神照護、社區支持及權益保障的適用範圍。"
          },
          {
            "label": "考選部｜心理師考試",
            "href": "https://wwwc.moex.gov.tw/",
            "note": "考試類科與應考資格。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任務與興趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜21-1014.00 心理健康諮商",
            "href": "https://www.onetonline.org/link/details/21-1014.00",
            "note": "評估、諮商、紀錄與轉介的任務來源。"
          },
          {
            "label": "O*NET OnLine｜29-1223.00 精神科醫師",
            "href": "https://www.onetonline.org/link/details/29-1223.00",
            "note": "診斷、處置與追蹤的任務來源。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職 SI 與 IS 的來源；同字母異序只表示強度順序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美國兩組統計口徑",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "諮商側為 21-1018 合併組，醫師側為 29-1223 精確職業。"
          },
          {
            "label": "BLS｜OEWS 分位數說明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五檔分位的定義，用於讀兩組的分布差異。"
          },
          {
            "label": "BLS｜職業就業推估表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025 至 2035 年成長與年均空缺，與 OEWS 受僱就業數分屬不同統計量。"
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
            "label": "專科醫師分科及甄審辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020028",
            "note": "查本地專科名稱、訓練及甄審程序。"
          }
        ]
      },
      {
        "id": "tw-psychology-salary-original",
        "title": "勞動部心理與醫師職類原表",
        "links": [
          {
            "label": "表 3 工業及服務業全體",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "原表第 36 列醫師及第 77 列社工師、心理專業人員，核人數、114 年 7 月、113 年全年。"
          },
          {
            "label": "表 18 醫療保健及社會工作服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "原表第 16 列醫師、第 33 列社工師與心理專業人員。兩列均採表中業別總計。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "electronic-equipment-installers-and-repairers-motor-vehicles-vs-telecommunications-line-installers-and-repairers",
    "locale": "zh",
    "title": "机动车电子设备安装维修 vs 电信线路安装维修：车队场站回传中断，先查车机还是固定接入",
    "shortTitle": "车内诊断 vs 线路接续",
    "description": "车队故障单同时写车机离线和场站端口异常时，先找资产表有没有把车机与固定接入点关联。没有这条记录，机动车电子设备安装维修和电信线路装维只能各自复核本段，无线移动链路须另查责任方。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "车队故障单同时写车机离线和场站端口异常时，先找资产表有没有把车机与固定接入点关联。没有这条记录，机动车电子设备安装维修和电信线路装维只能各自复核本段，无线移动链路须另查责任方。",
      "roleA": {
        "badgeTitle": "机动车电子设备安装与维修",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "招聘里写汽车电子技师、车载终端安装、行车记录仪安装、汽车音响改装、新能源车电控维修。安装与维修两类，工具与交付物不同。",
        "keywords": "拆装与固定、供电与接地、功能自检、故障码"
      },
      "roleB": {
        "badgeTitle": "电信线路安装与维修人员",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "招聘里写线路装维、宽带装维、光缆接续、接入网维护、外线工。装维与干线维护，作业环境差别很大。",
        "keywords": "外线接入、成端与接续、链路测试、开通记录"
      },
      "interviewBoundaryTitle": "面谈问清三件事：故障谁界定、作业谁批、测试谁签",
      "interviewBoundaryQuestions": [
        "故障单上写着「终端离线」，这单是先派给车内还是先派给线路？谁定这个顺序？",
        "需要动到线路或高处作业时，由谁审批、谁到场监护？",
        "测试结果由谁记录、由谁签开通？我能不能自己判「已恢复」？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCI 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "车载与线路怎样交接记录",
      "summary": "区分两段的工作范围、交付记录及放行批准人。",
      "ariaLabel": "车载电子设备检修流程与电信线路装维流程的分工及交接",
      "leftZoneTitle": "车内这一侧",
      "leftSteps": [
        {
          "title": "车载任务边界",
          "detail": "工单注明车型、装置与申报现象。"
        },
        {
          "title": "车载职责",
          "detail": "获授权的技师负责车内工作范围及项目记录。"
        },
        {
          "title": "交车凭据",
          "detail": "服务负责人依记录决定交车；尚未复现的现象单独保留。"
        }
      ],
      "centerZoneTitle": "同一张工单：设备状态与链路状态",
      "upperBridge": {
        "title": "线路结论回车载端",
        "line1": "链路测试值与端口状态",
        "line2": "同一时间基准，分段核验"
      },
      "lowerBridge": {
        "title": "车内证据交线路端",
        "line1": "设备自检与车内记录",
        "line2": "同一时间基准，缺时待查"
      },
      "rightZoneTitle": "线路这一侧",
      "rightSteps": [
        {
          "title": "线路任务边界",
          "detail": "确认资产表是否把同一车辆和场站固定接入点关联。本题的记录给出 P2；普通车机无线离线涉及不同责任方。"
        },
        {
          "title": "现场职责",
          "detail": "受派线路班组负责现场工作与例外记录。"
        },
        {
          "title": "服务验收",
          "detail": "网络授权人依据验收记录决定开通或退回。"
        }
      ]
    },
    "matrix": {
      "title": "都在修「不通」，一个在车里，一个在线路",
      "summary": "七行对照：责任对象、工具与依据、交付、出错代价、作业环境、入行与越界。后两行折起来。\n\n维修行业的电子档案与车队内部交接表可同时存在。交通运输部门的备案指南可帮助确认厂家维修资料从何获准查用；本地运管公开案例反映企业如何提交维修电子档案。试做仅要求记录版本和缺项，不能把报告存在当成服务已恢复。",
      "roleAColumn": "车载电子",
      "roleBColumn": "线路装维",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "owns",
          "dimension": "对哪一段负责",
          "roleA": "这台车上的装置是否装对、供电与信号是否正常。",
          "roleB": "这段链路是否通、端口与线路是否达到验收值。",
          "defaultVisible": true
        },
        {
          "id": "tools",
          "dimension": "工具与判断依据",
          "roleA": "万用表、诊断仪、车型电路资料与设备说明书。",
          "roleB": "光功率计、测线仪、端口数据与线路资料。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什么",
          "roleA": "一台功能恢复、记录完整的车。",
          "roleB": "一段测试达标、可开通的链路。",
          "defaultVisible": true
        },
        {
          "id": "cost",
          "dimension": "做错的代价",
          "roleA": "接错线或固定不当，可能烧设备、影响其他电控功能。",
          "roleB": "接续或成端不合格，会造成整段掉线或反复返工。",
          "defaultVisible": true
        },
        {
          "id": "site",
          "dimension": "作业环境",
          "roleA": "车间或停车场，多在室内，偶有露天与地沟作业。",
          "roleB": "固定接入方沿站点、端口和验收记录判定本段。车内无线服务或一般机械维修属于其他职责。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行门槛",
          "roleA": "看会不会读电路资料、能不能独立完成一次拆装并自检。",
          "roleB": "看有没有相应作业资格、会不会做测试并判读数值。",
          "defaultVisible": false
        },
        {
          "id": "line-cross",
          "dimension": "最容易越界的一步",
          "roleA": "不断电就拆装，或擅自改动原车线束。",
          "roleB": "无监护、未确认断电就上杆或进井作业。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一张「终端离线」的工单，被退回了两次",
      "summary": "纸面情境：车队一台营运车终端离线。车内岗检查后更换了终端并完成自检，离线仍未恢复；线路岗到场测试后认为端口正常。工单在两边各退回一次，车辆停运第二天。",
      "triggerLabel": "这单该谁继续跟：",
      "triggerBody": "车内工单写「自检通过、供电正常」，但没有数值或签核，天线和线束也无检查记录。线路工单写「端口正常」，缺测试值和时间。两份说明均不足以排除各自区段，交调度保留待查。",
      "triggerCaveat": "车型、设备与测试结果均为纸面设定，只用于练习工单判读与责任交接，不对应任何真实车辆或线路，也不描述接线、登高或带电作业步骤。",
      "rows": [
        {
          "stage": "车内岗先补记录",
          "roleLabel": "车载电子（模拟）",
          "tone": "roleA",
          "verifiedFacts": "记录确认已更换终端且自检通过一次。供电、天线及线束均无可核查的测试数据。",
          "openGaps": "缺供电、天线及线束记录，也未说明更换前是否复现离线。",
          "actionAndApproval": "把换件前现象、供电、天线、线束、自检结果和时间逐项记清，注明离线是否重现。班组长复核车内记录；交界点以模拟资产表的场站 P2 为准。"
        },
        {
          "stage": "线路岗补数值",
          "roleLabel": "线路装维（模拟）",
          "tone": "roleB",
          "verifiedFacts": "端口状态显示正常，现场测试已完成，但记录只写「正常」，没有数值与测试时间。",
          "openGaps": "没有数值就无法判断是否接近临界；测试时间缺失，无法与车载侧的更换时间对齐。",
          "actionAndApproval": "补记测试项目、数值、时间与使用的仪表编号，交值班负责人确认后才算这一段闭环。"
        },
        {
          "stage": "两边对齐时间线",
          "roleLabel": "调度与两岗（模拟）",
          "tone": "roleA",
          "verifiedFacts": "记录有一次换件、一次自检、一次端口测试、两次退回。另有停运两天的记录，材料未给出这些事件各占的时间。",
          "openGaps": "两次记录没有共用时间基准，无法判断离线是持续存在还是间歇出现。",
          "actionAndApproval": "两岗统一用同一时间基准记录，先各自签发本段结论，再由调度合并判断是否需要第三次派工。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这单处理完",
      "recoveryAcceptanceCriteria": "两段按同一时基分别复核，保留未能证实的区段。只在端到端回传恢复有记录后，由题内车队工单负责人签结。",
      "defenseLayerNote": "两个分段签名确认各自范围与检查记录。模拟资产表用于定位场站 P2，端到端状态仍须由车队工单负责人复核。"
    },
    "payAndCerts": {
      "title": "薪酬：中国侧是两个门类，美国侧是两个精确职业",
      "summary": "两个职业在国内落在不同行业门类，相减只能读作行业差；美国侧两边都是精确职业，可以相减，但要交代统计口径与就业方向。",
      "salaryHeading": "先确认这两组数各自覆盖谁",
      "salaryBody": "中国大陆这一侧，按实际用工单位所属行业参考。车载电子相关职位可先查「居民服务、修理和其他服务业」：2025 年城镇非私营单位 70,226 元、私营 52,059 元。线路相关职位可先查「信息传输、软件和信息技术服务业」：非私营 248,752 元、私营 128,166 元。相减得到的 178,526 元（非私营）是两个门类的差，不是「线路岗比车载岗多赚十七万」。这两个行业均值不能说明差额由哪些岗位拉开。先用实际签约单位的行业确认参考口径，再看职位书面待遇。\n\n比较同城车载电装聘书时，先核保底工时、门店工位排班和按件条件。问返工或补记录算在原工单还是新工单，客户车型和安装范围改变后由谁调整工时。将固定月薪、已承诺的发放月数与计件、补贴分别登记。带固定检查责任与仅接安装派单的职位，要先核职级和复核权限。\n\n比较线路装维侧，区分运营商直聘、维护公司外包或按单结算。只有写明服务区域、夜间值班、差旅和到场要求，才把相关时间及固定津贴计进对照。用同城同级聘书的保证年额除以明确支付的工时。外勤报销不算固定工资，奖金和未确定的任务量另列。",
      "certs": [
        {
          "name": "车载电子｜技能等级与维修企业备案各查一项",
          "officialScope": "技能等级认定可证明相应能力。开展机动车维修经营按交通运输部规定核备案；仅做企业自有车队设备交接时，按实际业务范围核适用规则。",
          "workplaceBoundary": "等级证书不等于可以改原车线束或解除安全相关功能；涉及车辆安全与质保的操作，仍受厂家规范与合同约束。",
          "verificationTips": "问清门店是否要求等级证书、改线是否走厂家授权、质保责任怎么划分。",
          "officialLinks": [
            {
              "label": "人力资源和社会保障部｜职业技能等级认定查询",
              "href": "https://www.mohrss.gov.cn/",
              "note": "社会化等级认定的政策与评价机构查询入口，具体职业目录以现行文件为准。"
            },
            {
              "label": "交通运输部｜机动车维修管理规定",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202312/t20231204_3961931.html",
              "note": "第九条区分维修经营业务备案和专项维修范围。"
            }
          ]
        },
        {
          "name": "线路侧：高处作业属特种作业",
          "officialScope": "应急管理部 2026 年《特种作业目录》所列高处作业要求高度达到 2 米并有坠落可能。电信线路架设若属于悬空或攀登作业，核第 3.2 项。附属于设备设施并设有标准护栏的固定登高用具及固定平台作业不纳入该项。",
          "workplaceBoundary": "有操作证只说明具备该类别作业资格，不代表可以独立承担派工与监护；现场断电、验电与监护安排仍按单位规程执行。",
          "verificationTips": "问清作业类别、证件有效期、现场监护由谁安排、工具与安全带如何检验。",
          "officialLinks": [
            {
              "label": "应急管理部｜特种作业操作证查询",
              "href": "https://www.mem.gov.cn/",
              "note": "特种作业目录与操作证信息的官方入口。"
            },
            {
              "label": "应急管理部｜2026 年特种作业目录原件",
              "href": "https://www.mem.gov.cn/gk/zfxxgkpt/fdzdgknr/202605/W020260526532904903760.pdf",
              "note": "见第 3.1、3.2 项，避免把线路架设归到脚手架登高架设。"
            }
          ]
        },
        {
          "name": "两岗共用的约束：车辆与线路都不属于你",
          "officialScope": "车辆归属车队或客户，线路与端口归属运营企业；作业须在授权范围内进行，改动前需取得书面同意。",
          "workplaceBoundary": "技术判断可以提出，处置权在产权方或运营方；擅自改动会同时引发质保与责任争议。",
          "verificationTips": "问清改动审批走谁、作业完成后由谁验收签字。"
        }
      ],
      "interviewChecklistTitle": "签约前问四句",
      "interviewChecklistQuestions": [
        {
          "label": "签约主体",
          "question": "劳动合同跟谁签？门店、代维公司还是运营企业？"
        },
        {
          "label": "派工方式",
          "question": "工单怎么派？一天几单？跨区跑单算不算工时？"
        },
        {
          "label": "作业条件",
          "question": "户外与高处作业占比多少？工具与防护用品由谁配？"
        },
        {
          "label": "计酬结构",
          "question": "底薪加计件，还是纯计件？返工怎么算？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的手艺，与能接受的现场",
      "summary": "技能栏看你想练哪一种判断；条件栏看你受不受得了户外、高处与派工节奏。两栏不合并计分。",
      "skillsHeading": "先看这四项手艺",
      "skillsOptions": [
        {
          "id": "circuit-reading",
          "track": "roleA",
          "label": "读懂电路资料",
          "summary": "愿意按车型资料找针脚与回路，而不是靠试错接线。",
          "interviewQuestions": [
            "门店有车型电路资料库吗？"
          ]
        },
        {
          "id": "install-discipline",
          "track": "roleA",
          "label": "把安装做到可复原",
          "summary": "愿意按规范固定走线、保留原车状态，让下一次拆装不返工。",
          "interviewQuestions": [
            "改装后的质保责任怎么划？"
          ]
        },
        {
          "id": "measurement",
          "track": "roleB",
          "label": "把测试值测准",
          "summary": "愿意记录数值、时间与仪表编号，而不是只写「正常」。",
          "interviewQuestions": [
            "验收要记录哪几项数值？"
          ]
        },
        {
          "id": "splicing",
          "track": "roleB",
          "label": "把接续做到一次通过",
          "summary": "愿意按工艺做端面处理与接续，接受抽检与返工。",
          "interviewQuestions": [
            "接续合格率怎么考核？"
          ]
        }
      ],
      "conditionsHeading": "现场条件你能接受到哪一步",
      "conditionsOptions": [
        {
          "id": "workshop",
          "track": "roleA",
          "label": "车间里的长时间弯腰",
          "summary": "遇到车内或底部难以接触的安装位置，先问工位助具、作业间隔和现场监督。",
          "interviewQuestions": [
            "工位有举升机与通风吗？"
          ]
        },
        {
          "id": "customer-explain",
          "track": "roleA",
          "label": "向车主解释故障",
          "summary": "要把技术判断讲成对方听得懂的话，还要面对质疑。",
          "interviewQuestions": [
            "服务顾问会不会替我沟通？"
          ]
        },
        {
          "id": "outdoor",
          "track": "roleB",
          "label": "户外与天气",
          "summary": "风吹日晒雨淋都要出工，作业窗口受天气影响。",
          "interviewQuestions": [
            "雨雪天怎么安排？有没有停工规定？"
          ]
        },
        {
          "id": "height",
          "track": "roleB",
          "label": "高处与井道",
          "summary": "需要上杆、进井或爬梯，作业前要确认防护与监护到位。",
          "interviewQuestions": [
            "防护用品多久检验一次？监护怎么安排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请对方讲一次工单被退回的经历：缺了哪项记录、最后怎么补齐？"
      ],
      "crossTrackNote": "两栏可以交叉勾，但别加总。拿一张真实工单走一遍：你更愿意查车内那一段，还是查线路那一段。",
      "offlinePrintHint": "打印后写下你能接受的户外作业比例与每月夜班数，面谈时对照对方的派工表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面判读：一张离线工单怎么拆",
      "summary": "只看纸面记录，不动车、不动线、不登高。先分段落，再判缺哪项，最后写闭环条件。",
      "publicLinksHeading": "可对照的公开资料：",
      "publicLinks": [
        {
          "label": "O*NET 49-2096.00 车载电子设备任务",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "拆装、固定与功能自检的任务来源。"
        },
        {
          "label": "O*NET 49-9052.00 电信线路装维任务",
          "href": "https://www.onetonline.org/link/details/49-9052.00",
          "note": "接入、接续与测试的任务来源。"
        },
        {
          "label": "国家统计局｜2025 年行业平均工资",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
          "note": "本页两个门类的数值来源。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "车内轨 · 补本段结论",
        "instruction": "写自检支持的结论、还缺的记录及复核人，保留待核状态。两轨都写谁可结案及依据。"
      },
      "taskB": {
        "title": "线路轨 · 补测试值",
        "instruction": "说明线路结论目前为何待核，列四项缺失及线路复核人。两轨都写谁可结案及依据。"
      },
      "rubricTitle": "自查：两个段落加两条规则",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "rubricPassRule": "两条共用项与本轨那一条都成立才算完成；把「正常」当成结论，本页退回。",
      "rubricItems": [
        "共用｜只判记录对应的范围，时点没有就写待查。",
        "共用｜车队授权负责人核两段复核及端到端业务恢复，失败日志不足以结案。",
        "车载｜区分自检和外围缺项，交车载复核人。",
        "线路｜补项目、读数、时间及仪表编号，注明线路负责人。"
      ],
      "sampleAnswerALabel": "车内轨样答：",
      "sampleAnswerA": "只能确认换上的终端通过自检一回，供电、线束和天线仍待查。题面确认终端仍离线。标记事发时间未提供，并要求补供电、线束和天线的逐项书面检查结果。把记录交本题的车载班组长。单凭本段自检不能决定整张离线工单结案。整单仍待车队授权负责人核两段复核和证明业务恢复的端到端回传记录。",
      "sampleAnswerBLabel": "线路轨样答：",
      "sampleAnswerB": "线路只记端口正常，没有测试项目、测量值、时间和仪表编号，无法给出链路结论。需由线路负责人核书面验收条件及共同时间基准，再决定是否接受。 事件时间列待查；本段验收不能替代全案放行。整单仍待车队授权负责人核两段复核和证明业务恢复的端到端回传记录。",
      "showPublicLinkNotes": true,
      "factSummary": "工单。 营运车 1 台，终端离线；车内岗已更换终端 1 次，自检通过。\n\n线路侧。 另一份测试来自车队场站固定回传网。模拟资产表指定场站 P2 为该车记录的接入交接点；只测过一次，写「端口正常」，无数值与时间。\n\n结果。 离线未恢复；工单退回 2 次；车辆停运 2 天。\n\n规则。 结论须带数值或逐项判定；两段共用同一时间基准；未复现须写明。\n\n模拟工单规定：时点缺失就登记待查。车载段由班组长复核，线路负责人按书面验收条件检查。本题未给标准、测试值或事件时点。线路记录要补项目、读数、时间和仪表编号四项。 只有车队授权负责人收到两段复核及证明业务恢复的端到端回传记录才可结案。"
    },
    "tools": {
      "title": "先分清你要签哪一段",
      "summary": "一个签字保的是车内设备与安装，一个签字保的是链路与端口。四个入口按你手上的工单挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "故障分段与签字权",
          "description": "把车内段、线路段与验收人并排看。",
          "purposeHint": "两张工单都写「负责设备维护」，看不出分段时用。",
          "ctaLabel": "并排核两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "入职前的条件核对",
          "description": "把签约主体、派工方式与作业条件写成问题。",
          "purposeHint": "准备进门店或代维公司，怕条件与描述不符时用。",
          "ctaLabel": "写进提问页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "动手方向的偏好",
          "description": "看你更愿意在车内拆装，还是更愿意跑外线现场。",
          "purposeHint": "两类岗位都投过、想先定一条时用。",
          "ctaLabel": "测兴趣方向",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "户外与派工适应",
          "description": "梳理你对天气、高处与临时派单的接受度。",
          "purposeHint": "想进装维岗，但不确定受不受得了户外时用。",
          "ctaLabel": "核工作条件",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "机动车电子设备安装与维修",
          "href": "/zh/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        },
        {
          "label": "电信线路安装与维修人员",
          "href": "/zh/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-first",
        "question": "终端离线，先派车内还是先派线路？",
        "answer": "调度先核两段工单能否按时间对齐，再分别标明有证据的结果、缺测项及复核人。有一段缺原始数值或签核时，先留待查。"
      },
      {
        "id": "pay-industry",
        "question": "两个职业收入差多少？",
        "answer": "按书面待遇拆成底薪、计件或出勤补贴、加班和报销。车内岗定级可核独立验收与回修责任是否计入，线路岗可核分段测试、记录复核和带班是否单独定级。避开只抄工单或只跟车、又没有质量记录和独立交件机会的岗位。把同城同级报价按全年保底工时折算，再单列奖金、值班与差旅自付成本；行业均值只用于看背景。"
      },
      {
        "id": "cert",
        "question": "做这两行必须持证吗？",
        "answer": "要求不同。车载电子侧实行社会化职业技能等级认定，属能力证明，不是准入；但改原车线束与安全相关功能受厂家规范约束。线路侧的高处作业属特种作业，须取得相应操作证才能上岗，证件有类别与有效期。"
      },
      {
        "id": "decline",
        "question": "车载电子岗是不是在萎缩？",
        "answer": "美国数据显示该职业 2025 至 2035 年减少约 14.5%，总量约 8,600 人，预测年均仍有约 400 个岗位空缺。中国侧没有同口径职业预测，本页不给趋势判断。想判断本地行情，看门店数量、车队规模与招工频次。"
      },
      {
        "id": "safety",
        "question": "这类工作最需要注意什么？",
        "answer": "两岗的风险点不同。车内侧在断电、固定与线束改动上，错误会影响其他电控功能；线路侧在断电确认、验电、防护与监护上，属高危作业范畴。具体作业步骤按单位规程与培训要求执行，本页只讨论记录与责任分工。"
      },
      {
        "id": "ai",
        "question": "诊断软件能替代人判断吗？",
        "answer": "能替代的是查资料与初筛：调故障码、比对车型参数、提示常见原因、生成工单摘要。不能替代的是现场确认与签字：这一处接触是否可靠、这条链路是否达标、这单能不能报闭环，都要人到场判断并留记录。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "两个门类的工资原表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位年平均工资（居民服务修理／信息传输）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "居民服务、修理和其他服务业 70,226／52,059；信息传输、软件和信息技术服务业 248,752／128,166。门类均值，无职业分项。"
          },
          {
            "label": "国家统计局｜行业门类与统计范围说明",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "跨门类不可直接比较，须按签约单位实际行业核。"
          }
        ]
      },
      {
        "id": "cn-safety",
        "title": "作业资质与安全依据",
        "links": [
          {
            "label": "应急管理部｜特种作业操作证",
            "href": "https://www.mem.gov.cn/",
            "note": "高处作业等类别的培训与取证要求，具体目录以现行规定为准。"
          },
          {
            "label": "人力资源和社会保障部｜职业技能等级认定",
            "href": "https://www.mohrss.gov.cn/",
            "note": "汽车维修相关等级认定的政策与评价机构入口。"
          },
          {
            "label": "交通运输部｜机动车维修管理规定",
            "href": "https://xxgk.mot.gov.cn/jigou/fgs/202312/t20231204_3961931.html",
            "note": "第九条区分维修经营业务备案和专项维修范围。"
          },
          {
            "label": "应急管理部｜2026 年特种作业目录原件",
            "href": "https://www.mem.gov.cn/gk/zfxxgkpt/fdzdgknr/202605/W020260526532904903760.pdf",
            "note": "见第 3.1、3.2 项，避免把线路架设归到脚手架登高架设。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任务与兴趣档案",
        "links": [
          {
            "label": "O*NET OnLine｜49-2096.00 机动车电子设备",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "拆装、固定与功能自检的任务来源。"
          },
          {
            "label": "O*NET OnLine｜49-9052.00 电信线路装维",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "接入、接续与测试的任务来源。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗 RCI 与 RC 的出处；位数不同不可按位比较。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美国两个精确职业的数据",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，仅覆盖受雇人员。"
          },
          {
            "label": "BLS｜OEWS 分位数说明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五档分位的定义与读法。"
          },
          {
            "label": "BLS｜职业就业预测表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年变化与年均空缺，与 OEWS 在岗数分属两种统计量。"
          }
        ]
      },
      {
        "id": "vehicle-zh-employer-record-scope",
        "title": "汽车维修的职业与经营条件原件",
        "links": [
          {
            "label": "人社部中国就业网｜汽车维修工国家职业技能标准",
            "href": "https://chinajob.mohrss.gov.cn/h5/c/2019-01-16/232769.shtml",
            "note": "核技能项目及等级要求，不等同授权作业。"
          },
          {
            "label": "市场监管总局｜汽车维修业经营业务条件",
            "href": "https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=A82AEB3BE6C033AA6FBF47175929AEC5",
            "note": "核 GB/T 16739.1-2023 文献识别及其整车维修企业范围。"
          },
          {
            "label": "交通运输部｜汽车维修技术信息公开备案工作指南",
            "href": "https://xxgk.mot.gov.cn/xzgfxwj/202304/t20230406_3789151.html",
            "note": "理解厂家信息备案、版本和文件入口，题面要求仍限定纸面。"
          },
          {
            "label": "六安市交通运输局｜维修电子档案指导",
            "href": "https://jtj.luan.gov.cn/zwzx/bmdt/5474905.html",
            "note": "本地经营企业的归档指导实例，不能推为所有车队工单统一格式。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "electronic-equipment-installers-and-repairers-motor-vehicles-vs-telecommunications-line-installers-and-repairers",
    "locale": "en",
    "title": "Motor Vehicle Electronics vs. Telecommunications Lines: who checks the vehicle and who owns the depot connection",
    "shortTitle": "In-vehicle diagnosis vs line continuity",
    "description": "An offline fleet unit and a depot port report can share a ticket when the fleet asset register ties them together. Vehicle electronics covers the installed unit and wiring. The line crew owns the fixed depot segment. Route a mobile wireless issue by its own service agreement.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An offline fleet unit and a depot port report can share a ticket when the fleet asset register ties them together. Vehicle electronics covers the installed unit and wiring. The line crew owns the fixed depot segment. Route a mobile wireless issue by its own service agreement.",
      "roleA": {
        "badgeTitle": "Electronic Equipment Installers and Repairers, Motor Vehicles",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Posted as automotive electronics technician, mobile installation technician, telematics installer, vehicle audio installer. Installation and repair desks carry different tools and different handovers.",
        "keywords": "harness routing, power and ground, self-test, diagnostic codes"
      },
      "roleB": {
        "badgeTitle": "Telecommunications Line Installers and Repairers",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Posted as line technician, broadband installer, splice technician, access network maintainer, outside plant technician. Installation and backbone maintenance are different jobs.",
        "keywords": "drop and port, splicing, link testing, service activation"
      },
      "interviewBoundaryTitle": "Three questions that decide how the ticket moves",
      "interviewBoundaryQuestions": [
        "When a ticket says the unit is offline, does it go to the vehicle first or the line first, and who sets that order?",
        "When the job reaches line work or work at height, who authorises it and who stands as the safety observer?",
        "Who records the test values, and may I close a ticket as restored on my own?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCI and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Where the vehicle and line records meet",
      "summary": "Separate who owns each segment, which record they hand over and who authorizes a change in service status.",
      "ariaLabel": "In-vehicle electronics workflow and telecommunications line workflow with the handoff point",
      "leftZoneTitle": "Vehicle side",
      "leftSteps": [
        {
          "title": "Vehicle scope",
          "detail": "The service order identifies the vehicle, equipment and reported symptom."
        },
        {
          "title": "Assigned responsibilities",
          "detail": "The authorized vehicle technician owns the in-vehicle work and records the work scope."
        },
        {
          "title": "Release record",
          "detail": "The service lead receives the documented result and decides vehicle release."
        }
      ],
      "centerZoneTitle": "One ticket: device state and line state",
      "upperBridge": {
        "title": "Line findings to vehicle staff",
        "line1": "Measured link values and port state",
        "line2": "Same clock; separate acceptance"
      },
      "lowerBridge": {
        "title": "Vehicle records to line staff",
        "line1": "Self-test and vehicle record",
        "line2": "Shared clock; times pending if absent"
      },
      "rightZoneTitle": "Line side",
      "rightSteps": [
        {
          "title": "Network scope",
          "detail": "Match the vehicle to a fixed depot handoff in the asset register before using both records. The practice ticket uses P2. Mobile wireless coverage has a separate service owner."
        },
        {
          "title": "Field responsibility",
          "detail": "The assigned network team owns field work and documents exceptions for review."
        },
        {
          "title": "Service acceptance",
          "detail": "The network authority assesses the signed result and decides whether service can be activated."
        }
      ]
    },
    "matrix": {
      "title": "Both fix a break in service, in different places",
      "summary": "Seven rows: the segment each side owns, tools, what is handed over, cost of error, site conditions, entry route and the step people skip. The last two stay folded.\n\nBest Buy’s California job listing covers in-vehicle installation and compatibility. Jefferson Telecom’s Iowa outside-plant description covers line records and field responsibilities. Read the two samples as one employer each. Ask where each hands off its evidence when its own part appears to work and the service remains unresolved.",
      "roleAColumn": "Vehicle electronics",
      "roleBColumn": "Line installation",
      "expandButtonLabel": "Show 2 more: What entry requires, The step people skip",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "segment",
          "dimension": "Which segment is yours",
          "roleA": "Whether the unit on this vehicle is fitted correctly and receives power and signal.",
          "roleB": "Whether this line and port meet the acceptance values.",
          "defaultVisible": true
        },
        {
          "id": "instruments",
          "dimension": "Instruments and references",
          "roleA": "Multimeter, scan tool, vehicle wiring diagrams, unit documentation.",
          "roleB": "Optical power meter, cable tester, port data, plant records.",
          "defaultVisible": true
        },
        {
          "id": "turned-over",
          "dimension": "What is turned over",
          "roleA": "A vehicle whose functions work, with a record of what changed.",
          "roleB": "A path that measures within limits and can be activated.",
          "defaultVisible": true
        },
        {
          "id": "mistake-cost",
          "dimension": "What a mistake costs",
          "roleA": "A wrong tap or a badly secured harness can damage a unit or disturb other electronic functions.",
          "roleB": "A poor splice or termination takes down a whole section and comes back as repeat work.",
          "defaultVisible": true
        },
        {
          "id": "site-conditions",
          "dimension": "Where the work happens",
          "roleA": "A bay or a yard, mostly indoors, occasionally outdoors or over a pit.",
          "roleB": "The fixed line crew checks site and port records for the assigned segment. Mobile wireless service and general mechanical repair are separate specialties.",
          "defaultVisible": true
        },
        {
          "id": "way-in",
          "dimension": "What entry requires",
          "roleA": "Reading a wiring diagram and completing an install with a self-test nobody has to redo.",
          "roleB": "The qualification for the work class, and the ability to test and read values.",
          "defaultVisible": false
        },
        {
          "id": "skipped-step",
          "dimension": "The step people skip",
          "roleA": "Working live, or altering the factory harness without authorisation.",
          "roleB": "Going up or into a vault before isolation is confirmed and an observer is in place.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One offline ticket, returned twice",
      "summary": "Paper scenario: a fleet vehicle reports its unit offline. The vehicle side replaces the unit and passes self-test; the unit is still offline. The line side tests and reports the port normal. The ticket comes back once from each side and the vehicle sits idle for two days.",
      "triggerLabel": "Whose ticket is this now: ",
      "triggerBody": "The vehicle ticket calls its self-test and supply normal but provides no readings or sign-off and omits antenna and harness results. The line ticket calls the port normal without a measured value or test time. Both segments remain open for dispatch review.",
      "triggerCaveat": "Vehicle, unit and test results are paper settings for practising ticket reading and handoff. They describe no real vehicle or line, and this page gives no wiring, height-work or live-work procedure.",
      "rows": [
        {
          "stage": "Vehicle side fills gaps",
          "roleLabel": "Vehicle electronics (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The record confirms a replacement and one passed self-test. No checkable reading documents supply voltage, the antenna or the harness.",
          "openGaps": "The file omits the supply, antenna and harness findings and does not document whether the fault reproduced before the swap.",
          "actionAndApproval": "Record the pre-swap symptom, supply, harness, antenna, itemized self-test and event time. State whether the offline symptom reproduced. The vehicle lead reviews the vehicle record; the mock asset register identifies P2 as the handoff."
        },
        {
          "stage": "Line side fills values",
          "roleLabel": "Line installation (simulated)",
          "tone": "roleB",
          "verifiedFacts": "Port state reports normal and the field test was completed, but the record says only normal, with no value and no timestamp.",
          "openGaps": "Without a value nobody can tell how close the path sits to its limit, and without a time the two records cannot be aligned.",
          "actionAndApproval": "Record the test items, values, time and instrument number, and have the duty lead confirm before this segment is closed."
        },
        {
          "stage": "Both align the timeline",
          "roleLabel": "Dispatch with both trades (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The file lists one replacement, one self-test, one port test and two returns. It records two idle days separately; it gives no duration for any of the listed events.",
          "openGaps": "The two records share no time reference, so nobody can tell whether the outage was continuous or intermittent.",
          "actionAndApproval": "Both sides log against one clock, each signs its own segment, and dispatch decides from the combined record whether a third visit is needed."
        }
      ],
      "recoveryAcceptanceTitle": "When this ticket is genuinely closed",
      "recoveryAcceptanceCriteria": "Review the two segment records on one clock and keep unverified findings open. The fleet ticket owner closes the incident after a logged end-to-end reporting check confirms restoration.",
      "defenseLayerNote": "The depot asset sheet gives both desks the P2 handoff. A segment reviewer signs only that inspection. The fleet ticket owner checks the overall reporting record before closure."
    },
    "payAndCerts": {
      "title": "Pay: two exact occupations, two very different employment tracks",
      "summary": "Both figures describe a single occupation, so the subtraction is legitimate. The employment numbers are where the two trades really diverge.",
      "salaryHeading": "Read the direction as well as the number",
      "salaryBody": "Start with the vehicle side, the smaller occupation. BLS puts the May 2025 median for electronic equipment installers and repairers of motor vehicles (SOC 49-2096) at $48,420, with $35,590 at the 10th percentile, $43,310 at the 25th, $58,500 at the 75th and $70,170 at the 90th. OEWS estimates 8,550 jobs; the separate projection series starts near 8,600, with employment projected to fall 14.5% between 2025 and 2035, with roughly 400 openings a year, including replacement needs.\n\nThe line side is an order of magnitude larger and considerably better paid. Telecommunications line installers and repairers (SOC 49-9052) show a median of $74,330, with $45,310 at the 10th percentile, $54,310 at the 25th, $95,850 at the 75th and $103,680 at the 90th. Employment is 97,720 in the OEWS count against roughly 103,400 on the projection base, with a 3.4% decline and about 8,000 openings a year. The median difference of $25,910 is a genuine two-occupation gap, and it holds up under the distribution: the line side's 75th percentile alone sits above the vehicle side's 90th.\n\nOEWS covers wage and salary employment. It does not report self-employment earnings. A projection reports national change rather than local concentration or contract terms. Use the two distributions to calibrate expectations before checking a written offer’s hourly or per-install rate and paid travel.",
      "certs": [
        {
          "name": "Vehicle side: credentials are proof, not permission",
          "officialScope": "Automotive service credentials in the United States are industry certifications rather than occupational licences. The posting or service agreement specifies whether the employer asks for general certification, manufacturer training or both. California BAR registers covered automotive repair businesses. New York DMV publishes its motor vehicle repair shop registration requirements. Both deal with the business and its covered work; check which rules apply to the specific service and whether the job separately requires a worker credential.",
          "workplaceBoundary": "A certificate does not authorise altering a factory harness or disabling a safety-related function; warranty terms and manufacturer procedures still govern.",
          "verificationTips": "Ask whether the shop requires manufacturer certification, who authorises harness modifications, and how warranty liability is split.",
          "officialLinks": [
            {
              "label": "O*NET electronic equipment installers, motor vehicles",
              "href": "https://www.onetonline.org/link/details/49-2096.00",
              "note": "Installation and repair tasks, tools and preparation level."
            },
            {
              "label": "BLS OEWS tables, May 2025",
              "href": "https://www.bls.gov/oes/tables.htm",
              "note": "Wage and employment figures for this occupation."
            },
            {
              "label": "California BAR Automotive Repair Dealer applications",
              "href": "https://www.bar.ca.gov/apply",
              "note": "State registration requirements and license categories by activity."
            },
            {
              "label": "New York DMV Motor Vehicle Repair Shop Regulations",
              "href": "https://dmv.ny.gov/forms/cr82.pdf",
              "note": "Definitions and registration requirements for covered repair shops."
            }
          ]
        },
        {
          "name": "Line side: safety qualification is the gate",
          "officialScope": "Federal OSHA 29 CFR 1910.268(a) describes covered telecommunications centers and field installations. Construction and certain facilities controlled by electric utilities fall under separate scope rules. Confirm the employer’s workplace and the assigned activity before applying a specific standard.",
          "workplaceBoundary": "Qualification for a work class does not make someone a supervisor; isolation, verification and observer duties follow the employer's written programme.",
          "verificationTips": "Ask which work classes you would be qualified for, who signs the isolation, and how often protective equipment is tested.",
          "officialLinks": [
            {
              "label": "O*NET telecommunications line installers and repairers",
              "href": "https://www.onetonline.org/link/details/49-9052.00",
              "note": "Installation, splicing and testing tasks for the line side."
            },
            {
              "label": "BLS employment projections, Table 1.2",
              "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
              "note": "Projected change and annual openings for both occupations."
            },
            {
              "label": "OSHA telecommunications scope, §1910.268(a)",
              "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.268",
              "note": "Lists typical covered workplaces and specific exclusions."
            }
          ]
        },
        {
          "name": "Both sides: the asset belongs to someone else",
          "officialScope": "The vehicle belongs to a fleet or a customer, and the line and port belong to a carrier. Work proceeds inside an authorisation, and changes need written consent.",
          "workplaceBoundary": "A technical opinion can be offered; the decision rests with the owner or operator. Unauthorised changes create both warranty and liability disputes.",
          "verificationTips": "Ask who approves a modification and who signs acceptance when the job is finished."
        }
      ],
      "interviewChecklistTitle": "Four things to settle before signing",
      "interviewChecklistQuestions": [
        {
          "label": "Who employs you",
          "question": "Is the contract with the shop, a maintenance contractor or the carrier itself?"
        },
        {
          "label": "Dispatch pattern",
          "question": "How many tickets a day, and does travel between sites count as paid time?"
        },
        {
          "label": "Site exposure",
          "question": "What share is outdoor or at-height work, and who supplies protective equipment?"
        },
        {
          "label": "Pay mechanics",
          "question": "Hourly, per installation, or base plus volume, and how is rework compensated?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the skill you want, the site you can take",
      "summary": "The skills column is about which judgement you want to practise. The conditions column is about outdoor work, height and dispatch rhythm. They are not scored together.",
      "skillsHeading": "Four skills that decide the day",
      "skillsOptions": [
        {
          "id": "diagrams",
          "track": "roleA",
          "label": "Read the wiring diagram",
          "summary": "You want to find the pin and the circuit from the documentation instead of probing until something works.",
          "interviewQuestions": [
            "Does the shop keep vehicle wiring data on hand?"
          ]
        },
        {
          "id": "reversible-install",
          "track": "roleA",
          "label": "Install so it can be undone",
          "summary": "You want harness routing and fastening that leaves the vehicle serviceable next time.",
          "interviewQuestions": [
            "How is warranty responsibility split after a modification?"
          ]
        },
        {
          "id": "measure",
          "track": "roleB",
          "label": "Measure and record",
          "summary": "You want numbers, times and instrument IDs in the record, not the word normal.",
          "interviewQuestions": [
            "Which values does acceptance require?"
          ]
        },
        {
          "id": "splice",
          "track": "roleB",
          "label": "Splice it right the first time",
          "summary": "You want to follow the craft standard and accept sampling and rework.",
          "interviewQuestions": [
            "How is splice quality audited?"
          ]
        }
      ],
      "conditionsHeading": "Site conditions you must be able to take",
      "conditionsOptions": [
        {
          "id": "bay",
          "track": "roleA",
          "label": "Long hours in awkward spaces",
          "summary": "Much of the day is spent bent inside a cabin, a trunk or under a dash.",
          "interviewQuestions": [
            "Are lifts and ventilation provided in the bay?"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "Explaining to the owner",
          "summary": "You have to translate a technical finding into something a driver accepts.",
          "interviewQuestions": [
            "Does a service adviser handle customer conversation?"
          ]
        },
        {
          "id": "weather",
          "track": "roleB",
          "label": "Weather as a schedule item",
          "summary": "Rain, heat and cold decide whether the work can proceed.",
          "interviewQuestions": [
            "What are the stop-work rules in bad weather?"
          ]
        },
        {
          "id": "height",
          "track": "roleB",
          "label": "Height and confined spaces",
          "summary": "Poles, ladders and vaults require protection and an observer every time.",
          "interviewQuestions": [
            "How often is protective equipment inspected, and who observes?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about one returned ticket: which record was missing, and how it was completed afterwards."
      ],
      "crossTrackNote": "Cross the columns if you want, but keep them separate. Take one real ticket and decide whether you would rather own the vehicle segment or the line segment.",
      "offlinePrintHint": "Write down the outdoor share and night shifts you can accept, then compare with the dispatch board you are shown."
    },
    "desktopExercise": {
      "sectionTitle": "5 minutes on paper: splitting one offline ticket",
      "summary": "Records only. No vehicle, no cable, no height. Assign the segments, name the missing entries, then state what closes the ticket.",
      "publicLinksHeading": "Public references for this exercise: ",
      "publicLinks": [
        {
          "label": "O*NET 49-2096.00 vehicle electronics tasks",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "Installation, routing and self-test tasks."
        },
        {
          "label": "O*NET 49-9052.00 line installation tasks",
          "href": "https://www.onetonline.org/link/details/49-9052.00",
          "note": "Drop, splice and test tasks."
        },
        {
          "label": "BLS OEWS tables",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "Source of the wage and employment figures above."
        }
      ],
      "factSummaryHeading": "Case facts (paper setting): ",
      "taskA": {
        "title": "Vehicle track: close your segment",
        "instruction": "State what the passed self-test establishes, name the missing records and reviewer, and state what stays open. Identify who may close the ticket and on what evidence."
      },
      "taskB": {
        "title": "Line track: close your segment",
        "instruction": "State why the line status remains open, list the four missing fields and name the reviewer. Identify who may close the ticket and on what evidence."
      },
      "rubricTitle": "Self-check: two segments, two rules",
      "rubricHeading": "Check shared and track-specific criteria",
      "rubricPassRule": "Both shared items and your track item must hold. Treating normal as a conclusion sends the page back.",
      "rubricItems": [
        "Common: give a segment-specific conclusion and mark the event time pending.",
        "Common: name the fleet owner, both segment reviews and positive evidence that end-to-end service was restored.",
        "Vehicle: separate the self-test from gaps and refer to the vehicle lead.",
        "Line: request item, reading, time and instrument ID, and name the network reviewer."
      ],
      "sampleAnswerALabel": "Vehicle sample: ",
      "sampleAnswerA": "The replacement unit passed its own self-test once. This does not rule out a power, harness or antenna fault in the broader vehicle segment. The event time is missing. Request written findings for power, the wiring harness and the antenna, one item at a time. Give the record to the mock vehicle team lead, retaining an open status. The fleet owner still needs both segment reviews and an end-to-end record confirming service is restored.",
      "sampleAnswerBLabel": "Line sample: ",
      "sampleAnswerB": "The port note lacks the test item, numeric reading, time and instrument ID. The field result cannot establish the margin or service status. The network lead must check the completed record against the documented criterion and align timestamps before accepting a change. The event time is pending. The fleet owner still needs both segment reviews and an end-to-end record confirming service is restored.",
      "showPublicLinkNotes": true,
      "factSummary": "Ticket. One fleet vehicle, unit offline; the vehicle side replaced the unit once and passed self-test.\n\nLine side. The mock asset register identifies depot port P2 as this vehicle record’s handoff to the depot’s fixed reporting network. One port test was recorded as normal, with no value or time.\n\nOutcome. Still offline; two returns; two idle days.\n\nRules. Conclusions carry values or item judgements; both sides use one clock; non-reproduction is stated.\n\nMock ticket policy: record the time or mark it missing. A vehicle team lead checks the cabin record. A network lead checks the field record against a documented acceptance criterion. The packet does not supply the threshold, a numeric result or either event timestamp. For the line record request four fields: item, reading, time and instrument ID. The authorized fleet owner alone may close the ticket after both segment reviews and logged end-to-end record confirming service is restored."
    },
    "tools": {
      "title": "Work out which signature is yours",
      "summary": "One signature covers the unit and its installation, the other the path and the port. Choose by the ticket in front of you.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two-role view",
          "tone": "neutral",
          "title": "Fault segments and sign-off",
          "description": "Set the vehicle segment, the line segment and the accepting party side by side.",
          "purposeHint": "Use when two postings both say equipment maintenance and the split is unclear.",
          "ctaLabel": "Compare the two scopes",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action notes",
          "tone": "accent",
          "title": "Conditions checklist before signing",
          "description": "Turn employer, dispatch and site exposure into questions you can ask.",
          "purposeHint": "Use before accepting a shop or contractor offer when the terms feel vague.",
          "ctaLabel": "Write my questions",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Bench or roadside",
          "description": "See whether you lean toward in-vehicle work or field line work.",
          "purposeHint": "Use when you have applied to both and need to pick one path.",
          "ctaLabel": "Find my direction",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Outdoor and dispatch fit",
          "description": "Sort out how much weather, height and unpredictable dispatch you can take.",
          "purposeHint": "Use when line work appeals but the exposure worries you.",
          "ctaLabel": "Check the site fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation files",
      "profileLinks": [
        {
          "label": "Electronic Equipment Installers and Repairers, Motor Vehicles",
          "href": "/en/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        },
        {
          "label": "Telecommunications Line Installers and Repairers",
          "href": "/en/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "order",
        "question": "Does an offline unit go to the vehicle or the line first?",
        "answer": "There is no universal order; it depends on whether the record can separate the segments. A workable routine is for each side to close its own segment with evidence, then let dispatch combine the two records on one clock. A repeat visit alone does not identify the cause. Retain both timelines and mark which findings and approvals remain outstanding."
      },
      {
        "id": "paygap",
        "question": "How should I compare vehicle and line-work offers?",
        "answer": "Compare guaranteed base pay, overtime rules, call-out or travel allowances and actual paid hours at the same location and level. Ask what changes the rate: broader acceptance or supervisory duties, training, or a different shift assignment. Check whether the vehicle role only installs accessories or also owns diagnosis, and whether the line role owns acceptance or only records measurements. The published occupational distribution does not identify the causes of any dollar difference. Multiply the guaranteed paid hours per year by the written rate, then add guaranteed differentials. Show any conditional amounts on separate lines."
      },
      {
        "id": "credentials",
        "question": "Do I need a licence for either trade?",
        "answer": "Check who performs which activity. California’s Bureau of Automotive Repair distinguishes dealer registration from individual Smog Check and vehicle safety inspection licenses. It lists an exemption from dealer registration when a fleet owner repairs only its own fleet. On the line side, OSHA’s telecommunications standard covers the work defined in its scope. Its exclusions include construction and work performed by workers whose primary training and experience qualify them for the relevant electric utility work. Check the assigned site and work category before judging training or licensing requirements."
      },
      {
        "id": "decline",
        "question": "Is the vehicle electronics trade shrinking?",
        "answer": "BLS projects a 14.5% decline from 2025 to 2035 on a base of about 8,600 jobs, while the projections table still reports about 400 openings a year. That figure is projected openings, not net job growth. Read the local market instead of the national percentage."
      },
      {
        "id": "safety",
        "question": "What are the actual safety risks?",
        "answer": "Ask who reviews each site record and verifies the type of work. The employer assigns the vehicle-side supervisor. The telecom supervisor should identify the safety rules that apply on that site, including whether the task falls under telecommunications operations, construction or electric utility work. This comparison uses paperwork only."
      },
      {
        "id": "software",
        "question": "Can diagnostic software replace the technician?",
        "answer": "A shop-approved tool can help find the applicable reference and draft a ticket summary. A technician verifies any suggestion against the approved record before relying on it. It cannot confirm a connection, verify a link meets acceptance, or close a ticket. Those require someone on site who signs the record."
      }
    ],
    "sourceGroups": [
      {
        "id": "us-measures",
        "title": "The two occupation series",
        "links": [
          {
            "label": "BLS OEWS tables, May 2025",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Medians and percentiles for both occupations, covering employees rather than contractors paid per job."
          },
          {
            "label": "BLS percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "Used to compare how wide the two distributions are."
          },
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Decline and replacement openings for both occupations."
          }
        ]
      },
      {
        "id": "us-tasks",
        "title": "Task profiles and safety frame",
        "links": [
          {
            "label": "O*NET vehicle electronics installers and repairers",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "Installation, routing and self-test tasks."
          },
          {
            "label": "O*NET telecommunications line installers and repairers",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "Drop, splice and acceptance testing tasks."
          }
        ]
      },
      {
        "id": "interest",
        "title": "Interest codes used above",
        "links": [
          {
            "label": "O*NET interest type file, version 31.0",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of RCI and RC; different lengths are not a ranking."
          }
        ]
      },
      {
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Vehicle electronics installation national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/49-2096.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          }
        ]
      },
      {
        "id": "us-vehicle-line-work-cases",
        "title": "Vehicle and outside-plant job examples",
        "links": [
          {
            "label": "Best Buy California vehicle installation posting",
            "href": "https://sjobs.brassring.com/TGnewUI/Search/home/HomeWithPreLoad?PageType=JobDetails&jobid=3774061&partnerid=25632&siteid=5649",
            "note": "Employer example covering a vehicle installation bay and model compatibility."
          },
          {
            "label": "Jefferson Telecom Iowa outside plant technician description",
            "href": "https://www.jeffersontelecom.com/wp-content/uploads/2024/05/Outside-Plant-Technician-Job-Description.pdf",
            "note": "Pages 1–2 cover plant records, installation, service and location work at this employer."
          }
        ]
      }
    ]
  },
  {
    "pairId": "electronic-equipment-installers-and-repairers-motor-vehicles-vs-telecommunications-line-installers-and-repairers",
    "locale": "zh-TW",
    "title": "汽車電裝安裝與維修 vs 電信線路裝修：車隊站點回傳中斷，先查車機還是固定接入",
    "shortTitle": "車內查修 vs 線路接續",
    "description": "車隊單同時有車機離線及場站埠測紀錄時，先核資產表是否把車機和固定接入點列在同一條交接鏈。汽車電裝端核車內設備與配線，電信線路端查指定的場站線路。行動無線服務另有負責窗口。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "車隊單同時有車機離線及場站埠測紀錄時，先核資產表是否把車機和固定接入點列在同一條交接鏈。汽車電裝端核車內設備與配線，電信線路端查指定的場站線路。行動無線服務另有負責窗口。",
      "roleA": {
        "badgeTitle": "汽車電裝安裝與維修技師",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "職缺名稱可見汽車電子技師、車機安裝、行車記錄器安裝、車用音響改裝、電動車電控維修。安裝與維修兩類，工具與交付物不同。",
        "keywords": "拆裝與固定、供電與接地、功能自檢、故障碼"
      },
      "roleB": {
        "badgeTitle": "電信線路裝修人員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "職缺名稱可見線路裝修、寬頻裝機、光纜接續、接取網路維護、外線技術員。裝機與幹線維護的工作環境差很多。",
        "keywords": "外線接入、成端與接續、鏈路測試、開通紀錄"
      },
      "interviewBoundaryTitle": "面談問清三件事：故障誰分段、作業誰核可、測試誰簽",
      "interviewBoundaryQuestions": [
        "工單寫「車機離線」時，這張先派車內還是先派線路？誰決定順序？",
        "需要動到線路或高處作業時，由誰核可、誰在場監護？",
        "測試結果由誰記錄、由誰簽開通？我能不能自行判定「已恢復」？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCI 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "車載和電信線路何時可以交班",
      "summary": "先分清兩段的範圍、交件紀錄及核定人，再對照時點。",
      "ariaLabel": "車機檢修流程與電信線路裝修流程的分工與交接",
      "leftZoneTitle": "車內這一端",
      "leftSteps": [
        {
          "title": "車載工作範圍",
          "detail": "工單標示車型、裝置及回報現象。"
        },
        {
          "title": "車載權責",
          "detail": "有權技術人員負責車側工作及內容紀錄。"
        },
        {
          "title": "交車依據",
          "detail": "服務權責人依紀錄確認是否能交車，並保留未重現事項。"
        }
      ],
      "centerZoneTitle": "同一張工單：裝置狀態與鏈路狀態",
      "upperBridge": {
        "title": "線路結論回車載端",
        "line1": "鏈路測試值與埠狀態",
        "line2": "沿用同一時間基準，分段驗收"
      },
      "lowerBridge": {
        "title": "車內證據交線路端",
        "line1": "自檢與車內紀錄",
        "line2": "共用時間基準，缺時待查"
      },
      "rightZoneTitle": "線路這一端",
      "rightSteps": [
        {
          "title": "電信工作範圍",
          "detail": "先核這台車和場站固定接點的資產紀錄。本題指定 P2。行動無線通訊的故障另找服務端。"
        },
        {
          "title": "外勤權責",
          "detail": "受派班組負責現場交件與異常紀錄。"
        },
        {
          "title": "線路驗收",
          "detail": "網路權責人根據驗收紀錄決定開通或退件。"
        }
      ]
    },
    "matrix": {
      "title": "都在修「不通」，一個在車內，一個在線路",
      "summary": "七列對照：責任段落、工具與依據、交付、出錯代價、作業環境、入行與越界。後兩列收合。",
      "roleAColumn": "車內電裝",
      "roleBColumn": "線路裝修",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "segment",
          "dimension": "對哪一段負責",
          "roleA": "這台車上的裝置是否裝對、供電與訊號是否正常。",
          "roleB": "這段鏈路是否通、埠與線路是否達到驗收值。",
          "defaultVisible": true
        },
        {
          "id": "instruments",
          "dimension": "工具與判斷依據",
          "roleA": "電表、診斷儀、車型線路資料與裝置說明書。",
          "roleB": "光功率計、測線儀、埠資料與線路圖資。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什麼",
          "roleA": "一台功能恢復、紀錄完整的車。",
          "roleB": "一段測試達標、可開通的鏈路。",
          "defaultVisible": true
        },
        {
          "id": "cost",
          "dimension": "做錯的代價",
          "roleA": "接錯線或固定不當，可能燒壞裝置、影響其他電控功能。",
          "roleB": "接續或成端不合格，會造成整段中斷與反覆重做。",
          "defaultVisible": true
        },
        {
          "id": "site",
          "dimension": "作業環境",
          "roleA": "保修廠或停車場，多在室內，偶有露天與地溝作業。",
          "roleB": "固定線路側看被指派的站點、埠位及驗收紀錄。車載無線服務和一般汽車機械維修另分權責。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行門檻",
          "roleA": "看會不會讀線路資料、能不能獨立完成一次拆裝並自檢。",
          "roleB": "看有沒有該作業類別的資格、會不會測試並判讀數值。",
          "defaultVisible": false
        },
        {
          "id": "line-cross",
          "dimension": "最容易越界的一步",
          "roleA": "未隔離電源就拆裝，或擅自改動原車配線。",
          "roleB": "未確認隔離、沒有監護就上桿或進人孔作業。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一張「車機離線」工單，被退回兩次",
      "summary": "紙面情境：車隊一台營業車車機離線。車內端檢查後更換車機並完成自檢，離線仍未恢復；線路端到場測試後認為埠正常。工單在兩邊各退回一次，車輛停駛第二天。",
      "triggerLabel": "這張該誰繼續跟：",
      "triggerBody": "車內工單寫「自檢通過、供電正常」，沒有數值或簽核，也沒有天線與配線結果。線路工單寫「埠正常」，缺測值與時間。兩段都交調度保留待查。",
      "triggerCaveat": "車型、裝置與測試結果皆為紙面設定，只用來練習工單判讀與責任交接，不對應任何真實車輛或線路，也不描述配線、登高或帶電作業步驟。",
      "rows": [
        {
          "stage": "車內端先補紀錄",
          "roleLabel": "車內電裝（模擬）",
          "tone": "roleA",
          "verifiedFacts": "紀錄只確認車機已更換且自檢通過一次。供電、天線及配線均無可複核的數值。",
          "openGaps": "缺供電、天線及配線結果，也沒有說明更換前是否重現離線。",
          "actionAndApproval": "將更換前現象、供電、天線、配線、自檢結果及時間逐項記清，註明離線有無重現。車內組長複核；場站交接埠依模擬資產表標為 P2。"
        },
        {
          "stage": "線路端補數值",
          "roleLabel": "線路裝修（模擬）",
          "tone": "roleB",
          "verifiedFacts": "埠狀態顯示正常，現場測試已完成，但紀錄只寫「正常」，沒有數值與測試時間。",
          "openGaps": "沒有數值就無法判斷是否接近臨界；測試時間缺失，無法與車內側的更換時間對齊。",
          "actionAndApproval": "補記測試項目、數值、時間與儀表編號，交值班負責人確認後本段才可驗收。"
        },
        {
          "stage": "兩邊對齊時間軸",
          "roleLabel": "調度與兩端（模擬）",
          "tone": "roleA",
          "verifiedFacts": "紀錄列一次換件、一次自檢、一次埠測及兩次退回。另記停駛兩天；未提供各項事件的持續時間。",
          "openGaps": "兩份紀錄沒有共用時間基準，無法判斷離線是持續存在還是間歇出現。",
          "actionAndApproval": "兩端統一以同一時間基準記錄，先各自簽具本段結論，再由調度合併判斷是否需要第三次派工。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這張處理完",
      "recoveryAcceptanceCriteria": "依共用時間基準分段複核，證據不齊仍列待查。等回傳恢復的端到端紀錄齊全，由題內車隊工單權責人簽結。",
      "defenseLayerNote": "車側與線路端各簽本段。場站 P2 依資產表定位；整體回傳須由車隊工單權責人另複核。"
    },
    "payAndCerts": {
      "title": "薪資：臺灣看合併職類，美國有兩個單列職業",
      "summary": "臺灣合併職類只作背景。美國同次調查有兩職的單列數字，可比較分位並核各自的就業口徑。",
      "salaryHeading": "先確認這組數字屬於誰",
      "salaryBody": "勞動部表 3 的「電力、電子、資通訊設備裝修人員（含水電工）」為合併職類，114 年 7 月平均經常性月薪為新臺幣 42,990 元，113 年平均全年所得 65.2 萬元。表 8「機電、管道及其他建築設備安裝業」子欄的同職類為 40,768 元與 52.2 萬元。兩表同屬全時受僱員工調查，未單列固定電信線路或車內電裝薪資，不能從合併數值推算兩職差額。\n\n車用電裝端可分保底月薪、工時與計件，正職、派駐和承攬要分開。問清配發工單包含哪些車型、返工是否計入、回報和驗收時間由誰負責。補件或複核責任較重的職缺，對照聘書所列職等、授權範圍和相關給付，先辨清是否只做安裝或也要收尾。\n\n固定線路端先看日班或輪班、待命區域、到場時間、夜間或假日給付，不能只比較人力銀行上的月薪。用同地同職等的保證年額除可確認的工時，再把輪班津貼、交通報支、分紅、未保證加班和承攬成本另列。兩張職類表都無法替代這一步。",
      "certs": [
        {
          "name": "車內側：法定汽車修護與職務要求",
          "officialScope": "《公路法》第 61-1 條第 3 項規定，修護汽車須由持汽車修護技工執照或乙級以上汽車修護技術士證的人員執行。",
          "workplaceBoundary": "先核對職缺是安裝周邊，還是涉及汽車修護。進入法定修護範圍須符合前述資格。車廠授權與保固責任另外查。",
          "verificationTips": "查工作內容是否屬汽車修護、由誰承作、是否持有對應證照，以及保固責任。",
          "officialLinks": [
            {
              "label": "全國法規資料庫｜公路法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0040001",
              "note": "第 61-1 條第 3 項列修護汽車的人員資格。"
            }
          ]
        },
        {
          "name": "線路側：危害防護與現場授權",
          "officialScope": "職業安全衛生法第 6 條要求雇主提供必要設備及措施，以防墜落、感電等危害。應查實際作業類型及其適用規定。",
          "workplaceBoundary": "現場派工、監護及簽收依實際權責安排。第 6 條本身未規定所有線路裝修人員都須取得同一證照。",
          "verificationTips": "問清作業類別、雇主訓練、現場防護與監護安排。",
          "officialLinks": [
            {
              "label": "職業安全衛生法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0060001",
              "note": "第 6 條為雇主一般危害防護義務，並非職業證照規定。"
            }
          ]
        },
        {
          "name": "兩端共用的限制：車與線路都不屬於你",
          "officialScope": "車輛屬車隊或客戶，線路與埠屬電信事業；作業須在授權範圍內進行，改動前應取得書面同意。",
          "workplaceBoundary": "技術判斷可以提出，處置權在產權方或營運方；擅自改動會同時引發保固與責任爭議。",
          "verificationTips": "問清改動核可走誰、完工由誰驗收簽認。"
        }
      ],
      "interviewChecklistTitle": "簽約前問四句",
      "interviewChecklistQuestions": [
        {
          "label": "簽約主體",
          "question": "勞動契約跟誰簽？保修廠、承攬商還是電信事業本身？"
        },
        {
          "label": "派工方式",
          "question": "工單怎麼派？一天幾件？跨區移動算不算工時？"
        },
        {
          "label": "作業條件",
          "question": "戶外與高處作業占多少？防護具由誰提供與檢驗？"
        },
        {
          "label": "計酬結構",
          "question": "底薪加計件，還是純計件？重做怎麼算？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的手藝，與能接受的現場",
      "summary": "技能欄看你想練哪一種判斷；條件欄看你受不受得了戶外、高處與派工節奏。兩欄不合併計分。",
      "skillsHeading": "先看這四項手藝",
      "skillsOptions": [
        {
          "id": "diagram",
          "track": "roleA",
          "label": "讀懂線路資料",
          "summary": "願意依車型資料找接腳與迴路，而不是靠試誤接線。",
          "interviewQuestions": [
            "廠內有車型線路資料庫嗎？"
          ]
        },
        {
          "id": "reversible",
          "track": "roleA",
          "label": "把安裝做到可復原",
          "summary": "願意依規範固定配線、保留原車狀態，讓下次拆裝不返工。",
          "interviewQuestions": [
            "改裝後的保固責任怎麼劃？"
          ]
        },
        {
          "id": "measure",
          "track": "roleB",
          "label": "把測試值測準",
          "summary": "願意記錄數值、時間與儀表編號，而不是只寫「正常」。",
          "interviewQuestions": [
            "驗收要記錄哪幾項數值？"
          ]
        },
        {
          "id": "splice",
          "track": "roleB",
          "label": "把接續做到一次通過",
          "summary": "願意依工法處理端面與接續，接受抽驗與重做。",
          "interviewQuestions": [
            "接續合格率怎麼考核？"
          ]
        }
      ],
      "conditionsHeading": "現場條件你能接受到哪裡",
      "conditionsOptions": [
        {
          "id": "bay",
          "track": "roleA",
          "label": "車內長時間彎腰",
          "summary": "部分車內安裝位置的工作空間有限，面談可問哪些工位需要長時間維持同一姿勢。",
          "interviewQuestions": [
            "工位有頂車機與通風嗎？"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "向車主說明故障",
          "summary": "要把技術判斷講成對方聽得懂的話，還要面對質疑。",
          "interviewQuestions": [
            "服務顧問會不會代為溝通？"
          ]
        },
        {
          "id": "weather",
          "track": "roleB",
          "label": "戶外與天候",
          "summary": "風吹日曬雨淋都要出工，作業窗口受天候影響。",
          "interviewQuestions": [
            "雨天怎麼安排？有沒有停工規定？"
          ]
        },
        {
          "id": "height",
          "track": "roleB",
          "label": "高處與人孔",
          "summary": "需要上桿、進人孔或爬梯，作業前要確認防護與監護到位。",
          "interviewQuestions": [
            "防護具多久檢驗一次？監護怎麼安排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "請對方講一次工單被退回的經驗：缺了哪一項紀錄、最後怎麼補齊？"
      ],
      "crossTrackNote": "兩欄可以交叉勾，但不要合著算。拿一張真實工單走一遍：你更願意查車內那一段，還是查線路那一段。",
      "offlinePrintHint": "列印後寫下你能接受的戶外作業比例與每月夜班數，面談時對照對方的派工表。"
    },
    "desktopExercise": {
      "sectionTitle": "5分鐘紙面判讀：一張離線工單怎麼拆",
      "summary": "只看紙面紀錄，不動車、不動線、不登高。先分段，再判缺哪一項，最後寫整案結案條件。",
      "publicLinksHeading": "可對照的公開資料：",
      "publicLinks": [
        {
          "label": "O*NET 49-2096.00 車機安裝維修任務",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "拆裝、固定與功能自檢的任務來源。"
        },
        {
          "label": "O*NET 49-9052.00 電信線路裝修任務",
          "href": "https://www.onetonline.org/link/details/49-9052.00",
          "note": "接入、接續與測試的任務來源。"
        },
        {
          "label": "勞動部職類別薪資調查",
          "href": "https://pswst.mol.gov.tw/PSDN/",
          "note": "查這兩個職務對應職類的薪資；本頁未取得數值。"
        }
      ],
      "factSummaryHeading": "題面材料（紙面設定）：",
      "taskA": {
        "title": "車內軌 · 補本段結論",
        "instruction": "寫可確認的自檢範圍、缺少的紀錄、複核窗口及待查狀態。兩軌均寫誰可結案及其依據。"
      },
      "taskB": {
        "title": "線路軌 · 補測試值",
        "instruction": "寫目前能下的結論、四個缺失欄位、應交的複核窗口。兩軌均寫誰可結案及其依據。"
      },
      "rubricTitle": "自查：兩個段落加兩條規則",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "rubricPassRule": "兩條共用項與本軌那一條都成立才算完成；把「正常」當成結論，本頁退回。",
      "rubricItems": [
        "共用｜各下本段結論，缺的時點列待查。",
        "共用｜車隊授權負責人核兩段複核及服務恢復；只有失敗紀錄不能結案。",
        "車載｜分開自檢與周邊缺件，交車載組長。",
        "線路｜補項目、讀值、時間和儀器編號，交線路權責人。"
      ],
      "sampleAnswerALabel": "車內軌樣答：",
      "sampleAnswerA": "換上的車機只有自檢一次通過，不足以排除供電、配線或天線問題。事件時點明列待查，請補供電、配線與天線的逐項書面檢查結果。交車載組長複核；離線仍未解決。一段自檢紀錄不能核可整張工單。整案仍待車隊授權負責人核兩段複核及證明服務已恢復的端到端回傳紀錄。",
      "sampleAnswerBLabel": "線路軌樣答：",
      "sampleAnswerB": "線路只寫埠正常，欠缺測試項目、數值、時間和儀器編號。由線路權責人核對書面驗收條件和共同時基，完整前仍列待查。 事件時間待查。本段驗收不等於整案結案。整案仍待車隊授權負責人核兩段複核及證明服務已恢復的端到端回傳紀錄。",
      "showPublicLinkNotes": true,
      "factSummary": "工單。 營業車 1 台，車機離線；車內端已更換車機 1 次，自檢通過。\n\n線路側。 模擬資產表列場站 P2 為這輛車紀錄轉入場站固定回傳網路的交接埠。埠測只做過一次，紀錄寫「埠正常」，沒有讀值與時間。\n\n結果。 離線未恢復；工單退回 2 次；車輛停駛 2 天。\n\n規則。 結論須帶數值或逐項判定；兩段共用同一時間基準；未重現須寫明。\n\n模擬工單規定：時間缺就留待查；車載組長複核車側紀錄，線路權責人依書面驗收條件確認。題面未給合格標準、讀值或事件時間。線路端須補項目、讀值、時間和儀器編號四欄。 車隊授權負責人須收到兩段複核及證明服務已恢復的端到端回傳紀錄才可結案。"
    },
    "tools": {
      "title": "先確認你要簽哪一段",
      "summary": "一個簽名保的是車內裝置與安裝，一個簽名保的是鏈路與埠。四個入口依你手上的工單挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "故障分段與簽認權",
          "description": "把車內段、線路段與驗收人並排看。",
          "purposeHint": "兩張工單都寫「負責設備維護」，看不出分段時用。",
          "ctaLabel": "並排核兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "到職前的條件核對",
          "description": "把簽約主體、派工方式與作業條件寫成問題。",
          "purposeHint": "準備進保修廠或承攬商，怕條件與說明不符時用。",
          "ctaLabel": "寫進提問頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "動手方向的偏好",
          "description": "看你更願意在車內拆裝，還是更願意跑外線現場。",
          "purposeHint": "兩類職缺都投過、想先定一條時用。",
          "ctaLabel": "測興趣方向",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "戶外與派工適應",
          "description": "梳理你對天候、高處與臨時派單的接受度。",
          "purposeHint": "想進裝修職缺，但不確定受不受得了戶外時用。",
          "ctaLabel": "核現場條件",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "汽車電裝安裝與維修技師",
          "href": "/zh-TW/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        },
        {
          "label": "電信線路裝修人員",
          "href": "/zh-TW/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-first",
        "question": "車機離線，先派車內還是先派線路？",
        "answer": "調度先把兩段工單的時間對齊，再逐一列已核對紀錄、缺漏項及複核人。少了原始測值或簽核的區段維持待查。"
      },
      {
        "id": "tw-pay",
        "question": "臺灣這兩個職務的薪水差多少？",
        "answer": "先拆固定月薪、計件、加班與出差津貼，再看書面給付條件。車內電裝可查能否獨立交車、處理返工是否列入升等；線路裝修可查驗收文件、帶班和值勤責任是否反映在職等。留意只有搬件或輸入工單、沒有練交件或複核的職缺。以同地同職等比全年保底收入，另外列加班、待命與自付交通工具成本，再決定哪份聘書較合適。"
      },
      {
        "id": "credential",
        "question": "這兩行需要證照嗎？",
        "answer": "先核車內電裝的工作範圍。若屬《公路法》規範的汽車修護，須由持修護技工執照或乙級以上汽車修護技術士證的人員承作。線路側按實際作業核對防墜、感電等防護和現場授權；雇主的一般防護義務不能當作一張通用證照。\n\n對照近期徵才，台灣就業通的車用影音職缺把車輛設備安裝與功能診斷列在同一份工作。中華電信線路建設與維運簡章則列出光纜佈放、接續與測試等外勤工作。問雇主是交車前的功能確認，還是外線的區段交件，也查交通與值勤怎麼算。兩份簡章只說明個案安排。"
      },
      {
        "id": "shrink",
        "question": "車內電裝的職務是不是在萎縮？",
        "answer": "美國資料顯示該職業 2025 至 2035 年減少約 14.5%，總量約 8,600 人，預估每年平均仍有約 400 個職缺。這是推估職缺數，和淨增加職位數是兩回事。臺灣沒有同口徑推估，本頁不給趨勢判斷。"
      },
      {
        "id": "safety",
        "question": "這類工作最該注意什麼？",
        "answer": "兩端風險點不同。車內側在先隔離電源、固定與配線改動，做錯會影響其他電控功能；線路側在隔離確認、驗電、防護與監護，屬高風險作業。具體作業步驟依單位規程與訓練要求執行，本頁只討論紀錄與責任分工。"
      },
      {
        "id": "software",
        "question": "診斷軟體能取代人判斷嗎？",
        "answer": "可用公司核可的軟體查資料並起草工單。技師仍要對照核准的紀錄，簽認檢查結果、保留待查事項；具結案權責的人員再依交件核准。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查動態查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "查表 3 與行業別表；本頁未取得兩職的職類數值。"
          },
          {
            "label": "主計總處薪情平臺",
            "href": "https://earnings.dgbas.gov.tw/query_payroll.aspx",
            "note": "交叉核對職類、行業與期間。"
          },
          {
            "label": "台灣就業通薪資行情",
            "href": "https://yoursalary.taiwanjobs.gov.tw/",
            "note": "職缺樣本僅證明該職務安排存在，不等於全體行情。"
          }
        ]
      },
      {
        "id": "tw-safety",
        "title": "技能檢定與作業安全",
        "links": [
          {
            "label": "勞動部技能檢定中心",
            "href": "https://www.wdasec.gov.tw/",
            "note": "汽車修護等職類的級別、規範與當年度開辦情形。"
          },
          {
            "label": "職業安全衛生法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0060001",
            "note": "第 6 條為雇主一般危害防護義務，並非職業證照規定。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任務與興趣檔案",
        "links": [
          {
            "label": "O*NET OnLine｜49-2096.00 車機安裝維修",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "拆裝、固定與功能自檢的任務來源。"
          },
          {
            "label": "O*NET OnLine｜49-9052.00 電信線路裝修",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "接入、接續與測試的任務來源。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職 RCI 與 RC 的來源；位數不同不可逐位比較。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美國兩個精確職業的數據",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，僅涵蓋受僱人員。"
          },
          {
            "label": "BLS｜OEWS 分位數說明",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "五檔分位的定義，用於比較兩組分布寬度。"
          },
          {
            "label": "BLS｜職業就業推估表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025 至 2035 年變化與年均空缺。"
          }
        ]
      },
      {
        "id": "fixed-telecom-psdn",
        "title": "臺灣線路裝修薪資原表",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "查電力、電子、資通訊設備裝修人員（含水電工）合併列。"
          },
          {
            "label": "勞動部｜職類別薪資調查表 8",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435008.ods",
            "note": "查機電、管道及其他建築設備安裝業子欄的同一合併職類。"
          }
        ]
      },
      {
        "id": "employer-and-work-products",
        "title": "臺灣車內電裝與固定外線職缺",
        "links": [
          {
            "label": "台灣就業通：汽車影音安裝與設備診斷",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=53673&HIRE_ID=14672337&R2=11",
            "note": "雇主發布的車內影音安裝、功能診斷及設備升級工作。"
          },
          {
            "label": "中華電信：115 年遴選簡章，電信線路建設與維運",
            "href": "https://www.cht.com.tw/home/cht/-/media/web/pdf/recruit-and-training/recruit/2025/115v.pdf",
            "note": "具名雇主的電纜、光纜外勤與考核樣本。"
          },
          {
            "label": "台灣就業通：凱擘外勤維修工程師",
            "href": "https://job.taiwanjobs.gov.tw/internet/index/JobDetail.aspx?EMPLOYER_ID=650949&HIRE_ID=14106065&R2=11",
            "note": "寬頻及有線電視外勤訓練與維運的另一份樣本。"
          }
        ]
      },
      {
        "id": "tw-vehicle-line-work-cases",
        "title": "臺灣汽車電裝與寬頻裝維樣本",
        "links": [
          {
            "label": "台灣就業通｜車麗屋汽車引電技師",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=53673&HIRE_ID=14672337&R2=11",
            "note": "桃園單一雇主的車電、影音、診斷及輪班任務。"
          },
          {
            "label": "台灣就業通｜中嘉寬頻職缺",
            "href": "https://job.taiwanjobs.gov.tw/internet/jobwanted/company_desc2.aspx?EMPLOYER_ID=1081888&jumpArea=TuJobList",
            "note": "讀該公司的住戶端與室外工作、訓練及獨立派工條件。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-marine-engineers-and-naval-architects",
    "locale": "zh",
    "title": "船长、大副与船舶引航员 vs 船舶工程师与船舶总体设计师：同一条船，谁决定能不能开、谁说设备行不行",
    "shortTitle": "航行决定 vs 设备结论",
    "description": "航行岗位记录船怎样走；船舶工程与总体设计分析结构或设备问题。轮机值班记录是工程评估的依据之一。用一份纸面材料判断何时要补证、由谁接手。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "船上异常记录先把发生时间、涉及航段和当班报告对齐。船长、大副与引航员的职责涉及航行和交接，具体权限还要看职务。船舶工程师和总体设计人员可以受委托分析系统或船体问题，提出验证或修改建议。轮机值班及运行签审属于具相应任职与授权的在船人员，不能从工程设计岗位名称推定。",
      "roleA": {
        "badgeTitle": "船长、大副与船舶引航员",
        "riasecLabel": "霍兰德 前三维 RCE",
        "aliases": "招聘里写船长、大副、二副、引航员。远洋、沿海与内河三类航区，证书与航区限制不同。",
        "keywords": "航次计划、航行值班、靠离泊、航海日志"
      },
      "roleB": {
        "badgeTitle": "船舶工程师与船舶总体设计师",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "招聘里写轮机工程师、船舶设计工程师、船体结构工程师、修船主管、设备调试工程师。岸基设计与船上轮机是两条路径。",
        "keywords": "轮机工况、故障判断、修理方案、完工验收"
      },
      "interviewBoundaryTitle": "面谈问清三件事：续航谁定、机损谁判、修完谁验",
      "interviewBoundaryQuestions": [
        "机损报告由谁写、谁签？船长能不能在工程师未出结论前决定续航？",
        "修理由谁出方案、谁审批？坞修与航修的分界写在哪份文件里？",
        "完工验收由谁签？验收不合格时，船能不能开？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCE 与 RIC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一个航次，两套签字",
      "summary": "驾驶台记录实际航行；船舶工程与总体设计人员用图纸及现有记录交技术评估。轮机值班提供参考日志，由相应持证人员负责。",
      "ariaLabel": "船舶航行指挥与轮机工程判断的分工及续航决定节点",
      "leftZoneTitle": "驾驶台这一侧",
      "leftSteps": [
        {
          "title": "定航次与航线",
          "detail": "按租约与气象条件定航线、航速与加油计划，评估受限水域与靠离泊条件"
        },
        {
          "title": "执行与值班",
          "detail": "按航行值班制度操船，遇能见度不良或设备异常时按程序记录并调整"
        },
        {
          "title": "记录与交接",
          "detail": "在航海日志与轮机日志对应时点留痕，异常按报告链上报船东与管理部门"
        }
      ],
      "centerZoneTitle": "同一份记录：航行日志与轮机日志",
      "upperBridge": {
        "title": "设备结论上行",
        "line1": "可续航或需进坞的判定",
        "line2": "限制条件与监测要求"
      },
      "lowerBridge": {
        "title": "航行状况下行",
        "line1": "异常发生的时段与工况",
        "line2": "已采取的减速或改航措施"
      },
      "rightZoneTitle": "船舶工程与总体设计",
      "rightSteps": [
        {
          "title": "整理工程输入",
          "detail": "查船体图、设备资料、航海日志和轮机值班记录；把缺项标入技术说明。"
        },
        {
          "title": "编写设计或维修评估",
          "detail": "列影响的系统、检验范围与需授权的结论，交设计或船管责任人评审。"
        },
        {
          "title": "记录试验和未决项目",
          "detail": "按项目批准的标准核试验报告与遗留条件。实际船上值班与运行批准按船方授权办理。"
        }
      ]
    },
    "matrix": {
      "title": "同一条船，一个管怎么开，一个管撑不撑得住",
      "summary": "八行对照：责任对象、依据、交付、后果、节奏、入行、越界与协作。后三行收起来，点开才显示。",
      "roleAColumn": "甲板与航行",
      "roleBColumn": "船舶工程",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "owns",
          "dimension": "对什么负责",
          "roleA": "这一趟能不能开、怎么开、记录是否完整。",
          "roleB": "以图纸、建造或试验资料评估船体和系统方案；在船设备状态记录由轮机岗位确认。",
          "defaultVisible": true
        },
        {
          "id": "basis",
          "dimension": "判断依据",
          "roleA": "航次计划、气象与水文资料、值班记录、港口规定。",
          "roleB": "设计图、计算依据、试验记录与适用船级规则；引用轮机日志时明示谁记录和确认。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什么",
          "roleA": "一个按计划完成、记录可查的航次。",
          "roleB": "设计改动说明、计算或试验报告，列结论适用条件。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出错先伤到谁",
          "roleA": "判断失当会直接威胁船上人员与货物安全。",
          "roleB": "工程建议不覆盖当班设备放行，实际运行记录另由船上轮机值班人员核对。",
          "defaultVisible": true
        },
        {
          "id": "tempo",
          "dimension": "作息结构",
          "roleA": "航行值班按班次轮转，靠离泊集中在一段时间内高强度。",
          "roleB": "岸上设计按项目审查；修造船还要协调船厂、检验与交付时间。轮机值班是相邻职业。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行门槛",
          "roleA": "看适任证书的航区与等级、值班资历与航区经验。",
          "roleB": "看工程教育及船舶设计、评估或试验经历；签章另查用途和所在地规定。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "在设备异常未定论时凭经验决定续航，不留书面依据。",
          "roleB": "把岸上工程评估当成当班设备状态或续航批准。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "协作最常卡的地方",
          "roleA": "机舱给的结论只有「可运行」，没有工况限制。",
          "roleB": "甲板和轮机记录对不上时，岸上只能按已证实条件作评估。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "五个航段，三段报警，两段无报警记录",
      "summary": "纸面情境：一段沿海航次分五个航段。主机冷却水温度在其中三段出现报警，船长按程序减速并记录；另外两段无报警记录。船上申请续航至目的港再检修，机务要求就近进坞。",
      "triggerLabel": "这段船能不能继续开：",
      "triggerBody": "轮机日志记了报警次数与处理动作，但没有记录当时的负荷与海况；航海日志记了减速时段，但没写与轮机日志的对应编号。两边都在等对方补一句「可以开」。",
      "triggerCaveat": "航段数、报警次数与处理动作均为纸面设定，只用于练习记录判读与责任交接，不对应任何真实船舶或航次，也不提供任何操船、检修或应急操作步骤。",
      "rows": [
        {
          "stage": "甲板侧补对应",
          "roleLabel": "甲板与航行（模拟）",
          "tone": "roleA",
          "verifiedFacts": "五个航段中三段报警、两段无报警记录；船长已按程序减速，减速时段记入航海日志。",
          "openGaps": "减速时段与轮机报警时点未编号对应，无法确认减速是否覆盖了全部报警段。",
          "actionAndApproval": "按航段编号把两边记录对齐，注明每段的航速与海况，由船长签字确认后交机务。"
        },
        {
          "stage": "工程侧出结论",
          "roleLabel": "岸上机务评估（模拟）",
          "tone": "roleB",
          "verifiedFacts": "轮机记录中五个航段有三段记报警；负荷数据缺失，没有证据说明温度随负荷变化。",
          "openGaps": "缺当时的负荷数据与海水温度，无法区分故障与工况。",
          "actionAndApproval": "机务负责人签发书面技术评估，列所用记录、缺失参数及评估限制。船长按实际职责决定航行，紧急处置由船方依规办理。"
        },
        {
          "stage": "分开评估和决定",
          "roleLabel": "船长与机务会签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "三段报警、两段无报警记录，合计五段；已完成的减速覆盖其中两段，剩一段未覆盖。",
          "openGaps": "未覆盖那一段的原因没有记录；备件与坞期也未确认。",
          "actionAndApproval": "登记缺处置的航段并交有权人员补核，待机务评估后由船长作航行决定；缺件只表示不能据此给出正常放行结论。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这个航次处理干净",
      "recoveryAcceptanceCriteria": "航段编号、报警记录和处置时点能交叉核查，未有记录的事项保留待核。机务交技术报告，由船长在常态流程下记录航行决定；引航员和轮机值班分别履行相应职责。",
      "defenseLayerNote": "岸上工程团队交设计及状态评估；轮机值班人员确认本班记录，船长在航行职责范围内作决定。"
    },
    "payAndCerts": {
      "title": "薪酬：中国侧是两个门类，美国侧两个精确职业可以相减",
      "summary": "两个职业在国内分属不同行业门类，相减只能读作行业差；美国侧两边都是精确职业，差额可用，但要说明统计口径与行业列的差别。",
      "salaryHeading": "两组数字各覆盖谁",
      "salaryBody": "中国大陆这一侧，甲板岗归在「交通运输、仓储和邮政业」：2025 年城镇非私营单位 133,981 元、私营 73,133 元。工程岗归在「科学研究和技术服务业」：非私营 182,064 元、私营 83,560 元。相减得到的 48,083 元（非私营）是两个门类的差，不是「工程师比船长多赚四万八」。这里还有一个更容易被忽略的问题：造船厂与修船厂的轮机、船体岗位若登记在制造业，本页引用的科研门类数字就不适用，须换制造业表核对。\n\n中国大陆海勤岗位先对齐航区、船型和船上职务。问基本薪按月还是按航次发、在船和休假时间各怎样计薪、伙食和交通是否报销。船舶指挥、航行值班与协助靠泊的职位在资格和责任上不同，不能合并成一个报价。若津贴随航区变化，逐份列出触发条件。\n\n岸上工程岗把研发、船厂设计和驻场监造分开。问固定年额与项目节点奖、驻场补贴、加班和差旅的书面标准，以及图纸、交件和质量复核属于哪一级职等。先把同城或同基地、同等级和同工时的保证收入换成同一周期。住宿与出差报销单列，避免把跨地区费用当成工资。",
      "certs": [
        {
          "name": "甲板侧：适任证书与航区等级",
          "officialScope": "船长、大副与值班船副须持有主管机关核发的船员适任证书，证书标明职务、航区与船舶等级；引航员另按引航管理规定取得资格。",
          "workplaceBoundary": "持证只说明具备该职务资格，能否实际任职还取决于公司聘用、体检与船上资历；证书的航区与吨位限制不能跨用。",
          "verificationTips": "问清证书的职务与航区、有效期、体检要求，以及公司是否安排熟悉航段。",
          "officialLinks": [
            {
              "label": "交通运输部｜海船船员适任考试和发证规则",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202607/t20260715_4209687.html",
              "note": "现行规则列证书内容、航区、船员职务与发证管理。"
            }
          ]
        },
        {
          "name": "工程侧：设计交件与图纸送审",
          "officialScope": "适用《内河船舶检验规则》的新建或重大改建项目，由所有人或经营人向船舶检验机构提出书面申请，开工前提交图纸资料审查。船舶检验机构负责审查，图纸获批后方可开工。法定检验与船级检验分别核对。",
          "workplaceBoundary": "设计人员按岗位准备图纸和技术说明。单位授权决定谁代表申请单位送审，船舶检验机构按适用规则审查并签发结果。已批准图纸涉及原则性修改时，由申请单位将修改部分重新送审。",
          "verificationTips": "核对船型、航区与适用规则，再区分本单位内部审核、申请人提交和检验机构审批。",
          "officialLinks": [
            {
              "label": "中国海事局《内河船舶检验规则》（2024）",
              "href": "https://www.msa.gov.cn/public/documents/document/mduy/mzu1/~edisp/20240415052355066.pdf",
              "note": "总则第 1.1.2 条及建造检验第 3.2–3.3 节对照适用范围、书面申请、审图和原则性修改。"
            },
            {
              "label": "常州市交通运输局：内河船舶建造检验及审图规则解读",
              "href": "https://jtj.changzhou.gov.cn/html/jtj/2024/JIPMJLKI_0708/215930.html",
              "note": "公开文字对照图纸审查环节，以及所有人或经营人向船检机构申请的职责。"
            },
            {
              "label": "江苏海事局：船舶建造送验材料及审图意见书",
              "href": "https://www.js.msa.gov.cn/art/2026/6/23/art_271_1603354.html",
              "note": "事项 18 列重大改建合同、经批准的图纸清单及审图意见书；查取具体机构签发的文件。"
            }
          ]
        },
        {
          "name": "两岗共用的底线：保留原始记录和更正依据",
          "officialScope": "海船航行及轮机记录须真实、及时并妥善保管。特定内河轮机日志规则允许保留原字迹并签名更正；其他记录查实际适用规定。岸上修理记录另按验收和合同要求。",
          "workplaceBoundary": "原记录和更正应能一并回查。不得把缺失时间或未核签名改写成当时已记录。",
          "verificationTips": "问清日志由谁填写、异常如何上报、电子记录如何留痕。"
        }
      ],
      "interviewChecklistTitle": "上船或入职前问四句",
      "interviewChecklistQuestions": [
        {
          "label": "航区与船型",
          "question": "跑哪个航区、什么船型？合同期多长？"
        },
        {
          "label": "配员与值班",
          "question": "配员几名？值班几小时一班？休假怎么安排？"
        },
        {
          "label": "岸基支持",
          "question": "机务与设计支持在哪里？故障时多久能联系上？"
        },
        {
          "label": "责任划分",
          "question": "续航决定与修理验收分别由谁签？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：想练的判断，与能接受的海上生活",
      "summary": "技能栏看你想练哪一种判断；条件栏看你受不受得了长期离岸与轮班。两栏不合并计分。",
      "skillsHeading": "值得先练的四项",
      "skillsOptions": [
        {
          "id": "passage-planning",
          "track": "roleA",
          "label": "把航次计划做实",
          "summary": "愿意把气象、潮汐与港口条件算进计划，而不是照着上一趟照抄。",
          "interviewQuestions": [
            "航线由谁审批？改航要走什么流程？"
          ]
        },
        {
          "id": "bridge-records",
          "track": "roleA",
          "label": "把日志写到可追溯",
          "summary": "愿意在事件发生的时点记录，并让机舱能对应上同一时段。",
          "interviewQuestions": [
            "日志与轮机日志怎么对应编号？"
          ]
        },
        {
          "id": "fault-diagnosis",
          "track": "roleB",
          "label": "从趋势判断故障",
          "summary": "愿意用参数趋势而不是单点读数下结论，并区分故障与工况。",
          "interviewQuestions": [
            "船上有没有历史参数趋势可查？"
          ]
        },
        {
          "id": "repair-spec",
          "track": "roleB",
          "label": "把修理范围写清",
          "summary": "愿意在方案里写明范围、备件与验收标准，避免开工后再加项。",
          "interviewQuestions": [
            "修理方案由谁审批？变更怎么走？"
          ]
        }
      ],
      "conditionsHeading": "海上生活你能接受到哪一步",
      "conditionsOptions": [
        {
          "id": "long-absence",
          "track": "roleA",
          "label": "长期离岸",
          "summary": "一个合同期几个月在船上，与家人联系受限。",
          "interviewQuestions": [
            "合同期多长？能不能中途换班？"
          ]
        },
        {
          "id": "watch",
          "track": "roleA",
          "label": "轮班与夜间值班",
          "summary": "值班按班次轮转，夜间与清晨都要保持清醒。",
          "interviewQuestions": [
            "值班几个小时一班？休息如何保证？"
          ]
        },
        {
          "id": "engine-room",
          "track": "roleB",
          "label": "机舱的高温与噪声",
          "summary": "机舱环境闷热嘈杂，检修时常需长时间停留。",
          "interviewQuestions": [
            "机舱通风与降噪措施如何？"
          ]
        },
        {
          "id": "dock-period",
          "track": "roleB",
          "label": "坞修的连续加班",
          "summary": "进坞期工期紧，连续作业多，验收压力集中。",
          "interviewQuestions": [
            "坞修期加班怎么算？验收由谁签？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请对方讲一次机损：谁先发现、怎么记录、最后谁签的续航或进坞决定？"
      ],
      "crossTrackNote": "两栏可以交叉勾，但别加总。拿一段真实航次走一遍：你更愿意决定怎么走，还是更愿意判断设备撑不撑得住。",
      "offlinePrintHint": "打印后写下你能接受的合同期与值班强度，面谈时对照对方的配员与休假安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面判读：三段报警的航次怎么定",
      "summary": "只看纸面记录，不操船、不进机舱。先对齐时段，再判缺哪项，最后写续航条件。",
      "publicLinksHeading": "可对照的原始资料：",
      "publicLinks": [
        {
          "label": "O*NET 53-5021.00 船长与船副任务",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "航行计划、值班与记录的任务来源。"
        },
        {
          "label": "O*NET 17-2121.00 船舶工程师任务",
          "href": "https://www.onetonline.org/link/details/17-2121.00",
          "note": "轮机与设计判断的任务来源。"
        },
        {
          "label": "国家统计局｜2025 年行业平均工资",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
          "note": "本页两个门类的数值来源。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "甲板轨 · 对齐时段",
        "instruction": "按索引配对五段甲板与机务页，数出报警和未记报警的段数。指出哪一段缺处置、原因能否确定，以及谁签认。"
      },
      "taskB": {
        "title": "工程轨 · 出结论",
        "instruction": "写出有缺项航段的两份编号，复算段数，列机务表共同缺项、资料能支持的结论和复核人。"
      },
      "rubricTitle": "自查：一个合计加两条边界",
      "rubricHeading": "两条共用加各轨一条",
      "rubricPassRule": "两条共用项与本轨那一条都成立才算完成；只在口头说「可以开」，本页退回。",
      "rubricItems": [
        "共用｜三段有报警、两段未记，共五段。",
        "共用｜S3 对 D3/E3，原因待查，不作运行结论。",
        "甲板｜按索引配对五段，由船长签后交技术主管。",
        "机务｜列负荷及海水温度缺项并送机务复核。"
      ],
      "sampleAnswerALabel": "甲板轨样答：",
      "sampleAnswerA": "S1 是 D1/E1，S2 是 D2/E2，S3 是 D3/E3，S4 是 D4/E4，S5 是 D5/E5。三段有报警记录，两段未记报警，共五段。S3 缺处置记录且原因待查，只登记缺项。船长签甲板核对单，再交技术主管；状态不表示运行批准。",
      "sampleAnswerBLabel": "工程轨样答：",
      "sampleAnswerB": "三段报警加两段未记报警为五段。S3 的 D3/E3 组合缺甲板处置与原因；机务五页都没有负荷或海水温度。只能报告有三段报警及缺项，不能据此说明设备状况或原因。标明 S3 编号和两份待核材料，交机务复核人；运行状态另待授权结论。",
      "showPublicLinkNotes": true,
      "factSummary": "练习只核对一份模拟航次档案。甲板条目 D1 至 D5 分别对应航段 S1 至 S5。D1、D3、D4 记有报警；D2、D5 未记报警。D1、D4 有船长处置记录，D3 无对应处置或原因。甲板员不能用后来的说明反填原始日志。\n\n机务页没有航段栏，事件索引将 E1、E2、E3、E4、E5 分别配对到 D1、D2、D3、D4、D5。五张机务页均未附负荷或海水温度。纸面签审链：船长核签甲板记录，技术主管接收；机务复核人核原件和缺项。本题只交书面核对，任何运行决定留给授权人员。"
    },
    "tools": {
      "title": "先分清你要签哪个字",
      "summary": "一个签字决定这一趟怎么走，一个签字说明设备撑到哪。四个入口按你现在的阶段挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "续航决定与设备结论",
          "description": "把航行责任、设备判断与验收权并排看。",
          "purposeHint": "两份招聘都写「负责船舶运行」，看不出分界时用。",
          "ctaLabel": "两岗对看",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上船前的核对页",
          "description": "把航区、配员、岸基支持与责任划分写成问题。",
          "purposeHint": "准备签船员合同或进设计部门，怕条款不清时用。",
          "ctaLabel": "列成问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "指挥与推演的偏好",
          "description": "看你更愿意在驾驶台做决定，还是更愿意在机舱找原因。",
          "purposeHint": "航海与轮机两条路都考虑过、想先定一条时用。",
          "ctaLabel": "做兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "离岸与轮班适应",
          "description": "梳理你对长期离岸、夜间值班与机舱环境的接受度。",
          "purposeHint": "想上船但不确定能不能长期离岸时用。",
          "ctaLabel": "核适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "船长、大副与船舶引航员",
          "href": "/zh/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "船舶工程师与船舶总体设计师",
          "href": "/zh/career/jobs/marine-engineers-and-naval-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "设备有异常时，船长能不能自己决定续航？",
        "answer": "适用国际安全管理规则的船舶，船长对安全与防污染事项保有最终决定权，可向公司请求协助。工程侧的状态评估是决定依据之一。记录分别留工程判断、适用限制、报告时点及船长决定，按该船安全管理体系处理。"
      },
      {
        "id": "pay-gap",
        "question": "船桥岗位和船舶工程岗位的待遇怎么比较？",
        "answer": "把海上合同的底薪、在船津贴、轮换休假与差旅，和岸上工程合同的底薪、加班、项目奖金分别列。船桥端核实际聘任等级、对应航线证书和签审责任；工程端核接口设计、计算校核、试验记录与交付职责如何计级。只有文书转录、跟船参观或整理图纸而无审查反馈，较难说明独立交件。将有薪月数换算全年固定收入，把在船日津贴按明确天数单算；职业分位数本身不能说明船型造成的薪差。"
      },
      {
        "id": "cert",
        "question": "做船长和做船舶工程师分别要什么资格？",
        "answer": "甲板侧要船员适任证书，证书标明职务、航区与船舶等级，引航员另有资格要求。工程侧以专业学历与工程经历为主，涉及设计签章的岗位还须注册资格，签章权与单位资质绑定。两边都不是「有经验就能上岗」。"
      },
      {
        "id": "industry-rows",
        "question": "为什么船长的行业薪资数字比总中位低？",
        "answer": "行业行与职业总行覆盖范围不同。行业行描述某行业中的受雇人员，职业总行跨行业。表格没有可以用来确认是船型、岗位构成或班次导致差异的分项，因此只描述各行覆盖及中位数。"
      },
      {
        "id": "records",
        "question": "日志能不能事后补写？",
        "answer": "先看航区和日志类别。海上航行记录依法应真实、及时并妥善保管。适用交通运输部内河船舶轮机日志规则时，记载人可以在保留原字迹的前提下订正并签名，轮机长按规则审核。把迟录时间写成事件发生时点会破坏记录的可追溯性。船员面试时可问该船使用哪种日志、发现错误找谁订正、谁复核，以及如何还原原记录。"
      },
      {
        "id": "ai",
        "question": "AI 能替这两岗做什么？",
        "answer": "能做的是整理与提示：比对参数趋势、提示记录缺项、生成航次摘要、把修理范围结构化。不能做的是判断与签字：这一趟能不能开、这段结构还能不能用，必须由具备资格的人依据现场情况作出，并承担后果。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "两个门类的工资表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位年平均工资（交通运输／科研技术服务）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "交通运输、仓储和邮政业 133,981／73,133；科学研究和技术服务业 182,064／83,560。门类均值，无职业分项。"
          },
          {
            "label": "国家统计局｜统计范围与法人单位口径",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "造船修船岗位多登记在制造业，须按签约单位实际行业换表核对。"
          }
        ]
      },
      {
        "id": "cn-credential",
        "title": "适任与注册依据",
        "links": [
          {
            "label": "交通运输部｜引航员管理办法",
            "href": "https://xxgk.mot.gov.cn/jigou/fgs/202501/t20250120_4162795.html",
            "note": "引航员的适任证书、受聘条件、分级与引航范围。"
          },
          {
            "label": "中国船级社｜船舶审图岗位样本",
            "href": "https://www.ccs.org.cn/ccswz/RecruitList?columnid=202508250398118848&detailId=8a818501a134cd1601a15decaa514a2d",
            "note": "雇主样本明确审图、软件验证和专业要求，非百业统一入职条件。"
          },
          {
            "label": "海上交通安全法｜船上原始记录",
            "href": "https://www.sh.msa.gov.cn/hsfg/content.jspx?cid=bc74b6becf1848cd9688fe144a96576f",
            "note": "第三十七条规定航行记录的真实性、及时性及保存。纸面练习的角色及审批状态由题面约定。"
          },
          {
            "label": "交通运输部｜内河船舶轮机日志记载规则",
            "href": "https://xxgk.mot.gov.cn/gz/202112/W020220809518816847233.pdf",
            "note": "对适用的内河机动船舶，第七至十条说明日志、订正和审核；范围不扩展至所有海船。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任务与兴趣档案",
        "links": [
          {
            "label": "O*NET OnLine｜53-5021.00 船长与船副",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "航行计划、值班与记录的任务来源。"
          },
          {
            "label": "O*NET OnLine｜17-2121.00 船舶工程师与总体设计师",
            "href": "https://www.onetonline.org/link/details/17-2121.00",
            "note": "轮机与设计判断的任务来源。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗 RCE 与 RIC 的出处；第三位不同只表示强度顺序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美国精确职业与行业群组",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，仅覆盖受雇人员。"
          },
          {
            "label": "BLS｜行业与职业交叉估计",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "79,420／77,990／65,660／57,930 为水上运输职业群 53-5000 的行业中位，非本职业专属。"
          },
          {
            "label": "BLS｜职业就业预测表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年增长与年均空缺，与 OEWS 在岗数分属两种统计量。"
          }
        ]
      },
      {
        "id": "master-safety-authority",
        "title": "适用安全管理下的决定权",
        "links": [
          {
            "label": "国际海事组织｜国际安全管理规则",
            "href": "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.741%2818%29.pdf",
            "note": "第 5.2 节规定适用体系内船长对安全和防污染的决定权。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-marine-engineers-and-naval-architects",
    "locale": "en",
    "title": "Captains, Mates, and Pilots vs. Marine Engineers and Naval Architects: who assesses the ship and who makes the voyage decision",
    "shortTitle": "Sailing decision vs fitness finding",
    "description": "Deck roles keep the passage record. Marine engineers and naval architects turn vessel drawings and ship records into engineering assessments. Compare the work and authority with a short paper exercise.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Start by asking who was on the bridge and who can interpret a technical finding. Captains, mates and pilots work on navigation and bridge records within their assigned roles. Marine engineers and naval architects under SOC 17-2121 can analyze machinery or hull design and report findings for a technical review. Shipboard engine-watch work is a separate assignment with its own endorsements. A design job title alone does not confer sailing or machinery-release authority.",
      "roleA": {
        "badgeTitle": "Captains, Mates, and Pilots of Water Vessels",
        "riasecLabel": "Holland top 3 RCE",
        "aliases": "Posted as master, chief mate, second mate, designated pilot, port captain. Inland, coastal and unlimited routes carry different licence endorsements and different work.",
        "keywords": "voyage plan, navigational watch, pilotage, deck log"
      },
      "roleB": {
        "badgeTitle": "Marine Engineers and Naval Architects",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Posted as marine engineer, machinery engineer, naval architect, structural engineer, repair superintendent. Shipyard and design office work differs from sea-going engineering.",
        "keywords": "machinery readings, fault isolation, repair scope, sea trials"
      },
      "interviewBoundaryTitle": "Three answers that decide who signs what",
      "interviewBoundaryQuestions": [
        "Who writes and signs the damage or defect report, and may the master sail before engineering issues a finding?",
        "Who sets the repair scope, who approves it, and where is the line between voyage repair and dry docking written down?",
        "Who signs acceptance when the work is finished, and what happens to the sailing schedule if it fails?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCE and RIC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One voyage, two signatures",
      "summary": "The bridge reports what happened during the voyage. The marine engineering and design team evaluates the vessel or its systems using drawings and records from the ship. Licensed watchkeepers own the separate engine-room log.",
      "ariaLabel": "Voyage execution and marine engineering assessment with the continuation decision point",
      "leftZoneTitle": "On the bridge",
      "leftSteps": [
        {
          "title": "Plan the passage",
          "detail": "Set route, speed and bunkering against charter terms and weather, and assess restricted water and berthing"
        },
        {
          "title": "Run the watch",
          "detail": "Conduct the vessel under the watchkeeping regime, logging and adjusting when visibility or machinery changes"
        },
        {
          "title": "Record and report",
          "detail": "Enter events in the deck log against the same times as the engine log, and escalate through the reporting chain"
        }
      ],
      "centerZoneTitle": "One record set: deck log and engine log",
      "upperBridge": {
        "title": "Fitness finding up",
        "line1": "Continue or dock, with conditions",
        "line2": "Monitoring limits and review points"
      },
      "lowerBridge": {
        "title": "Voyage state down",
        "line1": "When the anomaly occurred and under what load",
        "line2": "Speed or route changes already made"
      },
      "rightZoneTitle": "Marine engineering and design",
      "rightSteps": [
        {
          "title": "Assemble the engineering inputs",
          "detail": "Use the vessel drawings, equipment information and records from both watches. Identify the gaps in the assessment."
        },
        {
          "title": "Prepare an engineering assessment",
          "detail": "Set out the affected system, proposed work and decisions that require review. Route the assessment to the responsible design or vessel-management lead."
        },
        {
          "title": "Record trials and unresolved items",
          "detail": "Check the trial reports against project criteria. The ship assigns operational authority and engineering watchkeeping separately."
        }
      ]
    },
    "matrix": {
      "title": "One vessel, two different promises",
      "summary": "Eight rows: what each side answers for, what it reads, what it hands over, the cost of being wrong, the rhythm, entry, the line people cross, and where cooperation breaks. The last three stay folded.\n\nThe Washington State Ferries naval architect and Alaska Marine Highway third mate descriptions are two employer examples. Compare the design-side drawing and report with a shipboard assignment. Ask which documents you would complete, whose review is required and whether the job’s hours are scheduled aboard or ashore.",
      "roleAColumn": "Deck and navigation",
      "roleBColumn": "Marine engineering",
      "expandButtonLabel": "Show 3 more: What entry requires, Where the line gets crossed, Where cooperation breaks",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "answers-for",
          "dimension": "What each side answers for",
          "roleA": "Whether this voyage proceeds, how it is conducted, and whether the record is complete.",
          "roleB": "Assess a hull or system design against its requirements. Engine officers validate in-service machinery records aboard the vessel.",
          "defaultVisible": true
        },
        {
          "id": "reads",
          "dimension": "What each side reads",
          "roleA": "Voyage plan, weather and tide data, watch records, port requirements.",
          "roleB": "Design drawings, calculations, test records and class rules. Identify the engine watch source when using a service log.",
          "defaultVisible": true
        },
        {
          "id": "hands-back",
          "dimension": "What gets handed back",
          "roleA": "A completed passage with a record that can be audited.",
          "roleB": "A design revision, calculation or test report with explicit limits.",
          "defaultVisible": true
        },
        {
          "id": "first-harm",
          "dimension": "Who is harmed first",
          "roleA": "A wrong decision endangers the people and cargo on board directly.",
          "roleB": "An engineering assessment may leave conditions unresolved. The onboard engine officer keeps authority over watch records.",
          "defaultVisible": true
        },
        {
          "id": "rotation",
          "dimension": "How the time is structured",
          "roleA": "Watch rotation at sea, with berthing concentrated into short high-load windows.",
          "roleB": "Design follows project review and delivery milestones. A shipyard assignment can add coordination with repair and inspection teams. Shipboard engine watchkeeping belongs to a separate role.",
          "defaultVisible": true
        },
        {
          "id": "way-in",
          "dimension": "What entry requires",
          "roleA": "A licence with the right tonnage and route endorsements, plus sea time in that trade.",
          "roleB": "Look for engineering education plus design, trials or assessment experience. Check local rules and project scope for any signing requirement.",
          "defaultVisible": false
        },
        {
          "id": "crossing",
          "dimension": "Where the line gets crossed",
          "roleA": "Sailing on experience before a finding exists, with nothing written down.",
          "roleB": "Treating a shore engineering assessment as clearance to operate machinery or continue the voyage.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Where cooperation breaks",
          "roleA": "The engine side reports fit for service without stating the conditions.",
          "roleB": "Where engine and deck records disagree, document the limits of the engineering assessment.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Five legs, three alarms, two without recorded alarms",
      "summary": "Paper scenario: a coastal voyage split into five legs. Cooling water temperature alarms appear on three legs and not on the other two. The master has slowed and logged it; the vessel asks to continue to the destination port for repair, while the technical manager wants a dockyard nearby.",
      "triggerLabel": "May this vessel continue: ",
      "triggerBody": "The engine log records alarm count and the action taken, but not the load or sea state at the time. The deck log records the slow-down period but carries no cross-reference to the engine entries. Each side is waiting for the other to state fit for service.",
      "triggerCaveat": "Legs, alarm counts and actions are paper settings for practising record reading and handoff. They refer to no real vessel or voyage, and the page gives no steering, repair or emergency procedure.",
      "rows": [
        {
          "stage": "Bridge side aligns times",
          "roleLabel": "Deck and navigation (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Three of five legs alarmed and two did not; the master slowed the vessel and the reduction is entered in the deck log.",
          "openGaps": "The slow-down windows are not numbered against the alarm times, so nobody can confirm every alarm leg was covered.",
          "actionAndApproval": "Number the legs and align both records, note speed and sea state per leg, and have the master sign before the file goes to the technical manager."
        },
        {
          "stage": "Engineering states the condition",
          "roleLabel": "Shore engineering assessment (simulated)",
          "tone": "roleB",
          "verifiedFacts": "The engine log records alarms in three of five legs. The load records are unavailable, so no trend has been established between temperature and load.",
          "openGaps": "Load and seawater temperature at the time are missing, so fault and operating condition cannot be distinguished.",
          "actionAndApproval": "The technical manager signs an engineering assessment of available records, missing inputs and limits. The master retains navigational decisions and emergency authority under governing rules."
        },
        {
          "stage": "Separate assessment from the decision",
          "roleLabel": "Master and technical manager (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Three legs have recorded alarms, and two have no recorded alarm. Two alarm legs have a logged response; one lacks a response entry.",
          "openGaps": "The reason that leg went uncovered is unrecorded, and neither spares nor a docking slot has been confirmed.",
          "actionAndApproval": "Log the leg without a response entry and refer it for review. The master decides after receiving the technical evidence. Missing documentation alone establishes neither clearance nor a docking order."
        }
      ],
      "recoveryAcceptanceTitle": "When the voyage file is clean",
      "recoveryAcceptanceCriteria": "The deck and engine records can be cross-checked by leg and time. Leave any undocumented response open. Technical staff submit the assessment. The master records the routine decision, and the pilot and engine watch retain their own responsibilities.",
      "defenseLayerNote": "The shore engineer reports what the records support. The engineer on watch confirms the watch record. The master handles the navigational decision."
    },
    "payAndCerts": {
      "title": "Pay: two exact occupations, two very different distribution shapes",
      "summary": "Both medians describe a single occupation, so the difference is usable. The distributions show something the medians hide.",
      "salaryHeading": "Compare the shapes, not only the middle",
      "salaryBody": "Deck officers first. BLS puts the May 2025 median for captains, mates and pilots of water vessels (SOC 53-5021) at $92,460, with $47,420 at the 10th percentile, $63,880 at the 25th, $127,180 at the 75th and $170,640 at the 90th. Employment is 36,850 in the OEWS count against 41,300 on the projection baseline, with 4.0% growth from 2025 to 2035, about 1,700 net additional positions, and roughly 3,800 openings a year.\n\nEngineering next. Marine engineers and naval architects (SOC 17-2121) show a median of $112,230, with $83,010 at the 10th percentile, $99,250 at the 25th, $137,690 at the 75th and $173,330 at the 90th. Employment is 8,250 in the OEWS count against roughly 8,400 on the projection baseline, with 6.7% growth and about 500 openings a year. The median difference is $19,770, and it is a genuine two-occupation gap.\n\nThe engineering 10th percentile of $83,010 is above the deck 25th percentile of $63,880. At the 90th percentile the published amounts are close: $170,640 on deck and $173,330 in engineering. These are points in separate wage distributions; they do not show what produced the spread. The water transport industry rows cover the whole 53-5000 occupational family: $79,420 in deep sea, coastal and Great Lakes, $77,990 in support activities, $65,660 inland and $57,930 in federal service. Use each row only at its published scope. Self-employment earnings are outside OEWS.",
      "certs": [
        {
          "name": "Deck licence: tonnage and route endorsements",
          "officialScope": "Officers hold a merchant mariner credential issued with specific endorsements for tonnage, route and vessel type, obtained through sea time, training and examination. Pilots are separately authorised for local waters.",
          "workplaceBoundary": "A licence is not a job offer: employment also depends on the company, medical fitness and recency of service. An endorsement for one route or tonnage does not transfer to another. Two named notices in the source record show the gap between credential and pay: a California casual vessel master/mate notice, where the listed hourly rate applies to the casual mate rather than the master, and a 2026 King County, Washington marine captain special-duty assignment that is internal and term-limited. Both describe one employer's terms, not a market rate.",
          "verificationTips": "Ask which endorsements the post requires, how recency is maintained, and whether the company provides pilotage familiarisation.",
          "officialLinks": [
            {
              "label": "O*NET captains, mates and pilots of water vessels",
              "href": "https://www.onetonline.org/link/details/53-5021.00",
              "note": "Tasks, work context and preparation for the deck side."
            },
            {
              "label": "BLS OEWS tables, May 2025",
              "href": "https://www.bls.gov/oes/tables.htm",
              "note": "Wage and employment figures for this occupation."
            },
            {
              "label": "Golden Gate Bridge District, California casual vessel master or mate bulletin",
              "href": "https://www.governmentjobs.com/careers/goldengate/jobs/newprint/5512986",
              "note": "The listed rate corresponds to casual mate work; master and mate rates depend on assignment and the applicable agreement."
            },
            {
              "label": "King County, Washington marine captain assignment",
              "href": "https://www.governmentjobs.com/careers/kingcounty/jobs/newprint/5501929",
              "note": "The employer’s archived special-duty notice is an internal, time-limited example."
            },
            {
              "label": "U.S. Coast Guard endorsement checklists",
              "href": "https://www.dco.uscg.mil/nmc/checklist/",
              "note": "Separately lists officer endorsement checklists, including deck and engineering routes."
            }
          ]
        },
        {
          "name": "Engineering: degree, experience, and registration for design",
          "officialScope": "A U.S. Coast Guard endorsement concerns service aboard a vessel. Shore-based design instead follows the state’s engineering rules, the task and any exemption. California exempts specified non-civil industrial work tied to a company’s systems, products or services. Washington sets separate rules for engineering documents subject to professional sealing.",
          "workplaceBoundary": "Check the applicable state, contract and deliverable. Design review in a shipyard does not establish a sealing requirement on its own. Deck and engine officer endorsements are separate from shore registration.",
          "verificationTips": "Ask whether the post involves stamped design work, who reviews calculations, and how sea trials are accepted.",
          "officialLinks": [
            {
              "label": "O*NET marine engineers and naval architects",
              "href": "https://www.onetonline.org/link/details/17-2121.00",
              "note": "Design, machinery and testing tasks for the engineering side."
            },
            {
              "label": "BLS employment projections, Table 1.2",
              "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
              "note": "Growth and openings for both occupations."
            },
            {
              "label": "California Professional Engineers Act",
              "href": "https://www.bpelsg.ca.gov/laws/pe_act.pdf",
              "note": "Section 6747 limits the industrial employer exemption, which excludes civil engineering."
            },
            {
              "label": "Washington rules for use of engineering seals",
              "href": "https://app.leg.wa.gov/WAC/default.aspx?cite=196-23&dispo=true&full=true",
              "note": "State rules govern engineering documents within the scope of registration; applicability depends on the service."
            }
          ]
        },
        {
          "name": "Shared duty: the record cannot be written later",
          "officialScope": "Deck logs, engine logs and repair records are original documents required by regulation or contract, entered at the time of the event rather than reconstructed afterwards.",
          "workplaceBoundary": "When a dispute arises, the timestamp and the signature carry more weight than the wording. A later explanatory note is not the same document as a contemporaneous entry.",
          "verificationTips": "Ask who keeps the logs, how anomalies are escalated, and how electronic entries are preserved."
        }
      ],
      "interviewChecklistTitle": "Four questions before you sign on",
      "interviewChecklistQuestions": [
        {
          "label": "Trade and vessel",
          "question": "Which route and vessel type, and how long is the contract period?"
        },
        {
          "label": "Crewing and watch",
          "question": "How many officers, what watch rotation, and how is leave arranged?"
        },
        {
          "label": "Shore support",
          "question": "Where does technical support sit, and how quickly can it be reached at sea?"
        },
        {
          "label": "Authority split",
          "question": "Who signs the continuation decision, and who signs repair acceptance?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: judgement to practise, life at sea to accept",
      "summary": "The skills column asks which judgement you want to make. The conditions column asks what absence and watchkeeping you can absorb. They are not scored together.",
      "skillsHeading": "Four judgements worth practising",
      "skillsOptions": [
        {
          "id": "passage",
          "track": "roleA",
          "label": "Build a passage plan",
          "summary": "You want weather, tide and port constraints inside the plan rather than copied from the last trip.",
          "interviewQuestions": [
            "Who approves the route, and what happens when it changes?"
          ]
        },
        {
          "id": "log-discipline",
          "track": "roleA",
          "label": "Log it as it happens",
          "summary": "You want entries made at the time, in a form engineering can match to its own record.",
          "interviewQuestions": [
            "How are deck and engine entries cross-referenced?"
          ]
        },
        {
          "id": "trend-reading",
          "track": "roleB",
          "label": "Read the trend",
          "summary": "You want conclusions from trends rather than a single reading, separating fault from operating condition.",
          "interviewQuestions": [
            "Is historical trend data available on board?"
          ]
        },
        {
          "id": "scope",
          "track": "roleB",
          "label": "Write a repair scope",
          "summary": "You want extent, spares and acceptance criteria fixed before work starts, so nothing gets added later.",
          "interviewQuestions": [
            "Who approves the scope, and how are changes handled?"
          ]
        }
      ],
      "conditionsHeading": "Life at sea you can accept",
      "conditionsOptions": [
        {
          "id": "absence",
          "track": "roleA",
          "label": "Months away",
          "summary": "A contract means months on board with limited contact home.",
          "interviewQuestions": [
            "How long is the contract, and can it be relieved early?"
          ]
        },
        {
          "id": "watch",
          "track": "roleA",
          "label": "Night watches",
          "summary": "The watch rotates through nights and early mornings, and alertness is not optional.",
          "interviewQuestions": [
            "What is the watch length, and how is rest protected?"
          ]
        },
        {
          "id": "engine-space",
          "track": "roleB",
          "label": "Heat and noise",
          "summary": "The engine room is hot and loud, and overhaul work means long spells inside it.",
          "interviewQuestions": [
            "What ventilation and noise measures are in place?"
          ]
        },
        {
          "id": "docking",
          "track": "roleB",
          "label": "Docking overtime",
          "summary": "Yard periods compress the schedule, and acceptance pressure lands at the end.",
          "interviewQuestions": [
            "How is yard overtime compensated, and who signs acceptance?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about one machinery casualty: who noticed, how it was recorded, and who signed the decision to continue or dock."
      ],
      "crossTrackNote": "Cross the columns if you want, but do not total them. Take one real voyage and decide whether you would rather conduct it or certify what carries it.",
      "offlinePrintHint": "Write down the contract length and watch intensity you can take, then compare with the crewing and leave pattern you are offered."
    },
    "desktopExercise": {
      "sectionTitle": "5 minutes on paper: three alarm legs",
      "summary": "Records only. No vessel handling, no engine room. Align the timeline, name what is missing, then write the condition for continuing.",
      "publicLinksHeading": "Source documents behind the exercise: ",
      "publicLinks": [
        {
          "label": "O*NET 53-5021.00 captains and mates",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "Passage planning, watchkeeping and record tasks."
        },
        {
          "label": "O*NET 17-2121.00 marine engineers and naval architects",
          "href": "https://www.onetonline.org/link/details/17-2121.00",
          "note": "Machinery assessment and design tasks."
        },
        {
          "label": "BLS OEWS tables",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "Source of the wage and employment figures above."
        }
      ],
      "factSummaryHeading": "Case facts (paper setting): ",
      "taskA": {
        "title": "Deck track: align the timeline",
        "instruction": "Match all five deck and engine records through the index. Count the alarm and no-alarm entries. Name the leg with a missing response, the evidence status of its reason and the signer."
      },
      "taskB": {
        "title": "Engineering track: state the condition",
        "instruction": "Identify both record IDs for the gap leg, reconcile the total, list the two missing engine fields, and state what the record supports and who reviews it."
      },
      "rubricTitle": "Self-check: one total and two boundaries",
      "rubricHeading": "Two shared items plus one per track",
      "rubricPassRule": "Both shared items and your track item must hold. A verbal fit for service sends the page back.",
      "rubricItems": [
        "Both | Reconcile three alarm entries and two with no alarm recorded.",
        "Both | Match S3 to D3/E3, leave the reason open and make no operating decision.",
        "Deck | Match all five records, then name the master and technical manager.",
        "Engineering | Identify missing load and seawater temperature and name the engineering reviewer."
      ],
      "sampleAnswerALabel": "Deck sample: ",
      "sampleAnswerA": "S1=D1/E1, S2=D2/E2, S3=D3/E3, S4=D4/E4 and S5=D5/E5. Three record alarms and two do not, covering all five legs. S3 is missing its response record and any reason. Leave both open. The master signs the deck reconciliation for the technical manager. It is a records finding, with no operating approval.",
      "sampleAnswerBLabel": "Engineering sample: ",
      "sampleAnswerB": "Three alarm records plus two with no alarm recorded account for five. The S3 match is D3/E3, with no documented response or reason. None of the engine sheets gives load or seawater temperature. The record supports the count and the gap, not a finding about cause or equipment condition. Send the matched sheets to the engineering reviewer and keep any operating decision pending.",
      "showPublicLinkNotes": true,
      "factSummary": "The mock deck log identifies D1–D5 for voyage legs S1–S5 respectively. D1, D3 and D4 show an alarm. D2 and D5 have no alarm recorded. D1 and D4 include a documented response. D3 has neither a response entry nor a reason. A later explanation belongs on a separately dated record.\n\nThe engine sheets have no leg field. The event index pairs E1, E2, E3, E4 and E5 with D1, D2, D3, D4 and D5 respectively. Load and seawater temperature are absent from all five engine sheets. The master signs the deck record before the technical manager receives it. The engineering reviewer checks the evidence and gaps. This is a records audit only; any operating decision is outside the exercise."
    },
    "tools": {
      "title": "Work out which signature you would carry",
      "summary": "One releases the vessel, the other certifies what carries it. Choose by the stage you are at.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two-role view",
          "tone": "neutral",
          "title": "Sailing rights and fitness findings",
          "description": "Set the passage duty, the machinery finding and the acceptance right side by side.",
          "purposeHint": "Use when two postings both say vessel operations and the boundary is unclear.",
          "ctaLabel": "Read both scopes",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action notes",
          "tone": "accent",
          "title": "Questions before signing on",
          "description": "Turn route, crewing, shore support and authority into questions.",
          "purposeHint": "Use before a sea contract or a design office offer when terms are thin.",
          "ctaLabel": "Set my questions out",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Command or diagnosis",
          "description": "See whether you lean toward conducting a passage or isolating a fault.",
          "purposeHint": "Use when deck and engine routes both appeal and you must choose training.",
          "ctaLabel": "Look at my lean",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Absence and watch fit",
          "description": "Sort out how much time away and night watch you can take.",
          "purposeHint": "Use when going to sea attracts you but the absence does not.",
          "ctaLabel": "Weigh the rota",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation files",
      "profileLinks": [
        {
          "label": "Captains, Mates, and Pilots of Water Vessels",
          "href": "/en/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "Marine Engineers and Naval Architects",
          "href": "/en/career/jobs/marine-engineers-and-naval-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "sail-authority",
        "question": "May the master sail with a known machinery defect?",
        "answer": "Whether the vessel can depart depends on the defect, the vessel and the applicable safety requirements. For a vessel subject to the U.S. safety management rule cited here, the master retains overriding authority over safety and pollution-prevention decisions and may request company assistance. Engineering findings inform that decision. The shipboard record can show the finding, when it was communicated, and who made the decision under the applicable system."
      },
      {
        "id": "compare-pay",
        "question": "How do I compare a shipboard offer and a design-office offer?",
        "answer": "Compare base rate, paid rotations or appointment months, travel and any on-board allowance against the office base, overtime and project terms. Deck grades can reflect the actual appointment, required endorsement and authorized watch responsibilities. Design grades can reflect ownership of subsystem interfaces, reviewed drawings and acceptance evidence. Shadowing or rekeying a log without review is weaker evidence for progression. Normalize guaranteed annual pay for the same location and responsibility level, calculate allowances only for eligible days and show off-rotation time separately. Wage percentiles do not establish vessel type as the cause of a difference."
      },
      {
        "id": "industry-rows",
        "question": "Why are the industry figures lower than the occupation median?",
        "answer": "The published industry medians cover the wider water transport family, whereas the occupation median covers captains, mates and pilots across industries. The table supports a difference between its published rows without identifying its cause. Use the occupation row when comparing national occupations and keep the industry context separate."
      },
      {
        "id": "licence",
        "question": "Do I need a licence, and does it transfer?",
        "answer": "Deck officers need a credential with endorsements for tonnage, route and vessel type, earned through sea time, training and examination. Endorsements do not travel between routes or tonnages, and a licence alone does not produce a job. Engineering roles build on a degree and experience, with state registration where stamped design work is involved."
      },
      {
        "id": "records",
        "question": "Can a log entry be written afterwards?",
        "answer": "A contemporaneous entry is the record; a later note is a separate document explaining it. Disputes turn on when something was written and who signed, so reconstructing an entry as if it had been made at the time destroys the very thing that made it useful."
      },
      {
        "id": "software",
        "question": "What does software do in these roles?",
        "answer": "It aggregates and prompts: trends across readings, flagging a missing log field, summarising a passage, structuring a repair scope. It cannot decide whether to sail or certify a structure. Those calls belong to a qualified person on the spot, who then carries the consequence."
      }
    ],
    "sourceGroups": [
      {
        "id": "us-measures",
        "title": "Both occupation series",
        "links": [
          {
            "label": "BLS OEWS tables, May 2025",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Medians and percentiles for both occupations, employees only."
          },
          {
            "label": "BLS industry and occupation estimates",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "The 79,420 / 77,990 / 65,660 / 57,930 rows are group medians for 53-5000, not this occupation."
          },
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Growth, net change and annual openings through 2035."
          }
        ]
      },
      {
        "id": "us-tasks",
        "title": "Task profiles for each side",
        "links": [
          {
            "label": "O*NET captains, mates and pilots",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "Passage planning, watchkeeping and documentation."
          },
          {
            "label": "O*NET marine engineers and naval architects",
            "href": "https://www.onetonline.org/link/details/17-2121.00",
            "note": "Machinery assessment, design and testing."
          }
        ]
      },
      {
        "id": "interest",
        "title": "Interest codes used here",
        "links": [
          {
            "label": "O*NET interest type file, version 31.0",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of RCE and RIC; a different third letter is not a rank."
          }
        ]
      },
      {
        "id": "us-operating-design-employers",
        "title": "State ferry employers, onboard and design roles",
        "links": [
          {
            "label": "Washington State Ferries naval architect posting",
            "href": "https://www.governmentjobs.com/careers/washington/jobs/newprint/5405348",
            "note": "See engineering drawings, calculations and reports, and the employer’s preferred competencies."
          },
          {
            "label": "Alaska Marine Highway third mate flyer",
            "href": "https://dot.alaska.gov/amhs/doc/recruit_flyer_third_mate.pdf",
            "note": "Archived public employer example of a shipboard assignment."
          }
        ]
      },
      {
        "id": "master-safety-authority",
        "title": "Master authority under the applicable safety-management system",
        "links": [
          {
            "label": "33 CFR 96.250: safety management documentation",
            "href": "https://www.ecfr.gov/current/title-33/chapter-I/subchapter-F/part-96/subpart-B/section-96.250",
            "note": "See Table 96.250(e) on master’s authority and responsibility; applicability rests on the vessel and Part 96."
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-marine-engineers-and-naval-architects",
    "locale": "zh-TW",
    "title": "船長、甲板部船副與引水人 vs 船舶設計與輪機工程師：同一條船，誰決定能不能開、誰說設備撐不撐得住",
    "shortTitle": "航行決定 vs 設備結論",
    "description": "航行當值與船舶工程用同一段船況資料，交付不同。船長、船副或引水人依職務記錄與協調，船舶工程及總體設計人員負責技術評估，輪機當值由有相應資格的人員負責。可用紙上紀錄比較各自的交件範圍。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "船上的異常先對齊發生時點、航段及值班紀錄。船長、大副及引水人的工作涉及航行與交接，實際分工看職務。船舶工程及設計人員可受託分析系統或船體，再交技術評估。輪機值班與運轉簽核有自己的任職和授權條件，不能只看工程設計職稱。",
      "roleA": {
        "badgeTitle": "船長、甲板部船副與引水人",
        "riasecLabel": "何倫 前三維 RCE",
        "aliases": "職缺名稱可見船長、大副、二副、當值船副、引水人。遠洋、近海與內水三類航區，適任證書與航區限制不同。",
        "keywords": "航次計畫、航行當值、靠離泊、航海日誌"
      },
      "roleB": {
        "badgeTitle": "船舶設計與輪機工程師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "職缺名稱可見輪機工程師、船舶設計工程師、船體結構工程師、修船主管、設備試俥工程師。岸上設計與船上輪機是兩條路徑。",
        "keywords": "輪機工況、故障判斷、修理範圍、試俥驗收"
      },
      "interviewBoundaryTitle": "面談問清三件事：續航誰定、機損誰判、修完誰驗",
      "interviewBoundaryQuestions": [
        "機損報告由誰寫、誰簽？船長能不能在工程端未出結論前決定續航？",
        "修理由誰出範圍、誰核定？塢修與航修的分界寫在哪份文件裡？",
        "完工驗收由誰簽？驗收不合格時，船能不能開？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCE 與 RIC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一個航次，兩套簽名",
      "summary": "駕駛台保留航行紀錄，船舶工程與設計端用圖說、船上紀錄及專案資料提出技術評估。機艙當值另由有適任資格的人員負責。",
      "ariaLabel": "船舶航行指揮與輪機工程判斷的分工及續航決定節點",
      "leftZoneTitle": "駕駛台這一端",
      "leftSteps": [
        {
          "title": "定航次與航線",
          "detail": "依租約與氣象條件定航線、航速與加油計畫，評估受限水域與靠離泊條件"
        },
        {
          "title": "執行與當值",
          "detail": "依航行當值制度操船，遇能見度不良或設備異常時依程序記錄並調整"
        },
        {
          "title": "記錄與交接",
          "detail": "在航海日誌與輪機日誌的對應時點留痕，異常依報告鏈上報船東與管理公司"
        }
      ],
      "centerZoneTitle": "同一份紀錄：航海日誌與輪機日誌",
      "upperBridge": {
        "title": "設備結論上行",
        "line1": "可續航或需進塢的判定",
        "line2": "限制條件與監測要求"
      },
      "lowerBridge": {
        "title": "航行狀況下行",
        "line1": "異常發生的時段與工況",
        "line2": "已採取的減速或改航措施"
      },
      "rightZoneTitle": "船舶工程與總體設計",
      "rightSteps": [
        {
          "title": "整理工程資料",
          "detail": "查船體圖說、設備資料、航海日誌與輪機當值紀錄；技術說明列出缺件。"
        },
        {
          "title": "提出設計或修造評估",
          "detail": "說明受影響的系統、檢驗範圍及待核決定，再交設計或船舶管理端審查。"
        },
        {
          "title": "登錄試驗與未結案項目",
          "detail": "按專案核定標準核試驗報告和限制。船上運轉核可及當值由具相應資格及授權的人員負責。"
        }
      ]
    },
    "matrix": {
      "title": "同一條船，一個管怎麼開，一個管撐不撐得住",
      "summary": "八列對照：責任對象、依據、交付、後果、作息、入行、越界與合作。後三列收合，點開才顯示。\n\n船上與岸上職務可先用同市場原件拆開。中鋼運通招募船長時明列一等國籍適任及 STCW 訓練證書。台灣國際造船的組織權責表則把岸端的新船建造、完工檢討與船級會驗列為部門職掌。這是一則招募和一份公司職掌文件，可用來區分海勤指揮與岸端交付。航次側問輪調、船舶指揮和正式值勤紀錄，岸上側問何時需到船廠、如何記圖說修訂，以及設計、監造和船級審查由哪幾方分工。",
      "roleAColumn": "甲板與航行",
      "roleBColumn": "船舶工程",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "owns",
          "dimension": "對什麼負責",
          "roleA": "這一趟能不能開、怎麼開、紀錄是否完整。",
          "roleB": "用圖說、建造或試驗資料評估船體及系統方案。在船設備運轉紀錄由輪機當值核對。",
          "defaultVisible": true
        },
        {
          "id": "basis",
          "dimension": "判斷依據",
          "roleA": "航次計畫、氣象與水文資料、當值紀錄、港口規定。",
          "roleB": "設計圖說、計算依據、試驗紀錄與適用船級規範。引用輪機日誌時註明登錄與確認人。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "交出什麼",
          "roleA": "一個依計畫完成、紀錄可查的航次。",
          "roleB": "設計修改說明、計算或試驗報告，說清結論適用條件。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出錯先傷到誰",
          "roleA": "判斷失當會直接威脅船上人員與貨物安全。",
          "roleB": "岸上評估可能留下待查事項。當值設備紀錄由船上輪機人員另核。",
          "defaultVisible": true
        },
        {
          "id": "tempo",
          "dimension": "作息結構",
          "roleA": "航行當值按班別輪替，靠離泊集中在短時間內高強度。",
          "roleB": "岸上設計按專案審查與交付節點；修造船另須協調船廠及檢驗時程。機艙當值是相鄰職務。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行門檻",
          "roleA": "看適任證書的航區與等級、當值資歷與航區經驗。",
          "roleB": "查工程教育及設計、試驗或評估經歷；簽證要看專案範圍與法定資格。",
          "defaultVisible": false
        },
        {
          "id": "crossing",
          "dimension": "最容易越界的一步",
          "roleA": "在設備異常未定論時憑經驗決定續航，不留書面依據。",
          "roleB": "把岸上工程評估當成設備運轉或續航許可。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "合作最常卡的地方",
          "roleA": "機艙給的結論只有「可運轉」，沒有工況限制。",
          "roleB": "甲板紀錄和輪機日誌對不起來時，岸上評估只能使用有證據的部分。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "五個航段，三段警報，兩段未記警報",
      "summary": "紙面情境：一段沿近海航次分五個航段。主機冷卻水溫度在其中三段出現警報，船長依程序減速並記錄；另兩段未記警報。船上申請續航至目的港再檢修，機務要求就近進塢。",
      "triggerLabel": "這段船能不能繼續開：",
      "triggerBody": "輪機日誌記了警報次數與處理動作，但沒有記錄當時的負荷與海況；航海日誌記了減速時段，卻沒寫與輪機日誌的對應編號。兩邊都在等對方補一句「可以開」。",
      "triggerCaveat": "航段數、警報次數與處理動作皆為紙面設定，只用來練習紀錄判讀與責任交接，不對應任何真實船舶或航次，也不提供任何操船、檢修或緊急處置步驟。",
      "rows": [
        {
          "stage": "甲板端補對應",
          "roleLabel": "甲板與航行（模擬）",
          "tone": "roleA",
          "verifiedFacts": "五個航段中三段警報、兩段未記警報；船長已依程序減速，減速時段記入航海日誌。",
          "openGaps": "減速時段與輪機警報時點未編號對應，無法確認減速是否涵蓋全部警報段。",
          "actionAndApproval": "依航段編號把兩邊紀錄對齊，註明每段航速與海況，經船長簽認後交機務。"
        },
        {
          "stage": "工程端出結論",
          "roleLabel": "岸上機務評估（模擬）",
          "tone": "roleB",
          "verifiedFacts": "輪機紀錄五個航段中有三段記警報。欠缺負荷紀錄，不能判定溫度和負荷如何連動。",
          "openGaps": "缺當時的負荷資料與海水溫度，無法區分故障與工況。",
          "actionAndApproval": "機務負責人簽技術評估，列已取得的紀錄、待補參數及限制。航行決定及急迫處置由船長按船方權責執行。"
        },
        {
          "stage": "分開評估與航行決定",
          "roleLabel": "船長與機務會簽（模擬）",
          "tone": "roleA",
          "verifiedFacts": "三段警報、兩段未記警報，合計五段；已完成的減速涵蓋其中兩段，剩一段未涵蓋。",
          "openGaps": "未涵蓋那一段的原因沒有記錄；備件與塢期也未確認。",
          "actionAndApproval": "登錄缺處置的航段，向權責人補件。機務交評估後由船長決定，缺件只能標待查，不能當成續航或進塢令。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這個航次處理乾淨",
      "recoveryAcceptanceCriteria": "核對航段、警報及處置時點，未記者維持待查。機務交書面評估，例行決定由船長記錄；引水人及輪機當值各依其任務辦理。",
      "defenseLayerNote": "岸上工程端提供設計及狀態評估，輪機當值核本班紀錄，船長依航行權責決定。"
    },
    "payAndCerts": {
      "title": "薪資：臺灣有兩個寬職類，美國有兩個職業估計",
      "summary": "臺灣表 3、表 5 與表 10 可以對照不同統計範圍，尚不能分出精確職名與同地薪差。",
      "salaryHeading": "先確認這組數字屬於誰",
      "salaryBody": "勞動部調查表 3 的「機械工程師（含造船、輪機、鑄造）」為 114 年 7 月平均經常性薪資新臺幣 63,098 元，113 年平均全年薪資所得 108.5 萬元；「船舶監管人員（含引水人員）」為 145,151 元與 172.3 萬元。製造業表 5 的機械工程師合計為 62,170 元、111.3 萬元。運輸及倉儲業表 10 的船舶監管人員合計為 146,423 元、174.1 萬元。表 5 其他運輸工具及其零件製造業的機械工程師為 57,209 元、83.5 萬元。表 10 同一船舶監管職類在海洋水運業為 166,352 元、199.8 萬元，在港埠業為 77,912 元、124.8 萬元。這些是全時受僱者平均值，不能拆出個別的船長、船副、引水人或船舶設計工程師，也不能把兩張不同業別表相減當作職業差。實際聘書另列航行津貼、加班、伙食、駐場及岸上專案給付。\n\n臺灣海勤端先確認是船長、船副或引水勤務，核船種、航線和在船近岸或遠洋班表。聘書內把本薪、在船或航次津貼、休假期給付、加班及交通與伙食分開。助勤、當值與指揮的資格不同，不宜把表 10 的職類平均直接填成任一職等的談薪起點。\n\n岸端比較造船設計、製造支援與監造時，補問固定保障月數、專案獎金、到廠頻率與差旅給付。確認圖說、船廠驗收和船級會驗各由哪一方辦理，同時問職等與是否需要駐場。將同地同職等且按同一工時計的保證年額對照，輪班、加給、利潤分配與報銷留在單獨欄位。",
      "certs": [
        {
          "name": "甲板側：船員適任證書與航區等級",
          "officialScope": "船長、船副與當值船副須依船員法取得船員適任證書，證書載明職務、航區與船舶等級；引水人另依引水法取得資格。",
          "workplaceBoundary": "持證只表示具備該職務資格，能否實際任職還取決於公司聘用、體檢與船上資歷；證書的航區與噸位限制不能跨用。",
          "verificationTips": "問清證書的職務與航區、效期、體檢要求，以及公司是否安排熟悉航段。",
          "officialLinks": [
            {
              "label": "船員法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070042",
              "note": "核對船員任職及航政主管機關。"
            },
            {
              "label": "引水法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070028",
              "note": "另核引水區域及引水人法定資格。"
            }
          ]
        },
        {
          "name": "工程側：學歷、經歷與技師資格",
          "officialScope": "船上輪機員依職務核船員適任證書。岸上船舶工程看設計、試驗或評估職責，依法須簽證時核技師執業資格及範圍。技師可以依法在本人設立的事務所等型態執業。",
          "workplaceBoundary": "有學歷不等於能簽證設計文件；簽證權與執業資格及單位條件綁定，個人不能脫離單位對外簽署。",
          "verificationTips": "問清職務是否涉及設計簽證、圖說由誰簽、試俥驗收由誰負責。",
          "officialLinks": [
            {
              "label": "技師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0030022",
              "note": "查技師名稱、證書及執行業務的權責。"
            },
            {
              "label": "考選部｜專門職業及技術人員考試",
              "href": "https://wwwc.moex.gov.tw/",
              "note": "技師考試類科與應考資格。"
            }
          ]
        },
        {
          "name": "先確認日誌權責，再查補記事項",
          "officialScope": "《船員服務規則》分列艙面與輪機部門的日誌紀錄職掌。修理文件另查適用規範、雇用人程序與合約。",
          "workplaceBoundary": "遇到缺漏，依適用規定核是否可補記、記入時點與負責人。保留原紀錄與可追溯的更正。",
          "verificationTips": "問日誌由誰填寫、異常如何上報，以及補記和電子簽核如何留存。",
          "officialLinks": [
            {
              "label": "交通部｜船員服務規則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0070023",
              "note": "第三章查艙面及輪機部門的日誌職掌。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "上船或到職前問四句",
      "interviewChecklistQuestions": [
        {
          "label": "航區與船型",
          "question": "跑哪個航區、什麼船型？契約期多長？"
        },
        {
          "label": "配員與當值",
          "question": "配員幾名？當值幾小時一班？休假怎麼安排？"
        },
        {
          "label": "岸上支援",
          "question": "機務與設計支援在哪裡？故障時多久能聯繫上？"
        },
        {
          "label": "責任劃分",
          "question": "續航決定與修理驗收分別由誰簽？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的判斷，與能接受的海上生活",
      "summary": "技能欄看你想練哪一種判斷；條件欄看你受不受得了長期離岸與輪班。兩欄不合併計分。",
      "skillsHeading": "值得先練的四項",
      "skillsOptions": [
        {
          "id": "passage",
          "track": "roleA",
          "label": "把航次計畫做實",
          "summary": "願意把氣象、潮汐與港口條件算進計畫，而不是照上一趟照抄。",
          "interviewQuestions": [
            "航線由誰核定？改航要走什麼流程？"
          ]
        },
        {
          "id": "log",
          "track": "roleA",
          "label": "把日誌寫到可追溯",
          "summary": "願意在事件發生的時點記錄，並讓機艙能對應同一時段。",
          "interviewQuestions": [
            "航海日誌與輪機日誌怎麼對應編號？"
          ]
        },
        {
          "id": "trend",
          "track": "roleB",
          "label": "從趨勢判斷故障",
          "summary": "願意用參數趨勢而不是單點讀數下結論，並區分故障與工況。",
          "interviewQuestions": [
            "船上有沒有歷史參數趨勢可查？"
          ]
        },
        {
          "id": "scope",
          "track": "roleB",
          "label": "把修理範圍寫清",
          "summary": "願意在範圍裡寫明項目、備件與驗收標準，避免開工後再加項。",
          "interviewQuestions": [
            "修理範圍由誰核定？變更怎麼走？"
          ]
        }
      ],
      "conditionsHeading": "海上生活你能接受到哪裡",
      "conditionsOptions": [
        {
          "id": "absence",
          "track": "roleA",
          "label": "長期離岸",
          "summary": "一個契約期幾個月在船上，與家人聯繫受限。",
          "interviewQuestions": [
            "契約期多長？能不能中途換班？"
          ]
        },
        {
          "id": "watch",
          "track": "roleA",
          "label": "輪班與夜間當值",
          "summary": "當值按班別輪替，夜間與清晨都要保持清醒。",
          "interviewQuestions": [
            "當值幾小時一班？休息如何確保？"
          ]
        },
        {
          "id": "engine",
          "track": "roleB",
          "label": "機艙的高溫與噪音",
          "summary": "機艙悶熱吵雜，檢修時常需長時間停留。",
          "interviewQuestions": [
            "機艙通風與降噪措施如何？"
          ]
        },
        {
          "id": "dock",
          "track": "roleB",
          "label": "塢修的連續加班",
          "summary": "進塢期工期緊，連續作業多，驗收壓力集中在最後。",
          "interviewQuestions": [
            "塢修期加班怎麼計？驗收由誰簽？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "請對方講一次機損：誰先發現、怎麼記錄、最後誰簽的續航或進塢決定？"
      ],
      "crossTrackNote": "兩欄可以交叉勾，但不要合著算。拿一段真實航次走一遍：你更願意決定怎麼走，還是更願意判斷設備撐不撐得住。",
      "offlinePrintHint": "列印後寫下你能接受的契約期與當值強度，面談時對照對方的配員與休假安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5分鐘紙面判讀：三段警報的航次怎麼定",
      "summary": "只看紙面紀錄，不操船、不進機艙。先對齊時段，再判缺哪一項，最後寫續航條件。",
      "publicLinksHeading": "可對照的原始資料：",
      "publicLinks": [
        {
          "label": "O*NET 53-5021.00 船長與船副任務",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "航行計畫、當值與紀錄的任務來源。"
        },
        {
          "label": "O*NET 17-2121.00 船舶工程任務",
          "href": "https://www.onetonline.org/link/details/17-2121.00",
          "note": "輪機與設計判斷的任務來源。"
        },
        {
          "label": "勞動部職類別薪資調查",
          "href": "https://pswst.mol.gov.tw/PSDN/",
          "note": "表 3、表 5、表 10 分別提供全體與相關行業職類；題面數值為模擬。"
        }
      ],
      "factSummaryHeading": "題面材料（紙面設定）：",
      "taskA": {
        "title": "甲板軌 · 對齊時段",
        "instruction": "依索引對照五段甲板與機務紀錄，數出警報及無警報紀錄的航段。指出哪一段缺處置、原因能否確定及簽認人。"
      },
      "taskB": {
        "title": "工程軌 · 出結論",
        "instruction": "寫出缺項航段的兩份案號、複算段數，列機務表共通缺欄、資料能支持的判斷和複核人。"
      },
      "rubricTitle": "自查：一個合計加兩條界線",
      "rubricHeading": "兩條共用加各軌一條",
      "rubricPassRule": "兩條共用項與本軌那一條都成立才算完成；只在口頭說「可以開」，本頁退回。",
      "rubricItems": [
        "共用｜三段有警報、兩段未記，合計五段。",
        "共用｜S3 對 D3/E3，原因待查，無運作決定。",
        "甲板｜配對五段，由船長簽認後送技術主管。",
        "機務｜列缺負荷與海水溫度，送機務複核人。"
      ],
      "sampleAnswerALabel": "甲板軌樣答：",
      "sampleAnswerA": "S1 配 D1/E1，S2 配 D2/E2，S3 配 D3/E3，S4 配 D4/E4，S5 配 D5/E5。三段有警報，兩段未記警報，合計五段。S3 缺處置紀錄，原因也待查。由船長簽認甲板對照單後送技術主管，不據此決定運轉。",
      "sampleAnswerBLabel": "工程軌樣答：",
      "sampleAnswerB": "三段記有警報加兩段未記，共五段。S3 對 D3/E3，缺甲板處置及原因；機務五份均缺負荷和海水溫度。現有紀錄只支持這個數量和缺項，無法判設備狀況或原因。將配對資料標清送機務複核，運作決定仍待授權。",
      "showPublicLinkNotes": true,
      "factSummary": "本題只核對模擬航次紀錄。甲板條目 D1 至 D5 分別對應航段 S1 至 S5。D1、D3、D4 記有警報，D2、D5 沒有警報紀錄。D1、D4 有處置紀錄；D3 沒有處置或原因。日後收到的說明只另附日期保存。\n\n機務表沒有航段欄，但事件索引將 E1、E2、E3、E4、E5 分別配對到 D1、D2、D3、D4、D5。五份皆缺負荷及海水溫度。船長簽認甲板紀錄後送技術主管，機務複核人核對原件及缺項。本題只送書面核對，運作決定交另有權限的人員。"
    },
    "tools": {
      "title": "先確認你要簽哪一個字",
      "summary": "一個簽名決定這一趟怎麼走，一個簽名說明設備撐到哪裡。四個入口依你現在的階段挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "續航決定與設備結論",
          "description": "把航行責任、設備判斷與驗收權並排看。",
          "purposeHint": "兩份徵才都寫「負責船舶運轉」，看不出分界時用。",
          "ctaLabel": "兩職對看",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "上船前的核對頁",
          "description": "把航區、配員、岸上支援與責任劃分寫成問題。",
          "purposeHint": "準備簽船員契約或進設計部門，怕條款不清時用。",
          "ctaLabel": "列成問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "指揮與推演的偏好",
          "description": "看你更願意在駕駛台做決定，還是更願意在機艙找原因。",
          "purposeHint": "航海與輪機兩條路都考慮過、想先定一條時用。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "離岸與輪班適應",
          "description": "梳理你對長期離岸、夜間當值與機艙環境的接受度。",
          "purposeHint": "想上船但不確定能不能長期離岸時用。",
          "ctaLabel": "核適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "船長、甲板部船副與引水人",
          "href": "/zh-TW/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "船舶設計與輪機工程師",
          "href": "/zh-TW/career/jobs/marine-engineers-and-naval-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "continue",
        "question": "設備有異常時，船長能不能自己決定續航？",
        "answer": "船長負責指揮與急迫危險時的必要處置。例行的續航評估則按船舶安全管理程序，請工程或輪機權責人提供可回查的資料，再由船方記錄限制及決定。這是本題的交接要求，遇到緊急情況仍依船長的法定職責處理。"
      },
      {
        "id": "tw-pay",
        "question": "船橋任職與船舶工程聘書如何比較？",
        "answer": "把船上底薪、在船津貼、有薪輪休和差旅，跟岸上設計職的本薪、加班及專案獎金拆開。船橋要核實聘任職級、相應證書和當班權責；工程要看系統介面、圖面複核及驗收資料如何列入職等。若僅登錄日誌或整理圖紙而少有指導與覆核，難以累積可交件的經驗。按同市場和職等列全年保證發薪月數，另算適用天數與自付交通；調查資料不能直接代入在船待遇。"
      },
      {
        "id": "us-shape",
        "question": "美國那組中位差不到兩萬，為什麼說形狀更重要？",
        "answer": "在同一份美國受僱薪資調查，工程組第 10 分位 83,010 美元，高於甲板組第 25 分位 63,880 美元。兩組第 90 分位為 173,330 與 170,640 美元，相距 2,690 美元。這些數值描述受涵蓋的薪資分布，應徵時仍要看職級、底薪、工時和加給等書面條件。"
      },
      {
        "id": "cert",
        "question": "這兩條路分別要什麼資格？",
        "answer": "船長與船副要查船員適任證書的職務、航區與等級；引水人另查引水法。船上輪機當值有自己的輪機部適任資格，與岸上工程設計是不同職務。涉及依法簽證的岸上工程依技師法核執業和簽證資格，合規執業型態包括技師個人設立的事務所。"
      },
      {
        "id": "records",
        "question": "日誌能不能事後補寫？",
        "answer": "不能當成「補寫」處理。航海日誌與輪機日誌是原始紀錄，須在事件時點填寫；確需說明時另附說明並註明時間，而不是把原紀錄改成後來才寫的版本。爭議發生時，時點與簽名比文字內容更關鍵。"
      },
      {
        "id": "ai",
        "question": "AI 能替這兩個職務做什麼？",
        "answer": "能做的是整理與提示：比對參數趨勢、提示紀錄缺項、生成航次摘要、把修理範圍結構化。不能做的是判斷與簽名：這一趟能不能開、這段結構還能不能用，必須由具資格的人依現場情況作出，並承擔後果。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查動態查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "動態查詢的職類比單一職名寬。下列行業原表供確認篩選範圍。"
          },
          {
            "label": "主計總處薪情平臺",
            "href": "https://earnings.dgbas.gov.tw/query_payroll.aspx",
            "note": "交叉核對職類、行業與期間。"
          },
          {
            "label": "台灣就業通薪資行情",
            "href": "https://yoursalary.taiwanjobs.gov.tw/",
            "note": "職缺樣本僅證明該職務安排存在，不等於全體行情。"
          },
          {
            "label": "勞動部表 5：製造業按職類分",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods",
            "note": "製造業合計欄，機械工程師（含造船、輪機、鑄造）。"
          },
          {
            "label": "勞動部表 10：運輸及倉儲業按職類分",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435010.ods",
            "note": "運輸及倉儲業合計欄，船舶監管人員（含引水人員）。"
          }
        ]
      },
      {
        "id": "tw-law",
        "title": "船員與技師資格依據",
        "links": [
          {
            "label": "船員法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070042",
            "note": "核對船員任職及航政主管機關。"
          },
          {
            "label": "引水法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070028",
            "note": "另核引水區域及引水人法定資格。"
          },
          {
            "label": "技師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0030022",
            "note": "查技師名稱、證書及執行業務的權責。"
          },
          {
            "label": "考選部｜專門職業及技術人員考試",
            "href": "https://wwwc.moex.gov.tw/",
            "note": "技師考試類科與應考資格。"
          }
        ]
      },
      {
        "id": "task-profile",
        "title": "任務與興趣檔案",
        "links": [
          {
            "label": "O*NET OnLine｜53-5021.00 船長與船副",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "航行計畫、當值與紀錄的任務來源。"
          },
          {
            "label": "O*NET OnLine｜17-2121.00 船舶設計與輪機",
            "href": "https://www.onetonline.org/link/details/17-2121.00",
            "note": "輪機與設計判斷的任務來源。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職 RCE 與 RIC 的來源；第三位不同只表示強度順序。"
          }
        ]
      },
      {
        "id": "us-data",
        "title": "美國精確職業與行業群組",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，僅涵蓋受僱人員。"
          },
          {
            "label": "BLS｜行業與職業交叉估計",
            "href": "https://www.bls.gov/oes/2025/may/oessrci.htm",
            "note": "79,420／77,990／65,660／57,930 為水上運輸職業群 53-5000 的行業中位，非本職業專屬。"
          },
          {
            "label": "BLS｜職業就業推估表 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025 至 2035 年成長與年均空缺。"
          }
        ]
      },
      {
        "id": "mechanical-engineers-tw",
        "title": "臺灣機械工程師職類統計",
        "links": [
          {
            "label": "勞動部職類別薪資調查表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "表 3 機械工程師含造船、輪機、鑄造，範圍大於船舶設計職缺。"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "臺灣職務的具名原件",
        "links": [
          {
            "label": "中鋼運通船員招募",
            "href": "https://www.csebulk.com.tw/career",
            "note": "船長與輪機長欄列國籍適任、訓練及相關船舶資歷。"
          },
          {
            "label": "台灣國際造船｜組織與權責",
            "href": "https://www.csbcnet.com.tw/Uploads/%E5%A4%96%E7%B6%B2%E5%8F%B0%E8%88%B9%E7%B5%84%E7%B9%94%E8%A1%A8_1090801.pdf",
            "note": "公司組織權責表的船舶工程欄列新造船、完工檢討及船級會驗，作為岸端分工例。"
          }
        ]
      }
    ]
  }
];
