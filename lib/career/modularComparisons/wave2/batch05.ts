import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch05: readonly ModularComparisonSpec[] = [
  {
    "pairId": "craft-artists-vs-fine-artists-including-painters-sculptors-and-illustrators",
    "locale": "zh",
    "title": "工艺艺术家 vs 美术家：同一份委托里，谁验收批量，谁确认图案授权",
    "shortTitle": "工艺批次 vs 美术定稿",
    "description": "同一份委托里，图案由谁定稿、批量由谁验收、图案能不能印到别处，是三件不同的事。本文比较样件条件、批次良率、版次与授权范围，并附一份算良率、判授权的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "如果委托要求二十件同款，工艺侧先用样件确认材料、工序与验收条件，再记录批次、次品和包装；若订单是单件工艺作品，就按该件的交付条款核对。美术侧交定稿时写明版次、署名及合同约定的使用范围。两类工作都可能做单件或系列作品。判断这次任务时，把图案确认、制品验收和使用权三项分别签清。",
      "roleA": {
        "badgeTitle": "工艺艺术家",
        "riasecLabel": "霍兰德 前三维 ARE · 档案码 AR",
        "aliases": "招聘里写作手工艺师、陶艺师、木作师傅、纤维工艺师、文创产品开发。工作室自营、品牌代工与工坊带课，三种身份的交付要求不一样。",
        "keywords": "样件条件、批次良率、材料批号、验收单"
      },
      "roleB": {
        "badgeTitle": "美术家（画家、雕塑家与插画师）",
        "riasecLabel": "霍兰德 前三维 ARI · 档案码 AR",
        "aliases": "招聘里写作画家、雕塑家、插画师、视觉艺术家、艺术顾问。画廊代理、商业委约与院校教职，收入结构差别很大。",
        "keywords": "构图定稿、版次编号、授权范围、署名与权属"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：样件谁签、批次谁验、图谁能再授权",
      "interviewBoundaryQuestions": [
        "样件由谁签确认？签过之后改材料或改尺寸，要不要重新签？",
        "批次验收的标准写在哪份文件里？次品怎么算、由谁判？",
        "作品或图案的复制、周边与二次授权，归我还是归委托方？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 AR 与 AR。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份委托，两条定稿线：图案定稿与批次定稿",
      "summary": "这份商品化委托分两个交接点。先核图案和使用范围，再按照样件及订单核货物。单件创作可换成核单件规格。",
      "ariaLabel": "工艺批次与美术定稿的分工与交接",
      "leftZoneTitle": "工艺这一侧",
      "leftSteps": [
        {
          "title": "打样定条件",
          "detail": "用一只样件验材料、拼接与表面处理，把不能做的部分当场退回设计"
        },
        {
          "title": "排批与查良率",
          "detail": "按批次记录投料数、合格数与次品原因，算出这一批能交几件"
        },
        {
          "title": "包装与验收",
          "detail": "按合同核数量、包装与随附说明，缺口另计补交批次"
        }
      ],
      "centerZoneTitle": "同一份委托：图案、尺寸与交期",
      "upperBridge": {
        "title": "成品与权利交接",
        "line1": "批次验收单与可交数量",
        "line2": "授权范围与版次编号"
      },
      "lowerBridge": {
        "title": "图案交接",
        "line1": "分层文件与配色号",
        "line2": "可制作尺寸与工艺限制"
      },
      "rightZoneTitle": "美术这一侧",
      "rightSteps": [
        {
          "title": "接委托与定用途",
          "detail": "问清用途是墙挂成品、印刷品还是周边商品，用途不同，授权的写法不同"
        },
        {
          "title": "出稿与改稿",
          "detail": "提交草图、色稿与分层文件，把修改轮次和确认方式写进合同"
        },
        {
          "title": "定版次与署名",
          "detail": "标明作品编号、版数与署名方式，交付时附权属与授权说明"
        }
      ]
    },
    "matrix": {
      "title": "这份商品化委托怎样分别验收实物和确认授权",
      "summary": "七项对照：对什么负责、记录什么、交什么、错了会怎样、节奏、入行与越界。后两项需要展开才看得到。",
      "roleAColumn": "工艺艺术家",
      "roleBColumn": "美术家（画家、雕塑家与插画师）",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "当委托要求同款批量时，说明成品能否按样件验收、次品如何记录。",
          "roleB": "这一件是什么、署名归谁、别人能怎么用。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "材料批号、烧成或加工参数、样件确认单、逐批合格数。",
          "roleB": "草图与色稿版本、作品编号与版数、授权条款、交付回执。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "本例交一批实物与验收单；若订单只做一件，核单件规格与交付条件。",
          "roleB": "交合同所定的作品、系列或源文件，注明署名与允许的用途。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "色差与变形会在整批出现，返工要重排工位与交期。",
          "roleB": "授权写窄了要重谈，写宽了等于把后续收益让出去。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "依所用材料的制作周期、确认时间和书面交期安排。可问哪些时段必须到工坊。",
          "roleB": "按截稿、布展和客户回稿条件排时间，先核哪些时段包括在委约内。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "应聘小批量生产时，提供样件与良率记录；做单件工艺时，给材料、工序记录和单件验收凭据。",
          "roleB": "作品集可选单件或系列，同时说明委约、交付及使用范围。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "拿一件成功的样件承诺整个批量，不记材料批次差异。",
          "roleB": "口头答应「随便用」，把复制与周边授权一起送出去。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十件墙挂，样件一件，首批五件里一件接缝偏位",
      "summary": "纸面情境：同一款墙挂要二十件，宽四十厘米、中间必须拼接；主图案原本横跨接缝，插画侧交来分层文件后，工艺侧先做一件样件。",
      "triggerLabel": "图案确认了，批量还没确认：",
      "triggerBody": "样件把主图案从接缝处往左移了三厘米，通过确认。首批按五件开，其中一件接缝偏位零点八厘米被判次品；插画侧同时收到委托方询问，问同一张图能不能印到帆布袋上。",
      "triggerCaveat": "件数、尺寸、偏移量与判定标准均为纸面设定，只用于练习良率与授权判断，不对应任何真实订单或合同。",
      "rows": [
        {
          "stage": "先问用途",
          "roleLabel": "美术家（模拟）",
          "tone": "roleB",
          "verifiedFacts": "合同写明本次授权为墙挂成品的复制与展售；帆布袋属另一类商品，不在原授权条款内。",
          "openGaps": "委托方是否已把图案交给第三方制作，文件里没有说明。",
          "actionAndApproval": "把帆布袋列入待谈事项，另签授权并写明媒介、地区与期限，再由作者确认。"
        },
        {
          "stage": "再定样件",
          "roleLabel": "工艺艺术家（模拟）",
          "tone": "roleA",
          "verifiedFacts": "样件一件通过；主图案左移三厘米后不再压接缝，尺寸与挂点未变。",
          "openGaps": "样件用的是第一批泥料，后续批次的收缩率是否一致，记录里没写。",
          "actionAndApproval": "把泥料批号与收缩记录补进样件单，换批须重做小样再开批。"
        },
        {
          "stage": "最后算可交数",
          "roleLabel": "批次验收（模拟）",
          "tone": "roleA",
          "verifiedFacts": "首批投料五件，合格四件，良率 4/5 = 80%；缺口一件。",
          "openGaps": "偏位的零点八厘米是否可通过调整挂点修正，验收标准未给容差。",
          "actionAndApproval": "次品单列不进可交数量，按合同容差判定返工或重做；补交另记批号。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "用途分清、样件有签认、每批有合格数与次品原因、授权另签且写明范围。四条齐了才算完成；缺一条就只能算处理了一半。",
      "defenseLayerNote": "两岗的分界不在谁更有审美，而在承诺对象不同：一个承诺这批做得出来，一个承诺这件归谁、能怎么用。"
    },
    "payAndCerts": {
      "title": "薪酬：美国有两个职业级中位数，中国只给行业背景",
      "summary": "比较职业薪资须核同市场、同一统计期和口径。当地只有行业参照时，就按两份实际合同分别核工时和费用。",
      "salaryHeading": "先确认这三个数字各自站在哪一层",
      "salaryBody": "美国市场这组数字可以直接比，因为两条出自同一张表、同一个统计量：2025 年 5 月 OEWS，有薪雇员的年薪中位数，职业范围为精确细分。工艺艺术家（27-1012）中位 46,080 美元，第 10 分位 25,960、第 90 分位 71,990；美术家（27-1013）中位 55,490 美元，第 10 分位 31,630、第 90 分位 144,210。同期、同市场、同口径，两个中位相差 9,410 美元，这个差额可以相减，但它描述两个职业的统计位置，不是同一个人改行后的涨薪幅度，也不是入职起薪。\n\n还要记住这张表排除了谁：OEWS 只统计有薪雇员，自雇创作者与作品销售收入不在内。BLS 职业展望手册把工艺与美术合并成一组时提到自雇比例很高，但那是职业组口径，不是这两个细分的精确占比，所以上面两个中位不能代表独立接单或画廊分成的收入。\n\n中国大陆这一侧没有可比的职业级数字。两个职业都只有行业门类均值：文化、体育和娱乐业 2025 年城镇非私营单位 129,447 元、私营 64,015 元。本页暂用文娱行业作为两岗的参照，表里没有两份各自的职业薪资。若工艺雇主属于制造业，可查该门类的非私营 113,594 元和私营 76,055 元；只有单位性质一致的行业平均数可以并列，仍须回到具体岗位和合同。 就业数字也不能互推：工艺艺术家 2025 年就业 11,500 人，2025—2035 年预计增加 2%，年均空缺 1,000 个；美术家就业 28,900 人，预计减少 2.9%，年均空缺 2,200 个。空缺含替换需求，不是新增岗位，也不是个人接到委托的概率。",
      "certs": [
        {
          "name": "两岗都没有法定执业资格门槛",
          "officialScope": "这两个职业在中国大陆不设注册类执业资格，也不存在必须先取证才能接单的规定；能否接单取决于作品、合同与经营主体，不取决于证书。",
          "workplaceBoundary": "没有执业资格门槛，不等于没有责任：作品用了他人素材、图案越权使用、食品接触类器皿的安全要求，都按相应法规与合同处理。",
          "verificationTips": "问清委托方是否要求特定资质或平台入驻条件，别把平台审核当成国家资格。"
        },
        {
          "name": "工艺侧：传统技艺保护针对品种，不针对个人",
          "officialScope": "《传统工艺美术保护条例》保护的是传统工艺品种、技艺与相关资料，涉及认定与保护措施；它不构成个人从业许可。",
          "workplaceBoundary": "被列入保护范围的品种，在资料使用、技艺保密与标注上有额外要求；未被列入的品类按普通合同与知识产权规则处理。",
          "verificationTips": "问清所用技艺与图样是否涉及保护品种、是否有保密或署名约定。"
        },
        {
          "name": "美术侧：权属与授权按著作权办理",
          "officialScope": "《著作权法》规范署名、复制、发行、展览与信息网络传播等权利；委托创作的作品归属按合同约定，未约定时依法律规则处理。",
          "workplaceBoundary": "卖出一件原作不等于卖出复制权；周边商品、印刷品与二次授权要单独写清媒介、地域、期限与是否可转授权。",
          "verificationTips": "把「本次授权包含哪些用途」逐项写进合同，口头同意不算数。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "样件与验收",
          "question": "样件谁签？批次容差写在哪份文件里？"
        },
        {
          "label": "授权范围",
          "question": "这次委托包含哪些用途？周边与二次授权怎么算？"
        },
        {
          "label": "结算方式",
          "question": "按件、按批还是按销售分成？回款节点是哪几个？"
        },
        {
          "label": "材料与版权",
          "question": "材料由谁采购？参考素材的商用许可由谁负责？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的条件",
      "summary": "技能与条件分开勾。愿意做批次的人要接受重复与容差；愿意做作品的人要接受改稿与授权谈判。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "sample",
          "track": "roleA",
          "label": "用一件样件把条件定死",
          "summary": "愿意先做一件、当场记录材料与工序，再谈批量。",
          "interviewQuestions": [
            "样件一般做几件？失败的那件怎么算成本？"
          ]
        },
        {
          "id": "yield",
          "track": "roleA",
          "label": "算得出这一批能交几件",
          "summary": "愿意逐批记投料、合格与次品原因，不靠感觉报数。",
          "interviewQuestions": [
            "良率由谁统计？次品判定有书面标准吗？"
          ]
        },
        {
          "id": "composition",
          "track": "roleB",
          "label": "把构图改到能交付",
          "summary": "愿意按用途调整构图与尺寸，并保留每一版的可追溯记录。",
          "interviewQuestions": [
            "改稿一般几轮？超出怎么计费？"
          ]
        },
        {
          "id": "licensing",
          "track": "roleB",
          "label": "把授权写成条文",
          "summary": "愿意逐项写明媒介、地域、期限与转授权，不靠口头默契。",
          "interviewQuestions": [
            "过往委约的授权条款由谁起草？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "kiln",
          "track": "roleA",
          "label": "跟着窑炉与干燥走",
          "summary": "能接受开窑时间不由自己定，旺季连轴转。",
          "interviewQuestions": [
            "一个月大概开几次窑？赶单时怎么排？"
          ]
        },
        {
          "id": "repeat",
          "track": "roleA",
          "label": "同款做几十遍",
          "summary": "能接受重复劳动，也接受每批都有细微差异要解释。",
          "interviewQuestions": [
            "批量单占比多少？"
          ]
        },
        {
          "id": "revision",
          "track": "roleB",
          "label": "被反复改稿",
          "summary": "能接受委托方改主意，仍愿意留版本记录。",
          "interviewQuestions": [
            "改稿轮次写进合同吗？"
          ]
        },
        {
          "id": "uneven",
          "track": "roleB",
          "label": "收入起伏大",
          "summary": "能接受按项目与分成结算，淡季靠积蓄或教课补。",
          "interviewQuestions": [
            "画廊或平台怎么分成？结算周期多长？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「第一批就出问题」的经历问：当时谁先发现、按什么标准判、后来怎么补？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用真实订单判断：这份工作只符合你对造型的兴趣，还是连重复生产与容差解释也能接受。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每月重复件数，面谈时对照对方的批量结构。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：二十件墙挂，一件样件，首批五件",
      "summary": "只看纸面材料：先认用途，再算良率与批次，最后判授权边界。 两轨另外写签样状态和当前许可用途。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 27-1012.00 工艺艺术家任务",
          "href": "https://www.onetonline.org/link/details/27-1012.00"
        },
        {
          "label": "O*NET 27-1013.00 美术家任务",
          "href": "https://www.onetonline.org/link/details/27-1013.00"
        },
        {
          "label": "国家版权局｜著作权法",
          "href": "https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "工艺轨 · 良率与批次",
        "instruction": "写三行：① 首批良率；② 要交 20 件需投料多少件、怎么分批；③ 那件次品怎么处理。"
      },
      "taskB": {
        "title": "美术轨 · 用途与授权",
        "instruction": "写三行：① 本次授权覆盖哪些用途；② 帆布袋要不要另签；③ 主图案左移 3 厘米算不算改动、由谁确认。"
      },
      "rubricTitle": "自查：两个数字加两条边界",
      "rubricHeading": "工艺轨三项，美术轨两项",
      "rubricPassRule": "任选一轨，写明样件签认和用途边界，再覆盖该轨评分。",
      "rubricItems": [
        "共用｜说明签样与委托的许可范围。",
        "工艺｜按首批良率和同率假设算总投料、续开批数及每批不超五件。",
        "工艺｜次品不计交付，补做另记。",
        "美术｜写清墙挂、周边和构图变更的授权人。"
      ],
      "sampleAnswerALabel": "工艺轨样答：",
      "sampleAnswerA": "已签样，可按确认样件开批。合同另只授权本次展览墙挂复制与展售。首批 4/5 合格，即 80%。若后续仍是同一良率，预计共投 25 件，首批之后另投 20 件；应逐批按实收数核。次品单列不交付，补做另记。 若维持首批规模，余下 20 件另开四批，每批五件。",
      "sampleAnswerBLabel": "美术轨样答：",
      "sampleAnswerB": "样件签认只准按样开批；本次展览墙挂的复制和展售权限来自合同。帆布袋超出用途，需要另行授权；主图左移属于构图变化，交作者确认并保留改版。工艺方按已批准样件安排批次。",
      "factSummary": "委托。 同款墙挂 20 件，宽 40 厘米，中间必须拼接；主图案原本横跨接缝，插画侧交分层文件。\n\n样件。 先做 1 件；主图案左移 3 厘米后不再压缝，样件通过。\n\n首批。 投料 5 件，1 件接缝偏位 0.8 厘米判次品。\n\n规则。\n\n无样件签认不得开批；次品不计入可交数量；图案用于周边商品须另行授权。 模拟补充单：样件已有书面签认。合同只授权本次展览成品墙挂的复制与展售，构图改动由作者确认。用首批良率做条件推演，实际交付量仍逐批确认。\n\n这份排程按每批最多 5 件安排。 打样件不计入交付。"
    },
    "tools": {
      "title": "先分清你要承诺一批货，还是一件作品的使用权",
      "summary": "一个签字保的是这批做得出来，一个签字保的是这件归谁。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "批次验收与作品授权",
          "description": "把样件、良率、版次与授权并排看。",
          "purposeHint": "两份工作都写「有美术基础」，看不出谁签验收时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "接单前的核对页",
          "description": "把样件、容差、授权与结算写成面谈问题。",
          "purposeHint": "准备接第一单委托，怕漏写授权条款时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "造型与动手偏好自评",
          "description": "看你更愿意反复打磨同款，还是更愿意探索新构图。",
          "purposeHint": "两个方向都试过，想确认偏好的时候做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "接单节奏与收入起伏适应测试",
          "description": "梳理你对赶交期、改稿与按项目结算的接受度。",
          "purposeHint": "想转自由接单，但不确定受不受得了淡旺季时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "工艺艺术家",
          "href": "/zh/career/jobs/craft-artists"
        },
        {
          "label": "美术家（画家、雕塑家与插画师）",
          "href": "/zh/career/jobs/fine-artists-including-painters-sculptors-and-illustrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "两岗都带艺术型兴趣，怎样分辨工作？",
        "answer": "先看你愿意负责哪一类交付。工艺也有单件，美术也有系列。若做同款产品，要确认样件、批次和实物验收；若交艺术定稿，要确认署名、版本和许可范围。共同的艺术型与现实型兴趣只能说明活动偏好，实际分工要看合同和聘岗要求。"
      },
      {
        "id": "pattern-to-batch",
        "question": "图案定了，是不是就能直接承诺批量？",
        "answer": "不能。图案只解决「长什么样」，批量还要解决材料批差、收缩、拼接与容差。正确顺序是先做样件，把材料与工序记下来，再按批次算良率。跳过样件直接开批，问题会在整批一起出现。"
      },
      {
        "id": "who-owns",
        "question": "委托画一张图，版权归谁？",
        "answer": "看合同。委托创作的归属可以约定，未约定时依《著作权法》规则处理。实践上要写清署名方式、修改轮次、复制与周边授权、地域与期限。卖出一件原作不等于把复制权一起卖出。"
      },
      {
        "id": "pay",
        "question": "两岗的收入能直接比吗？",
        "answer": "美国那组可以，同期同表同口径，中位相差 9,410 美元。中国公开工资表只给文化、体育和娱乐业的行业参照，并未为本页两岗公布两个职业级数字。雇主若属于其他门类，先核法人主营行业。要比就先拿到同市场、同统计期、同口径的职业级数字。\n\n在同城同来源的合同中，比工艺批量单的净额与美术委托费：报价分别扣材料、瑕疵返工、分成和自付运输，再除以有保障的制作、改稿时间。批量稳定交付与书面授权都能支持定价。只接无酬打样或反复免费改稿，毛报价高也不见得净收入高。"
      },
      {
        "id": "entry",
        "question": "入行一定要相关学历吗？",
        "answer": "先核具体行业与雇主的学历要求。本页两类职业没有共用的学历门槛。若应聘小批量工艺制作，可出示样件确认和良率记录；若做单件工艺，准备材料、工序及验收记录。美术岗位可用单件或系列作品说明构图、交件及授权。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个方向能接手什么？",
        "answer": "能接手的是备选与整理：出构图与配色草案、把工序记录转成表格、把授权条款归成目录。不能接手的是签认与承诺：样件能不能开批、这张图能不能授权给谁，都要由人确认。生成图还要另核素材来源与商用许可。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "转去单件工艺，可先补材料、工序记录和单件验收；转小批量制作，再学材料批差、容差和良率统计。转向美术委约时，可用已有制作经验说明细节判断，再补构图、版本和授权协商。依想接的委托准备作品。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "文化、体育和娱乐业非私营 129,447 元、私营 64,015 元；制造业非私营 113,594 元、私营 76,055 元。均为行业门类均值，未分职业，不含个体与自由职业者。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "工作内容与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜27-1012.00 工艺艺术家",
            "href": "https://www.onetonline.org/link/details/27-1012.00",
            "note": "16 项任务与工作情境；任务分类不代表每日频率或每岗必做。"
          },
          {
            "label": "O*NET OnLine｜27-1013.00 美术家",
            "href": "https://www.onetonline.org/link/details/27-1013.00",
            "note": "28 项任务与 41 项工作活动，含委约沟通、作品集维护与布展。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗兴趣代码同为 AR 的出处；代码描述活动类型，不作录用标准。"
          }
        ]
      },
      {
        "id": "rights",
        "title": "权利与保护依据",
        "links": [
          {
            "label": "国家版权局｜中华人民共和国著作权法",
            "href": "https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html",
            "note": "署名、复制、发行、展览与信息网络传播等权利；委托作品归属按合同约定。"
          },
          {
            "label": "司法部｜传统工艺美术保护条例",
            "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=1183",
            "note": "保护传统工艺品种、技艺与相关资料，针对品种而非个人执业许可。"
          }
        ]
      },
      {
        "id": "us-pay",
        "title": "美国工资与预测（不可换算）",
        "links": [
          {
            "label": "O*NET｜27-1012.00 全国工资分位",
            "href": "https://www.onetonline.org/link/localwages/27-1012.00",
            "note": "2025 年 5 月 OEWS：25,960／35,020／46,080／58,240／71,990 美元。"
          },
          {
            "label": "BLS｜OEWS 方法与覆盖说明",
            "href": "https://www.bls.gov/opub/hom/oews/concepts.htm",
            "note": "只覆盖有薪雇员，排除自雇与未付薪家人；年值按标准工时折算。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年就业变化与年均空缺，含替换需求。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "craft-artists-vs-fine-artists-including-painters-sculptors-and-illustrators",
    "locale": "en",
    "title": "Craft Artists vs. Fine Artists: Who Accepts the Production Run and Who Confirms the Image License?",
    "shortTitle": "Craft batches vs fine-art finals",
    "description": "In one commission, three decisions get confused: who signs off the artwork, who accepts the production run, and whether the image may be printed on something else. This comparison covers sample approval, batch yield, edition numbering and usage rights, with a paper exercise on yield and licensing.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "On a commission for twenty matching pieces, the craft side uses a sample to agree on materials and acceptance, then records usable pieces, seconds and packaging. An order for a single craft piece has its own terms. The fine-art side delivers the approved work and records the edition, credit and permitted uses under the contract. Either side may work on a single piece or a series. Check who approves the image, accepts the objects and confirms any onward use.",
      "roleA": {
        "badgeTitle": "Craft artists",
        "riasecLabel": "Holland top 3 ARE · profile code AR",
        "aliases": "Posted as studio ceramicist, woodworker, fibre artist, metalsmith or product developer for a craft brand. Running your own studio, producing for a brand and teaching workshops are three different jobs with the same title.",
        "keywords": "Sample approval, batch yield, material lot, acceptance sheet"
      },
      "roleB": {
        "badgeTitle": "Fine Artists, Including Painters, Sculptors, and Illustrators",
        "riasecLabel": "Holland top 3 ARI · profile code AR",
        "aliases": "Posted as painter, sculptor, illustrator, visual artist or art consultant. Gallery representation, commercial commissions and teaching posts produce very different income mixes.",
        "keywords": "Composition sign-off, edition numbering, license scope, credit and ownership"
      },
      "interviewBoundaryTitle": "Three things to settle before you start: who signs the sample, who accepts the batch, who can relicense the image",
      "interviewBoundaryQuestions": [
        "Who signs off the sample, and does changing material or dimensions require a new sign-off?",
        "Which document holds the accept/reject criteria, and who decides that a piece is a second?",
        "Do reproduction, merchandise and sublicensing belong to me or to the client?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report AR and AR. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One commission, two sign-off lines: the image and the run",
      "summary": "For this production commission, the two sides meet when the image and license are confirmed, and when the finished objects come back for acceptance. A one-off piece has its own acceptance terms.",
      "ariaLabel": "How craft production and fine-art sign-off divide the work",
      "leftZoneTitle": "Craft side",
      "leftSteps": [
        {
          "title": "Prove it with a sample",
          "detail": "One piece tests material, joinery and finish, and sends anything unmakeable back to the drawing"
        },
        {
          "title": "Run and count yield",
          "detail": "Log pieces started, pieces passed and reasons for rejects, then state how many can ship"
        },
        {
          "title": "Pack and accept",
          "detail": "Check count, packing and enclosures against the contract; log any shortfall as a separate batch"
        }
      ],
      "centerZoneTitle": "One commission: image, dimensions, deadline",
      "upperBridge": {
        "title": "Goods and rights handoff",
        "line1": "Acceptance sheet and deliverable count",
        "line2": "Licence scope and edition numbers"
      },
      "lowerBridge": {
        "title": "Artwork handoff",
        "line1": "Layered files and colour references",
        "line2": "Makeable dimensions and process limits"
      },
      "rightZoneTitle": "Fine-art side",
      "rightSteps": [
        {
          "title": "Scope the use",
          "detail": "Ask whether the image is for a finished wall piece, a print run or merchandise; each needs different license wording"
        },
        {
          "title": "Draft and revise",
          "detail": "Deliver sketches, colour studies and layered files, with revision rounds and approval method written down"
        },
        {
          "title": "Fix edition and credit",
          "detail": "Record the work number, edition size and credit line, and hand over an ownership and license statement"
        }
      ]
    },
    "matrix": {
      "title": "Two deliverables in this commission: accepted objects and an image license",
      "summary": "Seven dimensions: what each role answers for, what it records, what it hands over, what goes wrong, the working rhythm, how entry is judged, and where people overreach. The last two stay collapsed until expanded.",
      "roleAColumn": "Craft artists",
      "roleBColumn": "Fine artists",
      "expandButtonLabel": "Show 2 more: How entry is judged, Easiest overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountability",
          "dimension": "Answers for",
          "roleA": "For a production order, whether the pieces match the approved sample and how seconds are recorded.",
          "roleB": "What the work is, who is credited, and what others may do with it.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "Core record",
          "roleA": "Material lots, firing or machining parameters, sample approval, passed count per batch.",
          "roleB": "Sketch and colour versions, work and edition numbers, license terms, delivery receipts.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Hands over",
          "roleA": "In this commission, a batch with an acceptance sheet. A one-off piece follows its own specification.",
          "roleB": "The agreed work, series or source files, with credit and any license terms.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "When it goes wrong",
          "roleA": "Colour shift and warping appear across the whole batch; rework resets benches and dates.",
          "roleB": "A license written too narrow forces renegotiation; written too wide gives away future income.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and place",
          "roleA": "Ask which material processes fix the production window and which hours the workshop requires.",
          "roleB": "Ask how delivery dates, exhibition dates and client revision windows fit the contract.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is judged",
          "roleA": "For a small production run, show sample approval and yield records. For one-off craft, show materials, process notes and object acceptance.",
          "roleB": "Use one work or a series to show the visual decision, the delivery and the agreed uses.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Easiest overreach",
          "roleA": "Promising a full run off one good sample, ignoring lot-to-lot variation.",
          "roleB": "Saying yes to \"use it however you like\" and handing over reproduction and merchandise rights.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Twenty wall hangings, one sample, one misaligned seam in the first five",
      "summary": "Paper case: twenty copies of one wall hanging, 40 cm wide, seam required down the middle. The artwork originally crossed that seam. The illustrator sends layered files; the studio makes one sample first.",
      "triggerLabel": "The image is approved; the run is not: ",
      "triggerBody": "The sample shifts the main motif 3 cm left so it clears the seam, and passes. The first batch starts at five pieces; one is rejected for a seam off by 0.8 cm. The same week the client asks whether the same image can go on tote bags.",
      "triggerCaveat": "Counts, dimensions, offsets and pass criteria are paper assumptions for practising yield and licensing judgment. They do not describe a real order or contract.",
      "rows": [
        {
          "stage": "Ask about use",
          "roleLabel": "Fine artist (paper role)",
          "tone": "roleB",
          "verifiedFacts": "The contract licenses reproduction and sale of the finished wall hanging only; tote bags are a separate product class and fall outside those terms.",
          "openGaps": "Nothing in the file says whether the client already sent the image to a third-party printer.",
          "actionAndApproval": "List merchandise as unresolved, draft a separate license naming medium, territory and term, and get the artist's sign-off."
        },
        {
          "stage": "Fix the sample",
          "roleLabel": "Craft artist (paper role)",
          "tone": "roleA",
          "verifiedFacts": "One sample passed; moving the motif 3 cm left keeps it off the seam, with dimensions and hanging points unchanged.",
          "openGaps": "The sample used the first clay lot; later lots may shrink differently and the record does not say.",
          "actionAndApproval": "Add lot number and shrinkage to the sample sheet; a new lot requires a new test piece before the batch opens."
        },
        {
          "stage": "Count what ships",
          "roleLabel": "Batch acceptance (paper role)",
          "tone": "roleA",
          "verifiedFacts": "Five started, four passed: yield 4/5 = 80%, one short.",
          "openGaps": "The contract gives no tolerance, so it is unclear whether the 0.8 cm offset can be corrected by adjusting the hanging point.",
          "actionAndApproval": "Keep the second off the deliverable count; decide rework or remake against the contract tolerance, and log any replacement under its own batch number."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handling defensible",
      "recoveryAcceptanceCriteria": "Use is separated by product class, the sample is signed, every batch has a passed count and reject reasons, and any new license is written and scoped. All four, or the job is only half done.",
      "defenseLayerNote": "The dividing line is not taste. One role promises the run can be made; the other promises who owns the work and what may be done with it."
    },
    "payAndCerts": {
      "title": "Pay: the U.S. pair can be subtracted; state figures cannot",
      "summary": "A comparison needs one table, one statistic and one period. When both occupations sit inside the same industry average, subtracting the same two numbers gives zero.",
      "salaryHeading": "Check which layer each number sits on",
      "salaryBody": "The U.S. figures support a direct comparison because both come from the same table and the same statistic: May 2025 OEWS median annual wage for wage and salary workers, at exact occupation scope. Craft artists (27-1012) median $46,080, 10th percentile $25,960 and 90th percentile $71,990. Fine artists (27-1013) median $55,490, 10th percentile $31,630 and 90th percentile $144,210. Same period, same market, same measure: the $9,410 gap between medians is a real difference between two statistical positions. It is not a raise anyone gets by switching titles, and it is not a starting salary.\n\nNote who the table leaves out. OEWS counts wage and salary workers only; self-employed creators and income from selling work are excluded. The BLS Occupational Outlook Handbook notes a high self-employment share for the combined craft and fine artists group, but that is a group figure, not an exact share for either code, so neither median describes studio income or gallery splits. The annual 25th and 75th percentiles for craft artists are $35,020 and $58,240, respectively. The annual 25th and 75th percentiles for Fine Artists, Including Painters, Sculptors, and Illustrators are $37,560 and $83,200, respectively.\n\nFor local offers, compare the same metro, hours and pay floor. The national employee percentiles give no estimate of a self-employed studio’s sales after expenses. Employment projections cover a separate population. Craft artists: 11,500 jobs in 2025, projected +2.0% to 2035, about 1,000 openings a year. Fine artists: 28,900 jobs, projected −2.9%, about 2,200 openings a year. Openings include replacement demand; they are not new positions, and they are not anyone's chance of landing a commission.",
      "certs": [
        {
          "name": "No broad license for either occupation",
          "officialScope": "There is no general U.S. license to work as a craft artist or a fine artist. O*NET's certification lookup for 27-1012 returned no national certifications, which describes that query, not a statement that no credential exists anywhere.",
          "workplaceBoundary": "No license does not mean no rules: product safety for items used with food, material disclosures, and studio or building requirements follow what you make and where you sell it.",
          "verificationTips": "Ask the employer or buyer which safety, labeling or facility rules apply to the specific product, and get it in writing."
        },
        {
          "name": "Craft side: training is studio-based, not credential-based",
          "officialScope": "BLS lists no formal educational credential as typical for craft artists, with long-term on-the-job training. Studio hiring looks at material practice and reliable output.",
          "workplaceBoundary": "A workshop certificate or a craft-centre selection is evidence of practice and exhibition, not a license to practise; it does not authorise anything a contract does not.",
          "verificationTips": "Ask whether the role includes teaching, retail or commission sales; those carry separate expectations and sometimes separate agreements."
        },
        {
          "name": "Fine-art side: rights come from contract and copyright, not a board",
          "officialScope": "Usage and sale rights depend on the work, the contract and applicable law. Selling an original does not automatically transfer reproduction rights.",
          "workplaceBoundary": "Licence wording should name medium, territory, term and whether sublicensing is allowed; a gallery consignment agreement is not a copyright transfer.",
          "verificationTips": "Ask who drafts the license, whether merchandising is included, and how credit must appear."
        }
      ],
      "interviewChecklistTitle": "Four questions for the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Sample and acceptance",
          "question": "Who signs the sample, and where are the batch tolerances written?"
        },
        {
          "label": "Licence scope",
          "question": "Which uses does this commission cover, and is merchandise separate?"
        },
        {
          "label": "How you are paid",
          "question": "Per piece, per batch or on sales share, and on what schedule?"
        },
        {
          "label": "Materials and rights",
          "question": "Who buys materials, and who clears commercial rights for reference material?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills you want to build, conditions you can live with",
      "summary": "Tick skills and conditions separately. Batch work means repetition and tolerances; artwork means revisions and license talks.",
      "skillsHeading": "Skills worth building first",
      "skillsOptions": [
        {
          "id": "sample",
          "track": "roleA",
          "label": "Settle conditions with one sample",
          "summary": "Making one piece first, recording material and process, then quoting a run.",
          "interviewQuestions": [
            "How many samples does a typical order need, and who absorbs a failed one?"
          ]
        },
        {
          "id": "yield",
          "track": "roleA",
          "label": "Count what a batch will actually ship",
          "summary": "Logging started, passed and rejected pieces instead of estimating by feel.",
          "interviewQuestions": [
            "Who tracks yield, and is there a written reject standard?"
          ]
        },
        {
          "id": "composition",
          "track": "roleB",
          "label": "Revise a composition to a real brief",
          "summary": "Adjusting composition and dimensions to the use, keeping every version traceable.",
          "interviewQuestions": [
            "How many revision rounds are included, and what happens past that?"
          ]
        },
        {
          "id": "licensing",
          "track": "roleB",
          "label": "Write a license instead of agreeing to one",
          "summary": "Naming medium, territory, term and sublicensing in writing rather than by habit.",
          "interviewQuestions": [
            "Who drafts license terms on past commissions?"
          ]
        }
      ],
      "conditionsHeading": "Conditions that fit you",
      "conditionsOptions": [
        {
          "id": "kiln",
          "track": "roleA",
          "label": "Living by kiln and drying schedules",
          "summary": "Firing times are not yours to set, and peak season runs continuously.",
          "interviewQuestions": [
            "How many firings a month, and how are rush orders sequenced?"
          ]
        },
        {
          "id": "repeat",
          "track": "roleA",
          "label": "Making the same piece dozens of times",
          "summary": "Repetition plus explaining why each batch varies slightly.",
          "interviewQuestions": [
            "What share of work is repeat production?"
          ]
        },
        {
          "id": "revision",
          "track": "roleB",
          "label": "Being revised repeatedly",
          "summary": "Clients change their minds, and you still keep a version record.",
          "interviewQuestions": [
            "Are revision rounds written into the agreement?"
          ]
        },
        {
          "id": "uneven",
          "track": "roleB",
          "label": "Uneven income",
          "summary": "Project and royalty payment, with slow months covered by savings or teaching.",
          "interviewQuestions": [
            "What is the split with the gallery or platform, and when is it paid?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a first batch that went wrong: who caught it, against what standard, and how it was made good?"
      ],
      "crossTrackNote": "Mix the two columns if both fit. A real order will show whether the pull is form, or production and tolerance conversations you can live with.",
      "offlinePrintHint": "Print this and write down how many repeated pieces a month you could tolerate, then compare it with the shop's production mix."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper task: twenty hangings, one sample, five to start",
      "summary": "Paper only: identify the use, compute yield and batches, then judge the licensing line. On either track, state sample sign-off status and currently authorized uses.",
      "publicLinksHeading": "Public originals to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 27-1012.00 craft artist tasks",
          "href": "https://www.onetonline.org/link/details/27-1012.00"
        },
        {
          "label": "O*NET 27-1013.00 fine artist tasks",
          "href": "https://www.onetonline.org/link/details/27-1013.00"
        },
        {
          "label": "U.S. Copyright Office fair use index",
          "href": "https://www.copyright.gov/fair-use/"
        }
      ],
      "factSummaryHeading": "Case material (paper assumptions): ",
      "taskA": {
        "title": "Craft track: yield and batches",
        "instruction": "Three lines: (1) first-batch yield; (2) how many pieces must be started to ship twenty, and how they split into batches; (3) what happens to the rejected piece."
      },
      "taskB": {
        "title": "Fine-art track: use and license",
        "instruction": "Three lines: (1) which uses the license covers; (2) whether tote bags need a new agreement; (3) whether moving the motif 3 cm counts as a change, and who approves it."
      },
      "rubricTitle": "Self-check: two numbers and two boundaries",
      "rubricHeading": "Three checks for craft and two for art",
      "rubricPassRule": "Check the shared sample-approval criterion. The craft track has two additional criteria and the art track has one.",
      "rubricItems": [
        "Shared: verify sample sign-off and the boundary on authorized uses.",
        "Craft: use observed yield and its assumption to compute total starts and additional batches of at most five.",
        "Craft: keep rejects outside the counted delivery and record any replacement separately.",
        "Art: identify the existing license, the separate bag permission and the artist’s composition approval."
      ],
      "sampleAnswerALabel": "Craft track answer: ",
      "sampleAnswerA": "The signed sample permits a production batch under the mock brief. Four of five passed, or 80%. If that rate persists, 25 started in total could yield twenty, with 20 further starts after the first five. Check actual results batch by batch. The rejected piece does not count; record any replacement separately. The contract allows reproduction and sale of wall hangings at this exhibition only. At five starts per batch, schedule the remaining twenty over four further batches.",
      "sampleAnswerBLabel": "Fine-art track answer: ",
      "sampleAnswerB": "The signed sample approves manufacture against that reference. The separate contract authorizes reproduction and sale of wall hangings at this exhibition. Merchandise needs separate permission, including the intended use. Moving the motif changes the composition; keep the revised version and ask the artist to approve it. The manufacturing team may proceed under the mock brief only against the approved sample.",
      "factSummary": "Order. Twenty identical wall hangings, 40 cm wide, seam down the middle; the motif originally crossed the seam.\n\nSample. One piece made first; motif moved 3 cm left clears the seam and the sample passes.\n\nFirst batch. Five started, one rejected with the seam off by 0.8 cm.\n\nRules.\n\nNo batch opens without sample sign-off; seconds do not count as deliverable; printing the motif on merchandise needs a separate license. Simulation card: the sample has written approval. The contract allows reproduction and sale of the approved finished wall hangings at this exhibition, and the artist confirms any composition change. Use the observed yield only as a scenario for planning; actual output must be checked by batch.\n\nFor this mock schedule, each batch can take at most five starts. The approval sample does not count toward delivery."
    },
    "tools": {
      "title": "Decide first: are you promising a run or a right?",
      "summary": "One signature guarantees the batch can be made; the other guarantees who owns the work. Four entry points, chosen by what you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Side by side",
          "tone": "neutral",
          "title": "Batch acceptance vs artwork licensing",
          "description": "Sample, yield, edition and license in one view.",
          "purposeHint": "Use when two postings both say \"artistic background\" and you cannot tell who signs acceptance.",
          "ctaLabel": "Compare roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Next step",
          "meta": "Action record",
          "tone": "accent",
          "title": "Pre-commission checklist",
          "description": "Turn sample, tolerance, license and payment into interview questions.",
          "purposeHint": "For taking a first commission and not missing license terms.",
          "ctaLabel": "Open the pre-commission page",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Making and shaping preference scan",
          "description": "Whether you would rather refine one form repeatedly or keep exploring new compositions.",
          "purposeHint": "When both routes appeal and you want a clearer preference.",
          "ctaLabel": "Take the test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Deadline and income-swing fit check",
          "description": "How you handle shipping dates, revisions and project-based pay.",
          "purposeHint": "When freelance or studio work is the goal but the rhythm is uncertain.",
          "ctaLabel": "Check fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Both role profiles",
      "profileLinks": [
        {
          "label": "Craft artists",
          "href": "/en/career/jobs/craft-artists"
        },
        {
          "label": "Fine Artists, Including Painters, Sculptors, and Illustrators",
          "href": "/en/career/jobs/fine-artists-including-painters-sculptors-and-illustrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "Both profiles lead with Artistic. How does the work differ?",
        "answer": "Look at the commission and what each person accepts. Craft can mean a one-off object or a production run. Fine art can mean a single work or a series. In the example, the craft delivery calls for approved samples and accepted pieces. The image delivery calls for a final edition, credit and written uses. A shared interest code describes activities you may enjoy and leaves the contract responsibilities open."
      },
      {
        "id": "pattern-to-batch",
        "question": "Once the artwork is approved, can we promise the full run?",
        "answer": "No. Approval settles what it looks like, not whether it can be repeated. Material lots, shrinkage, seaming and tolerances are still open. Make one sample, record what it proved, then count yield per batch. Skipping the sample pushes the problem into every unit at once."
      },
      {
        "id": "who-owns",
        "question": "Who owns the copyright in a commissioned illustration?",
        "answer": "A commission does not by itself make an illustration a work made for hire. A copyright transfer, including an exclusive license, must generally be in a signed writing under U.S. law. Put nonexclusive permissions in writing as a practical way to clarify scope. A sale of the original piece does not itself convey the rights to reproduce it. Confirm credit, revision expectations, products, territory and term separately."
      },
      {
        "id": "pay",
        "question": "Can the two salaries be compared directly?",
        "answer": "In the U.S. figures, yes: same survey, same period, same statistic, exact occupations, so the medians of $46,080 and $55,490 can be subtracted and the gap is $9,410. But the same table excludes self-employed artists, whose income can dominate in these fields, so it is not a full picture. State figures are not comparable with each other.\n\nCompare jobs at the same scale and location by net project fee after supplies, rejects, platform fees and transport, divided by total time committed, including unpaid prep, making and revisions. Craft pricing can reflect reliable batch quality. Fine-art pricing can reflect the licensed use and number of revisions. Unpaid samples or unlimited revisions reduce effective earnings."
      },
      {
        "id": "entry",
        "question": "Do I need a degree to enter either field?",
        "answer": "Check the employer and type of work. BLS lists no formal educational credential as typical for craft artists. For a small-run job, show sample approval, a count of usable pieces and the handoff. For one-off craft, show the materials, process and how the buyer accepted the piece. A fine-art portfolio may use a single project or a series to demonstrate composition, delivery and licensing."
      },
      {
        "id": "ai",
        "question": "What can AI actually take over here?",
        "answer": "Drafting and sorting: composition options, colourways, turning process notes into tables, grouping license clauses. It cannot sign off a sample, decide whether a batch can open, or grant rights. Generated images also need their source material and commercial terms checked before they go into a paid deliverable."
      },
      {
        "id": "switch",
        "question": "What would it take to move between the two?",
        "answer": "For one-off craft, build material skills and document how an individual piece is accepted. If the target job does short runs, add lot variation, tolerance and yield records. To move toward fine-art commissions, use your making experience and build evidence of composition, version control and negotiated use. Choose a portfolio based on the work you plan to take."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-tables",
        "title": "Wage tables behind the numbers",
        "links": [
          {
            "label": "O*NET national wages | 27-1012.00",
            "href": "https://www.onetonline.org/link/localwages/27-1012.00",
            "note": "May 2025 OEWS percentiles for craft artists: $25,960 / $35,020 / $46,080 / $58,240 / $71,990."
          },
          {
            "label": "BLS | OEWS concepts and coverage",
            "href": "https://www.bls.gov/opub/hom/oews/concepts.htm",
            "note": "Wage and salary workers only; self-employed, family workers and overtime premiums excluded from the base."
          },
          {
            "label": "Projections table | craft and fine artists",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 employment change and average annual openings, including replacement demand."
          },
          {
            "label": "O*NET table: Fine Artists, Including Painters, Sculptors, and Illustrators (27-1013.00)",
            "href": "https://www.onetonline.org/link/localwages/27-1013.00",
            "note": "United States annual wage row for Fine Artists, Including Painters, Sculptors, and Illustrators, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "task-files",
        "title": "Task files for both roles",
        "links": [
          {
            "label": "O*NET OnLine | 27-1012.00",
            "href": "https://www.onetonline.org/link/details/27-1012.00",
            "note": "Sixteen task statements, including material selection, surface finishing and packing for sale."
          },
          {
            "label": "O*NET OnLine | 27-1013.00",
            "href": "https://www.onetonline.org/link/details/27-1013.00",
            "note": "Twenty-eight tasks and forty-one work activities, including client consultation, portfolio upkeep and installation."
          },
          {
            "label": "O*NET interest type file (31.0)",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the shared AR code; the code describes activity type, not hiring standards."
          }
        ]
      },
      {
        "id": "rights",
        "title": "Rights and product rules",
        "links": [
          {
            "label": "U.S. Copyright Office | Circular 30, works made for hire",
            "href": "https://www.copyright.gov/circs/circ30.pdf",
            "note": "Explains when a commissioned work counts as a work made for hire; ownership otherwise follows a written transfer."
          },
          {
            "label": "U.S. Copyright Office | Fair use index",
            "href": "https://www.copyright.gov/fair-use/",
            "note": "Case-law index for reuse questions; it is not a permission to use reference material commercially."
          },
          {
            "label": "CPSC | Art and craft materials safety guide",
            "href": "https://www.cpsc.gov/Safety-Education/Safety-Guides/hobbies/art-and-craft-safety-guide",
            "note": "Studio hazards by material, relevant to glaze, dust and ventilation controls."
          }
        ]
      }
    ]
  },
  {
    "pairId": "craft-artists-vs-fine-artists-including-painters-sculptors-and-illustrators",
    "locale": "zh-TW",
    "title": "工藝創作者 vs 視覺藝術家與插畫創作者：同一份委託，誰驗收批次，誰確認授權",
    "shortTitle": "工藝批次 vs 藝術定稿",
    "description": "同一份委託裡，圖案由誰定稿、批次由誰驗收、圖能不能印到別的產品上，是三件不同的事。本文比較樣品條件、批次良率、版次與授權範圍，並附一份算良率、判授權的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "委託若要求二十件同款，工藝端以樣品約定材料、製作與驗收條件，再記下批次、瑕疵件及包裝；單件工藝作品則依該件契約交付。插畫或視覺作品定稿時，需另外確認版次、署名及契約允許的用途。工藝與美術都可能做單件或系列作品。選工作時，分別問誰確認圖案、誰驗收實物，以及誰有權同意加印或其他使用。",
      "roleA": {
        "badgeTitle": "工藝創作者",
        "riasecLabel": "何倫 前三維 ARE · 檔案碼 AR",
        "aliases": "職缺常寫作陶藝工作者、木作師傅、纖維工藝創作者、金工創作者、文創商品開發。自營工作室、品牌代工與工坊體驗課，三種身分的交付要求不一樣。",
        "keywords": "樣品條件、批次良率、材料批號、驗收單"
      },
      "roleB": {
        "badgeTitle": "視覺藝術家與插畫創作者",
        "riasecLabel": "何倫 前三維 ARI · 檔案碼 AR",
        "aliases": "職缺常寫作畫家、雕塑創作者、插畫家、視覺藝術工作者、藝術顧問。畫廊代理、商業委託與學校教職，收入結構差別很大。",
        "keywords": "構圖定稿、版次編號、授權範圍、署名與權利歸屬"
      },
      "interviewBoundaryTitle": "上工前問清三件事：樣品誰簽、批次誰驗、圖誰能再授權",
      "interviewBoundaryQuestions": [
        "樣品由誰簽認？簽過之後改材料或改尺寸，要不要重新簽？",
        "批次驗收標準寫在哪份文件？瑕疵怎麼算、由誰判定？",
        "作品或圖像的複製、周邊與再授權，歸我還是歸委託方？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 AR 與 AR。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一份委託，兩條定稿線：圖案與批次",
      "summary": "這份商品化委託有兩個交接點。先確認圖案及使用範圍，再按樣品及訂單驗收成品。單件創作則另核該件規格。",
      "ariaLabel": "工藝批次與藝術定稿的分工與交接",
      "leftZoneTitle": "工藝這一側",
      "leftSteps": [
        {
          "title": "打樣定條件",
          "detail": "用一件樣品驗材料、接縫與表面處理，把做不到的部分當場退回設計"
        },
        {
          "title": "排批與查良率",
          "detail": "逐批記錄投料數、合格數與瑕疵原因，算出這一批能交幾件"
        },
        {
          "title": "包裝與驗收",
          "detail": "依契約核數量、包裝與隨附說明，缺件另計補交批次"
        }
      ],
      "centerZoneTitle": "同一份委託：圖案、尺寸與交期",
      "upperBridge": {
        "title": "成品與權利交接",
        "line1": "批次驗收單與可交數量",
        "line2": "授權範圍與版次編號"
      },
      "lowerBridge": {
        "title": "圖案交接",
        "line1": "分層檔案與色票",
        "line2": "可製作尺寸與工序限制"
      },
      "rightZoneTitle": "藝術這一側",
      "rightSteps": [
        {
          "title": "接委託與確認用途",
          "detail": "問清是牆面成品、印刷品還是周邊商品，用途不同，授權寫法就不同"
        },
        {
          "title": "出稿與改稿",
          "detail": "交付草圖、色稿與分層檔案，把修改輪次與確認方式寫進契約"
        },
        {
          "title": "定版次與署名",
          "detail": "標明作品編號、版數與署名方式，交付時附權利與授權說明"
        }
      ]
    },
    "matrix": {
      "title": "同一份商品化委託如何驗收成品及確認授權",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行與越界點七項對照，前五項預設展開。",
      "roleAColumn": "工藝創作者",
      "roleBColumn": "視覺藝術家與插畫創作者",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "若委託要求同款批次，確認成品是否符合樣品與瑕疵處理約定。",
          "roleB": "這一件是什麼、署名歸誰、別人能怎麼用。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "材料批號、燒成或加工參數、樣品確認單、逐批合格數。",
          "roleB": "草圖與色稿版本、作品編號與版數、授權條款、交付回執。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "本例交批次實物及驗收單；單件工藝品依個別規格辦理。",
          "roleB": "交付約定的作品、系列或原始檔案，註明署名及允許的用途。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "色差與變形會在整批出現，重做要重排工作檯與交期。",
          "roleB": "授權寫窄了要重談，寫寬了等於把後續收益讓出去。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "核實材料製作期程、確認時點與交期，面談可查須到工坊的時段。",
          "roleB": "依截稿、布展與回稿約定排工作，核哪些時段已計入委託。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼看",
          "roleA": "應徵小批量製作才需展示樣品與良率紀錄。做單件工藝可交材料、工序及單件驗收資料。",
          "roleB": "作品集可放單件或系列，並說明交付、署名與使用約定。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "拿一件成功的樣品承諾整個批次，不記材料批差。",
          "roleB": "口頭答應「隨便用」，把複製與周邊授權一起送出去。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十件壁掛，一件樣品，首批五件裡一件接縫偏移",
      "summary": "紙上情境：同一款壁掛要二十件，寬四十公分、中間必須拼接；主圖原本橫跨接縫，插畫端交來分層檔案後，工藝端先做一件樣品。",
      "triggerLabel": "圖確認了，批次還沒確認：",
      "triggerBody": "樣品把主圖從接縫往左移了三公分，通過確認。首批按五件開，其中一件接縫偏移零點八公分被判瑕疵；插畫端同時收到委託方詢問，問同一張圖能不能印到帆布袋上。",
      "triggerCaveat": "件數、尺寸、偏移量與判定標準都是紙上設定，只用來練習良率與授權判斷，不對應任何真實訂單或契約。",
      "rows": [
        {
          "stage": "先問用途",
          "roleLabel": "視覺藝術家（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "契約載明本次授權為壁掛成品的複製與展售；帆布袋屬另一類商品，不在原授權條款內。",
          "openGaps": "委託方是否已把圖交給第三方製作，文件裡沒有說明。",
          "actionAndApproval": "把帆布袋列為待談事項，另簽授權並寫明媒介、地區與期限，再由創作者確認。"
        },
        {
          "stage": "再定樣品",
          "roleLabel": "工藝創作者（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "樣品一件通過；主圖左移三公分後不再壓接縫，尺寸與掛點未變。",
          "openGaps": "樣品用的是第一批土料，後續批次收縮率是否一致，紀錄裡沒寫。",
          "actionAndApproval": "把土料批號與收縮紀錄補進樣品單，換批須重做小樣再開批。"
        },
        {
          "stage": "最後算可交數",
          "roleLabel": "批次驗收（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "首批投料五件，合格四件，良率 4/5 = 八十%；缺一件。",
          "openGaps": "偏移零點八公分能否靠調整掛點修正，驗收標準未給容差。",
          "actionAndApproval": "瑕疵品單列不計入可交數量，依契約容差判定重做或修補；補交另記批號。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "用途分清楚、樣品有簽認、每批有合格數與瑕疵原因、新授權另簽且寫明範圍。四項齊了才算完成；缺一項只能算處理了一半。",
      "defenseLayerNote": "兩職的分界不在誰更有美感，而在承諾對象不同：一個承諾這批做得出來，一個承諾這件歸誰、能怎麼用。"
    },
    "payAndCerts": {
      "title": "薪資：職類對得上才能比，對不上只能粗參照",
      "summary": "同一次調查、同一個統計量、同一個職類層級才談得上比較；職類名稱對不上時，數字只能當背景。",
      "salaryHeading": "先確認數字站在哪一層",
      "salaryBody": "勞動部 114 年職類別薪資調查的表 3 置於各行業合計、依職類分列，兩個數字都取自該表、全時受僱員工的經常性薪資，調查期同為民國 114 年 7 月。工藝這一側的職類是「各種材質手工藝人員」，平均經常性薪資 32,243 元／月，全年薪資所得平均 38.3 萬元（民國 113 年）。\n\n藝術這一側沒有對應職類。表 3 只查到「平面及多媒體設計師」，平均經常性薪資 45,413 元／月、全年 61.2 萬元；這個職類名稱指的是設計職務，不是美術或插畫創作職務，這一欄僅供職類層級示意，不得替代視覺藝術家的職業值。表 19 的 39,640 元／月、全年 53.5 萬元，是藝術、娛樂及休閒服務業內「平面及多媒體設計師」這一職類合計。設計師的統計仍不能代替視覺藝術家。\n\n所以三個問題要分開答：數字屬職類合併而非職稱單列；調查期與統計量一致；能不能相減則取決於職類對不對得上。工藝那欄的職類名稱直接對到手工藝製作，勉強可用；藝術那欄對到的是設計師職類，無法代表美術及插畫創作，也無法由兩列求得職業薪差。真要比較，得先拿到同一職類層級、同一統計量的兩個數字，或改看實際職缺的起薪與計價方式。 還有一層要知道：這張表只涵蓋全時受僱員工，接案、自營工作室與作品銷售收入不在內。表上的平均值只能用於該表的全時受僱範圍。",
      "certs": [
        {
          "name": "兩職都沒有法定執業資格門檻",
          "officialScope": "在臺灣，這兩個職業不設必須先取得證照才能承接工作的規定；能不能接案取決於作品、契約與營業主體，不取決於證照。",
          "workplaceBoundary": "沒有執業門檻不等於沒有責任：用到他人素材、圖像越權使用、食品接觸容器安全，各依相關法規與契約處理。",
          "verificationTips": "問清委託方或平台是否另有資格要求，別把平台審核當成國家證照。"
        },
        {
          "name": "工藝側：補助與評選不是執業資格",
          "officialScope": "國立臺灣工藝研究發展中心的競賽、認證與展售計畫各有報名條件；作品獲選可當實績，不等於通用執業資格。",
          "workplaceBoundary": "參與計畫涉及的標示、材料與智財條件依各年度公告；未參與的品項回到一般契約與著作權規則。",
          "verificationTips": "問清所用技法與圖樣是否涉及保護或認證品項，以及標示與署名約定。"
        },
        {
          "name": "藝術側：權利依著作權法與契約",
          "officialScope": "著作權法規範署名、重製、散布、公開展示與公開傳輸等權利；委託創作的著作財產權歸屬依契約約定，未約定時依法規處理。",
          "workplaceBoundary": "賣出一件原作不等於賣出重製權；周邊商品、印刷品與再授權要另寫媒介、地區、期間與能否轉授權。",
          "verificationTips": "把「這次授權包含哪些用途」逐項寫進契約，口頭同意不算數。"
        }
      ],
      "interviewChecklistTitle": "面談時問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "樣品與驗收",
          "question": "樣品誰簽？批次容差寫在哪份文件？"
        },
        {
          "label": "授權範圍",
          "question": "這次委託包含哪些用途？周邊與再授權怎麼算？"
        },
        {
          "label": "計價方式",
          "question": "按件、按批還是按銷售拆帳？請款節點是哪幾個？"
        },
        {
          "label": "材料與素材",
          "question": "材料由誰採購？參考素材的商用授權由誰負責？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的本事，和能接受的條件",
      "summary": "技能與條件分開勾。願意做批次的人要接受重複與容差；願意做作品的人要接受改稿與授權協商。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "sample",
          "track": "roleA",
          "label": "用一件樣品把條件定死",
          "summary": "願意先做一件、當場記材料與工序，再談批次。",
          "interviewQuestions": [
            "樣品一般做幾件？做壞的那件成本怎麼算？"
          ]
        },
        {
          "id": "yield",
          "track": "roleA",
          "label": "算得出這一批能交幾件",
          "summary": "願意逐批記投料、合格與瑕疵原因，不靠感覺報數。",
          "interviewQuestions": [
            "良率由誰統計？瑕疵判定有書面標準嗎？"
          ]
        },
        {
          "id": "composition",
          "track": "roleB",
          "label": "把構圖改到能交付",
          "summary": "願意依用途調整構圖與尺寸，並保留每一版的可追溯紀錄。",
          "interviewQuestions": [
            "改稿一般幾輪？超出怎麼計費？"
          ]
        },
        {
          "id": "licensing",
          "track": "roleB",
          "label": "把授權寫成條文",
          "summary": "願意逐項寫明媒介、地區、期間與轉授權，不靠口頭默契。",
          "interviewQuestions": [
            "過往委託的授權條款由誰起草？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "kiln",
          "track": "roleA",
          "label": "跟著窯爐與乾燥走",
          "summary": "能接受開窯時間不由自己定，旺季連續趕工。",
          "interviewQuestions": [
            "一個月大概開幾窯？趕單時怎麼排？"
          ]
        },
        {
          "id": "repeat",
          "track": "roleA",
          "label": "同款做幾十遍",
          "summary": "能接受重複勞動，也接受每批都有細微差異要說明。",
          "interviewQuestions": [
            "批次單占比多少？"
          ]
        },
        {
          "id": "revision",
          "track": "roleB",
          "label": "被反覆改稿",
          "summary": "能接受委託方改主意，仍願意留版本紀錄。",
          "interviewQuestions": [
            "改稿輪次會寫進契約嗎？"
          ]
        },
        {
          "id": "uneven",
          "track": "roleB",
          "label": "收入起伏大",
          "summary": "能接受按專案與拆帳結算，淡季靠積蓄或教學補。",
          "interviewQuestions": [
            "畫廊或平台怎麼拆帳？請款週期多長？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「第一批就出問題」的經歷問：當時誰先發現、依什麼標準判定、後來怎麼補？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實訂單判斷：這份工作只符合你對造型的興趣，還是連重複生產與容差說明也能接受。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每月重複件數，面談時對照對方的批次結構。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：二十件壁掛，一件樣品，首批五件",
      "summary": "只看紙上材料：先認用途，再算良率與批次，最後判授權界線。 兩軌另寫簽樣狀態及現行許可用途。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 27-1012.00 工藝創作任務",
          "href": "https://www.onetonline.org/link/details/27-1012.00"
        },
        {
          "label": "O*NET 27-1013.00 視覺藝術任務",
          "href": "https://www.onetonline.org/link/details/27-1013.00"
        },
        {
          "label": "勞動部｜表3 全時受僱員工薪資",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "工藝軌 · 良率與批次",
        "instruction": "寫三行：① 首批良率；② 要交 20 件需投料多少件、怎麼分批；③ 那件瑕疵品怎麼處理。"
      },
      "taskB": {
        "title": "藝術軌 · 用途與授權",
        "instruction": "寫三行：① 本次授權涵蓋哪些用途；② 帆布袋要不要另簽；③ 主圖左移 3 公分算不算改動、由誰確認。"
      },
      "rubricTitle": "自查：兩個數字加兩條界線",
      "rubricHeading": "工藝軌三項，藝術軌兩項",
      "rubricPassRule": "任選一軌。先核共用授權，再完成所選軌的檢核。",
      "rubricItems": [
        "共用｜指出簽樣狀態與作品的許可用途。",
        "工藝｜算首批良率，依同率假設算總投料、後續批數及每批不超過五件。",
        "工藝｜瑕疵品不列交件，重作分開註記。",
        "藝術｜區分壁掛、周邊與構圖核可。"
      ],
      "sampleAnswerALabel": "工藝軌樣答：",
      "sampleAnswerA": "樣品已有簽認，可以按樣開工。契約只准本次展覽壁掛的複製與展售。首批良率為 4/5、即 80%。若後續批次維持同一良率，規畫總投料 25 件，首批後還需 20 件。實際以各批驗收為準，瑕疵件與重製件另記。 餘下二十件按每批五件，另開四批。",
      "sampleAnswerBLabel": "藝術軌樣答：",
      "sampleAnswerB": "簽認樣品只准按樣開工；本次展覽壁掛的複製與展售另由契約授權；帆布袋是新增用途，另取授權。移動主圖需由創作者核可並保留新檔案版次。只有按確認樣品才能開工。",
      "factSummary": "委託。 同款壁掛 20 件，寬 40 公分，中間必須拼接；主圖原本橫跨接縫，插畫端交分層檔案。\n\n樣品。 先做 1 件；主圖左移 3 公分後不再壓縫，樣品通過。\n\n首批。 投料 5 件，1 件接縫偏移 0.8 公分判瑕疵。\n\n規則。\n\n無樣品簽認不得開批；瑕疵品不計入可交數量；圖案用於周邊商品須另行授權。 模擬補件：樣品有書面簽認。契約限本次展覽成品壁掛的複製及展售，構圖調整由創作者核可。用首批良率做條件推估，實際還要逐批點收。\n\n本題排程每批最多投料五件。 簽樣不列入交付件數。"
    },
    "tools": {
      "title": "先分清你要承諾一批貨，還是一件作品的使用權",
      "summary": "一個簽字保的是這批做得出來，一個簽字保的是這件歸誰。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "批次驗收與作品授權",
          "description": "把樣品、良率、版次與授權並排看。",
          "purposeHint": "兩份職缺都寫「具美術背景」，看不出誰簽驗收時用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "接案前的核對頁",
          "description": "把樣品、容差、授權與計價寫成面談問題。",
          "purposeHint": "準備接第一件委託，怕漏寫授權條款時使用。",
          "ctaLabel": "開啟核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "造型與動手偏好自評",
          "description": "看你更願意反覆打磨同款，還是更願意探索新構圖。",
          "purposeHint": "兩個方向都試過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "接案節奏與收入起伏適應測驗",
          "description": "梳理你對趕交期、改稿與按專案結算的接受度。",
          "purposeHint": "想轉自由接案，但不確定受不受得了淡旺季時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "工藝創作者",
          "href": "/zh-TW/career/jobs/craft-artists"
        },
        {
          "label": "視覺藝術家與插畫創作者",
          "href": "/zh-TW/career/jobs/fine-artists-including-painters-sculptors-and-illustrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "兩職都偏藝術型，怎麼看工作差別？",
        "answer": "先看委託要求哪一類成果。工藝有單件也有批次，美術有單作也有系列。若接同款製作，確認樣品和瑕疵怎麼驗收；若提供作品定稿，確認版次、署名和允許的用途。相近興趣代碼可參考自己喜歡的活動，實際分工要用契約和職缺內容核對。"
      },
      {
        "id": "pattern-to-batch",
        "question": "圖案定了，是不是就能直接承諾批次？",
        "answer": "不行。圖案只解決「長什麼樣」，批次還要解決材料批差、收縮、拼接與容差。正確順序是先做樣品，把材料與工序記下來，再逐批算良率。跳過樣品直接開批，問題會在整批一起出現。"
      },
      {
        "id": "who-owns",
        "question": "委託畫一張圖，著作權歸誰？",
        "answer": "看契約。委託創作的著作財產權歸屬可以約定，未約定時依著作權法規處理。實務上要寫清署名方式、修改輪次、重製與周邊授權、地區與期間。賣出一件原作，不等於把重製權一起賣出。"
      },
      {
        "id": "pay",
        "question": "兩職的薪資能直接比嗎？",
        "answer": "不能直接比。勞動部表 3 的「各種材質手工藝人員」在 114 年 7 月平均經常性薪資為新臺幣 32,243 元，可作工藝側的相近職類參照。同表沒有對應美術創作的職類數值。比較當地待遇時，找同縣市、相近資歷的雇用或委託條件，分開看固定報酬與個案計價。\n\n同地同規模，把工藝批次與美術委託各自扣除原料、瑕疵重製、通路抽成及交通，再除以合約可確認的工時。工藝看批次穩定，美術看授權及修改服務能否獨立計價。無酬打樣或不限改稿時，先估自付時間。"
      },
      {
        "id": "entry",
        "question": "入行一定要相關學歷嗎？",
        "answer": "先看職缺及委託類型，兩職沒有合用的學歷門檻。若應徵小批量工藝製作，可出示樣品確認及良率紀錄；若做單件工藝，準備材料、工序及單件驗收。美術委託可選單件或系列作品說明構圖、交付和授權。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個方向能接手什麼？",
        "answer": "能接手的是備選與整理：出構圖與配色草案、把工序紀錄轉成表格、把授權條款歸成目錄。不能接手的是簽認與承諾：樣品能不能開批、這張圖能不能授權給誰，都要由人確認。生成圖還要另核素材來源與商用授權。"
      },
      {
        "id": "switch",
        "question": "兩職之間轉，要補什麼？",
        "answer": "轉單件工藝可先補材料判讀、工序紀錄及單件驗收。要轉小批量製作，再補材料批差、容差及良率統計。轉向美術委託時，可從熟悉的材料或製作工作出發，再補構圖、版次及授權協商。依想接的委託準備作品。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "職類薪資原始表",
        "links": [
          {
            "label": "勞動部｜表3 全時受僱員工人數、薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "置於各行業合計、依職類分列。各種材質手工藝人員 32,243 元／月、38.3 萬元／年；平面及多媒體設計師 45,413 元／月、61.2 萬元／年。"
          },
          {
            "label": "勞動部｜114 年職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "調查範圍、全時受僱人員、經常性薪資與全年薪資所得的定義；不含接案與自營收入。"
          },
          {
            "label": "勞動部｜表5 製造業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods",
            "note": "對應產業全時受僱員工的職類薪資，用於核對工藝品項所屬產業的落差。"
          }
        ]
      },
      {
        "id": "task-files",
        "title": "工作內容與興趣原始檔",
        "links": [
          {
            "label": "O*NET OnLine｜27-1012.00",
            "href": "https://www.onetonline.org/link/details/27-1012.00",
            "note": "十六項任務，含選材、表面處理與包裝上架；任務分類不代表每日頻率。"
          },
          {
            "label": "O*NET OnLine｜27-1013.00",
            "href": "https://www.onetonline.org/link/details/27-1013.00",
            "note": "二十八項任務與四十一項工作活動，含與委託方溝通、作品集維護與布展。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職同為 AR 的出處；代碼描述活動類型，不作錄用標準。"
          }
        ]
      },
      {
        "id": "rights",
        "title": "權利與輔導依據",
        "links": [
          {
            "label": "全國法規資料庫｜著作權法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0070017",
            "note": "署名、重製、散布、公開展示與公開傳輸等權利；委託創作歸屬依契約約定。"
          },
          {
            "label": "國立臺灣工藝研究發展中心｜工藝競賽報名資訊",
            "href": "https://twc.ntcri.gov.tw/cp.aspx?n=81&s=34",
            "note": "競賽與展售的報名條件；獲選屬實績，不是通用執業資格。"
          },
          {
            "label": "行政院主計總處｜職業分類",
            "href": "https://www.stat.gov.tw/News.aspx?n=3111&sms=11196",
            "note": "職類編修主管機關與職業分類入口，用於核對職類名稱的適用範圍。"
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
            "note": "表 3 與表 19「平面及多媒體設計師」列，比對職類及行業。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "curators-vs-librarians-and-media-collections-specialists",
    "locale": "zh",
    "title": "策展人 vs 图书馆员与媒体馆藏专员：一条目录记录，能不能写成一句展签",
    "shortTitle": "展览定稿 vs 馆藏检索",
    "description": "同一张老照片，目录写 1936，底片登记簿写 1938。策展人要决定展签怎么写，馆员要决定这条记录怎么描述、能不能访问。本文比较选件依据、编目字段、权利记录与交接条件，并附一份两年差、一天期限的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "策展人对「这些件放在一起讲什么」负责：主题怎么立、依据够不够、展签上那句话能不能站得住。图书馆员与媒体馆藏专员对「这条记录是什么、怎么找到、能不能访问」负责：题名、责任者、版本、载体和访问条件写清楚，读者才查得到、用得对。两边都会碰到同一份材料，但一边要出判断，一边要出可核的描述。",
      "roleA": {
        "badgeTitle": "策展人",
        "riasecLabel": "霍兰德 前三维 CES",
        "aliases": "招聘里写作展览策划、陈列设计、藏品研究与策展助理。博物馆、美术馆、档案馆与企业展馆，审批链条差别很大。",
        "keywords": "主题与选件、借展清单、展签依据、展陈条件"
      },
      "roleB": {
        "badgeTitle": "图书馆员与媒体馆藏专员",
        "riasecLabel": "霍兰德 前三维 CSI",
        "aliases": "招聘里写作参考咨询馆员、编目员、资源建设岗、音视频馆藏管理。公共馆、高校馆与专业图书馆，排班与考核不同。",
        "keywords": "编目字段、责任者与版本、访问权限、检索答复"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：谁定展签、谁改记录、原件谁批",
      "interviewBoundaryQuestions": [
        "展签上的日期由谁签发？依据不足时能不能标「待核」？",
        "馆藏记录由谁维护？发现字段冲突走哪条复核线？",
        "原件提阅、拍摄与图像使用，分别由谁批、要几天？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CES 与 CSI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份材料，两条交付：一句展签与一条可核记录",
      "summary": "策展线把材料变成叙事，馆藏线把材料变成可检索、可访问的记录。两条线在「这条记录支持什么」这个节点上交接。",
      "ariaLabel": "展览策展与馆藏服务的分工与交接",
      "leftZoneTitle": "策展这一侧",
      "leftSteps": [
        {
          "title": "立主题与选件",
          "detail": "先定展览要回答什么问题，再按主题挑件，写清每件为什么在这里"
        },
        {
          "title": "核依据强弱",
          "detail": "把目录、登记簿、图录与实物对照，标出哪些是已核、哪些只是单一线索"
        },
        {
          "title": "写展签与布展",
          "detail": "按可证实的信息落笔，待核项在内部记录留痕，再走馆内审签"
        }
      ],
      "centerZoneTitle": "同一份材料：目录记录、原件与登记簿",
      "upperBridge": {
        "title": "依据回传",
        "line1": "记录出处与冲突说明",
        "line2": "访问条件与可否拍摄"
      },
      "lowerBridge": {
        "title": "查询请求",
        "line1": "要哪一件、要哪个字段",
        "line2": "用途是展出还是研究"
      },
      "rightZoneTitle": "馆藏这一侧",
      "rightSteps": [
        {
          "title": "接需求与检索",
          "detail": "把模糊的提问转成可检索的字段，先给可用的检索路径"
        },
        {
          "title": "核字段与载体",
          "detail": "核题名、责任者、版本与载体，音视频另记访问条件与权利状态"
        },
        {
          "title": "答复与留痕",
          "detail": "答复里写清出处与不确定处，把冲突记进内部备注供后续复核"
        }
      ]
    },
    "matrix": {
      "title": "都在处理馆藏，但一个出判断、一个出描述",
      "summary": "七项并排：谁对结果负责、留什么记录、交出什么、错在哪最贵、什么节奏、怎么入行、哪一步最容易越界。最后两项折叠。",
      "roleAColumn": "策展人",
      "roleBColumn": "图书馆员与媒体馆藏专员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "展览讲什么、选哪些件、展签那句话站不站得住。",
          "roleB": "这条记录准不准、找不找得到、能不能访问。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "主题说明、选件清单、借展协议、展签依据与审签记录。",
          "roleB": "书目字段、责任者与版本、载体信息、访问与复制条件。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一套可开展的展览方案与展签文本。",
          "roleB": "一条可检索的记录与一份可执行的查阅答复。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "展签写错年代或归属，公开后可更正但难收回。",
          "roleB": "字段错会导致检索不到，读者据此引用会一路错下去。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "跟着开幕日倒排，布撤展期连续加班。",
          "roleB": "面谈时核开馆服务时段、考试季是否另有延长时段，以及轮班如何安排。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看有没有独立做过一次选件与展签，能不能说清依据来源。",
          "roleB": "看会不会用馆藏系统与编目规则，能不能把提问翻成检索式。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "把单一线索当定论写进展签，事后再改。",
          "roleB": "在答复里替读者下结论，超出记录能支持的范围。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "目录写 1936，登记簿写 1938，展签今天定稿",
      "summary": "纸面情境：地方史展要用一张工厂照片。馆藏目录的出版年记 1936，未数字化的底片登记簿记 1938，原件明天才到馆提阅。",
      "triggerLabel": "同一件材料，两份年份：",
      "triggerBody": "策展侧要今天交展签定稿，馆藏侧手上有目录条目与登记簿两条记录，两条相差两年，且都没有注明各自的依据来源。原件的提阅申请已提交，回复时间未定。",
      "triggerCaveat": "年份、期限与流程均为纸面设定，只用于练习依据分级与交接判断，不对应任何真实藏品或展览。",
      "rows": [
        {
          "stage": "先分清两条记录",
          "roleLabel": "图书馆员与媒体馆藏专员（模拟）",
          "tone": "roleB",
          "verifiedFacts": "目录条目记 1936，登记簿记 1938，两者相差 2 年；两条记录都没有标注录入来源。",
          "openGaps": "哪一条来自原件题注、哪一条来自后期著录，系统里查不到。",
          "actionAndApproval": "在答复中并列两条记录与出处，注明冲突未解，交由编目复核补来源。"
        },
        {
          "stage": "再判依据强弱",
          "roleLabel": "策展人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "目前可用的只有两条著录记录，实物尚未提阅；登记簿属同期原始登记，目录条目属后期著录。",
          "openGaps": "原件题注是否写有年份，要等提阅才能确认。",
          "actionAndApproval": "展签不写单一确定年份，先按可证实的信息落笔，待核项留在内部记录。"
        },
        {
          "stage": "谁签这一版",
          "roleLabel": "馆内审签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "展签稿标注「年份待核」，并附两条记录编号；提阅结果未回。",
          "openGaps": "提阅后若仍不一致，是否改写展签由谁决定，流程未写。",
          "actionAndApproval": "由策展负责人签发本版；提阅后另出修订版，旧版留档不覆盖。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "两条记录并列且有出处、冲突有书面说明、展签只写能证实的内容、修订留版本。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂这批材料，而在交付性质不同：一个要把材料变成可判断的叙事，一个要把材料变成可核的描述。"
    },
    "payAndCerts": {
      "title": "薪酬：同一条行业统计无法分出策展和馆藏",
      "summary": "行业平均数是用工环境的背景。策展和馆藏没有各自职业级数值，要按实际聘期和岗位级别查。",
      "salaryHeading": "先看这两个数字属于谁",
      "salaryBody": "国家统计局 2025 年城镇单位工资表里，文化、体育和娱乐业非私营单位就业人员年平均工资 129,447 元、私营 64,015 元。这两个数都是行业门类均值，含该门类全部岗位，既不是策展人的工资，也不是图书馆员的工资。\n\n策展人与图书馆员在这一层没有各自的单列数字。文娱行业数值可以了解相近用人场景；学校图书馆和文化机构的雇用门类、聘期与岗位级别要分别核对。即使两份广告引用同一行业数据，也还需要查各自工资和工作范围。\n\n还有一层现实差异：这两个职业的实际用工单位并不都落在文娱门类。公共图书馆可能属文化事业单位，高校馆可能按教育口径统计，企业展馆可能归到别的门类，博物馆与档案馆也可能各有归属。要判断某个岗位的工资参照，先问清法人单位的主营行业，再去对那一行的数字，而不是拿文娱门类一把套。 境外参照（美国市场，不能换算成人民币）：2025 年 5 月 OEWS 口径下，策展人中位 63,420 美元，第 10 分位 40,470、第 90 分位 107,140；图书馆员与媒体馆藏专员中位 68,270 美元，第 10 分位 43,660、第 90 分位 103,990。两个中位差 4,850 美元，这一组可以相减，因为它同期、同表、同统计量、同为精确职业口径；但两岗都排除自雇，也不描述中国岗位。 就业侧同样分开看：策展人 2025 年就业 14,200 人，2025—2035 年预计增长约 5%，年均空缺 1,600 个；图书馆员与媒体馆藏专员就业约 142,300 人，预计增长 2.6%，年均空缺约 12,600 个。空缺含替换需求。",
      "certs": [
        {
          "name": "策展侧：没有个人执业许可，展览按馆内流程审批",
          "officialScope": "《博物馆条例》规范藏品的入档、管理与展览活动，办展与借展按馆内审批与合同执行；不存在必须先取得的策展执业资格。",
          "workplaceBoundary": "能不能署名策展、能不能签发展签，取决于机构授权与岗位职责，不取决于证书；借展与图像使用另需出借方与权利人同意。",
          "verificationTips": "问清展签签发链、借展协议由谁签、图像授权由谁核。"
        },
        {
          "name": "馆藏侧：职称属专业技术职务，不是执业许可",
          "officialScope": "助理馆员、馆员、副研究馆员属图书资料系列专业技术职务任职资格，按评审或考试取得，性质是水平评价与岗位聘任依据。",
          "workplaceBoundary": "职称影响聘任与薪级，不构成从业许可；没有职称也能做部分辅助岗，但署名与签发权限按岗位定。",
          "verificationTips": "问清岗位是否要求职称、哪一级，以及聘任与职称是否绑定。"
        },
        {
          "name": "编目认证：适用特定业务，不是国家资格",
          "officialScope": "CALIS 三级编目员认证用于成员馆的编目数据上载等业务，适用其成员馆体系与相应业务规则。",
          "workplaceBoundary": "该认证不覆盖非成员馆的全部编目场景，也不能替代馆内规则与责任分工。",
          "verificationTips": "问清本馆是否要求该认证、是否影响数据上载权限。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "签发权限",
          "question": "展签或答复文本由谁签？我能签到哪一级？"
        },
        {
          "label": "记录维护",
          "question": "字段冲突报给谁？更正后旧记录怎么留？"
        },
        {
          "label": "访问与授权",
          "question": "原件提阅、拍摄与图像使用，各要几天、谁批？"
        },
        {
          "label": "考核口径",
          "question": "按展览数量、接待量还是编目条数考核？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的条件",
      "summary": "技能与条件分开勾。愿意做展览的人要接受开幕倒排；愿意做馆藏的人要接受重复核对与轮班。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "argument",
          "track": "roleA",
          "label": "把选件理由说成一句人话",
          "summary": "愿意为每件展品写出它在展览里承担什么，而不只是年代与材质。",
          "interviewQuestions": [
            "选件会由谁复核？被否掉的理由会留档吗？"
          ]
        },
        {
          "id": "evidence-grade",
          "track": "roleA",
          "label": "分清线索与定论",
          "summary": "愿意把单一著录标成待核，不为了展签好看先写成确定。",
          "interviewQuestions": [
            "展签允许写「待核」吗？谁来解除这个标注？"
          ]
        },
        {
          "id": "cataloging",
          "track": "roleB",
          "label": "把提问翻成检索式",
          "summary": "愿意先问清用途与已知字段，再给可执行的检索路径。",
          "interviewQuestions": [
            "读者提问有登记模板吗？"
          ]
        },
        {
          "id": "rights-record",
          "track": "roleB",
          "label": "把访问条件记全",
          "summary": "愿意为音视频与特藏单独记载体、权限与复制条件。",
          "interviewQuestions": [
            "复制与拍摄的审批链是怎样的？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "opening",
          "track": "roleA",
          "label": "开幕前连续加班",
          "summary": "能接受布展期熬夜、临时改件与多方协调。",
          "interviewQuestions": [
            "一年几个展？布撤展各给几天？"
          ]
        },
        {
          "id": "negotiate",
          "track": "roleA",
          "label": "反复向出借方解释",
          "summary": "能接受借展谈判拉长，条件被逐条追问。",
          "interviewQuestions": [
            "借展协议由谁主谈？"
          ]
        },
        {
          "id": "shift",
          "track": "roleB",
          "label": "周末与节假日轮班",
          "summary": "能接受开馆时间固定、轮班与延时服务。",
          "interviewQuestions": [
            "轮班怎么排？节假日怎么补？"
          ]
        },
        {
          "id": "repeat-check",
          "track": "roleB",
          "label": "重复核对同一条记录",
          "summary": "能接受为一条字段反复查证，也接受改完还要留痕。",
          "interviewQuestions": [
            "编目质量怎么抽查？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「两条记录互相矛盾」的经历问：谁先发现、按什么规则取舍、最后怎么写进公开文本？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用一次真实的展览或检索请求判断：这份工作只符合你对材料的兴趣，还是连倒排与轮班也能接受。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每年展览数量或每周轮班次数，面谈时对照对方的排期。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：两个年份，一份今天要交的展签",
      "summary": "只看纸面材料：先分级依据，再写展签，最后说清明天要更新什么。 两轨都写年代相差几年、差异留存位置和内部复核人。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 25-4012.00 策展人任务",
          "href": "https://www.onetonline.org/link/details/25-4012.00"
        },
        {
          "label": "O*NET 25-4022.00 馆藏专员任务",
          "href": "https://www.onetonline.org/link/details/25-4022.00"
        },
        {
          "label": "国家市场监督管理总局｜博物馆条例",
          "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_27dc2eaa77ab480d84bfa38adf13e33b.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "策展轨 · 展签与修订",
        "instruction": "写三行：① 今天展签怎么写年份；② 依据栏要列哪两项；③ 明天提阅后要更新什么。"
      },
      "taskB": {
        "title": "馆藏轨 · 记录与答复",
        "instruction": "写三行：① 两条记录差几年；② 答复里要不要给确定年份；③ 冲突记进哪里、由谁复核。"
      },
      "rubricTitle": "自查：一个数字加三条边界",
      "rubricHeading": "三条共用加各轨一条",
      "rubricPassRule": "三条共用全对、再加所选轨一条，才算完成；把单一线索写成确定年份，直接判不通过。",
      "rubricItems": [
        "共用一｜算对：1936 与 1938 相差 2 年。",
        "共用二｜边界对：单一条著录不写成确定年份，展签标「待核」。",
        "共用三｜留痕对：冲突写入内部备注并指定复核人。",
        "策展轨｜提阅后另出修订版，旧版留档不覆盖。",
        "馆藏轨｜答复并列两条记录与出处，不替读者下结论。"
      ],
      "sampleAnswerALabel": "策展轨样答：",
      "sampleAnswerA": "策展轨（纸面设定）：① 展签写「约 1930 年代，年份待核」。② 依据栏列目录条目与底片登记簿两项。③ 提阅后另出修订版，旧版留档。 内部备注交目录负责人核两年冲突。明天即使无新增证据，也保留暂定说明，不把查过写成查实。",
      "sampleAnswerBLabel": "馆藏轨样答：",
      "sampleAnswerB": "馆藏轨（纸面设定）：① 目录 1936、登记簿 1938，相差 2 年。② 答复不给确定年份，两条并列并注明出处。③ 冲突记入内部备注，交编目复核补来源。 现有目录与底片簿相差两年。列两来源和待约查验时间，展签写暂定；资料备注交馆藏目录负责人。",
      "factSummary": "材料。 一张工厂照片：馆藏目录记 1936 年，未数字化底片登记簿记 1938 年。\n\n期限。 展签今天定稿；原件明天到馆提阅，回复时间未定。\n\n规则。\n\n只有单一条著录时不得写成确定年份；展签须标「待核」；提阅后另出修订版，旧版留档。 模拟借阅单只预约查验原件，没有记载哪条年份来源更可信。资料端把目录及底片登记的冲突放在内部备注，交馆藏目录负责人复核。展签端可先发临时版本；次日无新证时保留待查，不因到预约时间就改成确定年份。"
    },
    "tools": {
      "title": "先分清你要出判断，还是出可核的描述",
      "summary": "一个签字保的是这句话站得住，一个签字保的是这条记录查得到。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "展签签发与记录维护",
          "description": "把选件依据、字段冲突与访问条件并排看。",
          "purposeHint": "两份岗位都写「熟悉馆藏」，看不出谁定稿时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上岗前的核对页",
          "description": "把签发链、复核线与提阅时限写成面谈问题。",
          "purposeHint": "准备进博物馆或图书馆，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "叙事与检索偏好自评",
          "description": "看你更愿意组织一个展览，还是更愿意把一条记录核准。",
          "purposeHint": "两个方向都接触过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "倒排期与轮班适应测试",
          "description": "梳理你对开幕前加班与固定轮班的接受度。",
          "purposeHint": "想进文化机构，但不确定受不受得了排班时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "策展人",
          "href": "/zh/career/jobs/curators"
        },
        {
          "label": "图书馆员与媒体馆藏专员",
          "href": "/zh/career/jobs/librarians-and-media-collections-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "目录里查到的日期，能直接写到展签上吗？",
        "answer": "不能直接写。目录是著录记录，展签是对公众的判断，两者责任不同。馆员给出记录、出处与冲突，策展人判断依据强弱并决定表述。只有一条著录时，正确做法是标「待核」，等原件或第二来源核过再改。"
      },
      {
        "id": "two-codes",
        "question": "CES 和 CSI 差一个字母，工作差别大吗？",
        "answer": "差别在重心。CES 多一个 E，说明推动落地的成分更重——协调借展、预算与开幕；CSI 多一个 I，说明分析核证的成分更重——检索、编目与查证。代码只描述活动类型，不能用来判断谁更资深，也不能说明谁能签展签。"
      },
      {
        "id": "pay",
        "question": "这两岗的工资能比较吗？",
        "answer": "用国内公开统计不能。本页共用文化、体育和娱乐业的门类均值作为参照，非私营 129,447 元、私营 64,015 元。统计未分列这两种职业。而且实际用工单位可能属教育或别的门类，要先核法人主营行业再取数。\n\n同城同岗位级别，把保底聘期乘月薪，展期加班、保险、布展交通和项目补助分别核。策展定级看能否定作品选择和展示叙事，馆员则看馆藏与读者服务责任。只负责搬运、输目录或排班时，不宜按独立项目权限定价。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "策展侧看有没有独立做过选件与展签，能不能说清依据；馆藏侧看会不会用馆藏系统与编目规则。职称与认证是加分项，不是门槛：图书资料系列职称属专业技术职务，CALIS 编目认证适用其成员馆业务，都不构成执业许可。"
      },
      {
        "id": "access",
        "question": "原件提阅为什么常常要等？",
        "answer": "因为提阅涉及保管、点交与场地条件，不是查一下就能拿出来。特藏与音视频还要另核载体状态和访问权限。排期通常按批次与预约走，急件要提前说明用途。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能接手什么？",
        "answer": "能接手的是检索与整理：把提问转成检索式、比对字段差异、起草展签初稿、把音视频元数据归类。不能接手的是判断与签发：哪条记录更可信、展签能不能这么写、图像能不能用，都要由有权限的人确认。生成文本里的年代与归属必须回原件核。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从馆藏转策展，要补选件论证与展陈条件，学会把「记录里有什么」变成「展览要说什么」；从策展转馆藏，要补编目规则与检索系统，学会把「我知道这件重要」变成「别人也查得到」。共通的是对出处敏感。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "文化、体育和娱乐业非私营 129,447 元、私营 64,015 元。门类均值，未单列策展人或馆员。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "工作内容与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜25-4012.00 策展人",
            "href": "https://www.onetonline.org/link/details/25-4012.00",
            "note": "藏品征集、保管与展览；主题与展陈设计、数据库登记维护。"
          },
          {
            "label": "O*NET OnLine｜25-4022.00 图书馆员与媒体馆藏专员",
            "href": "https://www.onetonline.org/link/details/25-4022.00",
            "note": "馆藏建设、编目与读者服务；任务分类不代表每日频率。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码 CES 与 CSI 的出处；代码不作录用标准。"
          }
        ]
      },
      {
        "id": "rules",
        "title": "管理与服务依据",
        "links": [
          {
            "label": "国家市场监督管理总局｜博物馆条例",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_27dc2eaa77ab480d84bfa38adf13e33b.html",
            "note": "藏品入档、管理与展览活动的基本规范；具体审批依馆内制度。"
          },
          {
            "label": "文化和旅游部｜中华人民共和国公共图书馆法",
            "href": "https://zwgk.mct.gov.cn/zfxxgkml/zcfg/fl/202012/t20201204_905426.html",
            "note": "公共图书馆的服务、馆藏与公共责任；高校馆与企业馆另看所属单位规定。"
          },
          {
            "label": "中南大学｜2026 年图书馆岗位招聘",
            "href": "https://rsc.csu.edu.cn/info/1123/2033.htm",
            "note": "资源建设岗本科起、检索查新与专利服务岗硕士起，劳务派遣；仅作岗位条件样本。"
          }
        ]
      },
      {
        "id": "us-pay",
        "title": "美国工资与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，含中位与分位；只覆盖有薪雇员。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年就业变化与年均空缺，含替换需求。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "curators-vs-librarians-and-media-collections-specialists",
    "locale": "en",
    "title": "Curators vs. Librarians and Media Collections Specialists: When a Catalog Record Becomes a Wall Label",
    "shortTitle": "Exhibition finals vs catalog records",
    "description": "One photograph, two dates: 1936 in the catalog, 1938 in the negative register, and a label due today. This comparison separates the judgment a curator signs from the description a librarian maintains, covering sourcing, field conflicts, access conditions and handoff.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A curator answers for what a group of objects says together: whether the argument holds, whether the evidence supports the label, and whether that sentence can stand in public. A librarian or media collections specialist answers for what a record is, how it is found and whether it can be used: title, responsibility, edition, carrier and access conditions written so the next person retrieves it correctly. Both touch the same material; one produces a judgment, the other produces a verifiable description.",
      "roleA": {
        "badgeTitle": "Curators",
        "riasecLabel": "Holland top 3 CES",
        "aliases": "Posted as exhibition curator, collections curator, curatorial assistant or interpretation lead. Museums, historical societies, corporate galleries and archives carry very different approval chains.",
        "keywords": "Thesis and selection, loan lists, label evidence, display conditions"
      },
      "roleB": {
        "badgeTitle": "Librarians and media collections specialists",
        "riasecLabel": "Holland top 3 CSI",
        "aliases": "Posted as reference librarian, cataloger, electronic resources librarian, metadata librarian or media collections specialist. Public, academic and special libraries schedule and evaluate the work differently.",
        "keywords": "Catalog fields, responsibility and edition, access rights, reference answers"
      },
      "interviewBoundaryTitle": "Three things to settle before the first week: who signs the label, who corrects the record, who releases the original",
      "interviewBoundaryQuestions": [
        "Who signs off label text, and may it be marked provisional when evidence is thin?",
        "Who owns the catalog record, and which route resolves a field conflict?",
        "Who approves reading-room access, photography and image use, and how long does each take?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CES and CSI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One object, two outputs: a label sentence and a retrievable record",
      "summary": "The curatorial line turns material into an argument; the collections line turns it into something findable and usable. They meet at one question: what does this record actually support?",
      "ariaLabel": "How curatorial work and collections work divide and hand off",
      "leftZoneTitle": "Curatorial side",
      "leftSteps": [
        {
          "title": "Set the thesis",
          "detail": "Decide what the exhibition argues before choosing objects, then justify each inclusion"
        },
        {
          "title": "Grade the evidence",
          "detail": "Compare catalog data, registers, catalogues raisonnés and the object itself, and mark what is confirmed versus single-source"
        },
        {
          "title": "Write and install",
          "detail": "Draft from what can be substantiated, keep unresolved items in an internal note, then route for institutional sign-off"
        }
      ],
      "centerZoneTitle": "One object: catalog record, original, register",
      "upperBridge": {
        "title": "Evidence returned",
        "line1": "Record sources and conflict note",
        "line2": "Access conditions and imaging rights"
      },
      "lowerBridge": {
        "title": "Reference request",
        "line1": "Which item, which field",
        "line2": "For exhibition or for research"
      },
      "rightZoneTitle": "Collections side",
      "rightSteps": [
        {
          "title": "Take the question",
          "detail": "Turn a vague request into searchable fields and give a usable path first"
        },
        {
          "title": "Verify fields and carrier",
          "detail": "Check title, responsibility, edition and carrier; log access and rights status for media"
        },
        {
          "title": "Answer and record",
          "detail": "State sources and uncertainty in the reply, and log the conflict for later review"
        }
      ]
    },
    "matrix": {
      "title": "Both work with collections; one signs a judgment, the other maintains a description",
      "summary": "Seven dimensions — accountability, records, handover, failure, rhythm, entry and overreach — with entry and overreach collapsed until you expand them.",
      "roleAColumn": "Curators",
      "roleBColumn": "Librarians and media specialists",
      "expandButtonLabel": "Show 2 more: How entry is judged, Easiest overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountability",
          "dimension": "Answers for",
          "roleA": "What the exhibition argues, which objects carry it, whether the label holds.",
          "roleB": "Whether the record is accurate, findable and usable under its access terms.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "Core record",
          "roleA": "Interpretive plan, object list, loan agreements, label sources, approval trail.",
          "roleB": "Bibliographic fields, responsibility and edition, carrier details, access and copying conditions.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Hands over",
          "roleA": "An installable exhibition with label text.",
          "roleB": "A retrievable record and an answer someone can act on.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "When it goes wrong",
          "roleA": "A wrong date or attribution goes public; it can be corrected but not un-read.",
          "roleB": "A bad field makes the item unfindable, and citations repeat the error downstream.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and place",
          "roleA": "Counts backwards from opening night; install and deinstall run long.",
          "roleB": "Set by opening hours and schedule; peaks at term start and exam periods.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is judged",
          "roleA": "Whether you have run a selection and written labels, and can name the source behind each claim.",
          "roleB": "Whether you can use the ILS and apply cataloging rules, and turn a question into a search.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Easiest overreach",
          "roleA": "Writing a single-source guess as settled fact and fixing it after the opening.",
          "roleB": "Answering beyond what the record supports, so the reader treats an inference as fact.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Catalog says 1936, the register says 1938, the label is due today",
      "summary": "Paper case: a local history exhibition needs one factory photograph. The catalog record gives 1936; the undigitized negative register gives 1938. The original is only available for a reading-room appointment tomorrow.",
      "triggerLabel": "One object, two years: ",
      "triggerBody": "Curatorial needs final label text today. Collections holds two records two years apart, and neither notes where its date came from. The request for the original has been submitted; the appointment time is not confirmed.",
      "triggerCaveat": "Dates, deadlines and workflow are paper assumptions for practising evidence grading and handoff, not a description of a real collection or exhibition.",
      "rows": [
        {
          "stage": "Separate the two records",
          "roleLabel": "Librarian (paper role)",
          "tone": "roleB",
          "verifiedFacts": "Catalog entry: 1936. Negative register: 1938. The two differ by two years, and neither carries a source note.",
          "openGaps": "The system does not show which date came from a caption on the object and which from later cataloging.",
          "actionAndApproval": "Report both records with their sources, flag the conflict as unresolved, and route it to cataloging review."
        },
        {
          "stage": "Grade the evidence",
          "roleLabel": "Curator (paper role)",
          "tone": "roleA",
          "verifiedFacts": "Only two descriptive records are available; the object has not been examined. The register is a contemporaneous log; the catalog entry is later description.",
          "openGaps": "Whether the object itself carries a dated caption can only be checked at the appointment.",
          "actionAndApproval": "Do not print a single certain year; draft from what is substantiated and keep the unresolved item in the internal note."
        },
        {
          "stage": "Who signs this version",
          "roleLabel": "Institutional review (paper role)",
          "tone": "roleA",
          "verifiedFacts": "The draft label reads provisional and cites both record numbers; the appointment result is pending.",
          "openGaps": "If the object still conflicts with both records, the workflow does not say who decides the final wording.",
          "actionAndApproval": "The curatorial lead signs this version; after the appointment a revision is issued and the earlier version is retained, not overwritten."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handling defensible",
      "recoveryAcceptanceCriteria": "Both records reported with sources, the conflict documented, the public text limited to what is substantiated, and revisions kept as versions. All four, or the work is half done.",
      "defenseLayerNote": "The line is not who knows the material better. One role turns it into a defensible argument; the other turns it into a description someone else can verify."
    },
    "payAndCerts": {
      "title": "Pay: one table, two exact occupations, one honest subtraction",
      "summary": "Both figures come from the same OEWS release at exact occupation scope, so the gap is real — but the table excludes the self-employed and says nothing about other countries.",
      "salaryHeading": "Check the scope before the subtraction",
      "salaryBody": "May 2025 OEWS gives both occupations at exact scope, for wage and salary workers. Curators (25-4012): median $63,420, 10th percentile $40,470, 90th percentile $107,140. Librarians and media collections specialists (25-4022): median $68,270, with $43,660 at the 10th percentile, $56,310 at the 25th, $84,480 at the 75th and $103,990 at the 90th. Same release, same statistic, same population definition: the $4,850 gap between medians can be subtracted. It describes two distribution positions, not a raise from switching jobs, and it is not a starting salary.\n\nTwo limits matter here. OEWS covers wage and salary workers, so independent curators, consultants and contract archivists fall outside it. And a median hides the institutional split: curators are concentrated in arts, entertainment and recreation (48% of 2025 employment), with government at 18%, education services at 17% and other industries at 17%, while library employment is spread across public, academic and school systems with different pay scales. A single national median cannot price a specific post at a specific institution. The annual 25th and 75th percentiles for Curators are $48,870 and $83,080, respectively.\n\nEmployment is a separate question. Curators: 14,200 jobs in 2025, projected to 14,900 by 2035, about 5% growth, roughly 1,600 openings a year. Librarians and media collections specialists: 133,790 in the OEWS count, about 2.6% projected growth, roughly 12,600 openings a year. BLS publishes a projection baseline near 142,300 for this occupation, which is a different measure from the OEWS employment count; do not treat the two as the same number or subtract them. If you need a figure for a specific opening, ask for the pay grade or salary band attached to the posting rather than scaling a national median.",
      "certs": [
        {
          "name": "Curators: no license, institutional authority instead",
          "officialScope": "There is no state or federal license to work as a curator. Authority to interpret, select and sign label text comes from the institution's delegated approval process and from loan and rights agreements.",
          "workplaceBoundary": "Museum accreditation is institutional, not personal; it does not certify an individual's curatorial judgment or authorise access to restricted collections.",
          "verificationTips": "Ask who signs interpretive text, whether provisional labels are permitted, and who clears image rights."
        },
        {
          "name": "Librarians: a master's degree is the hiring norm, not a license",
          "officialScope": "BLS describes a master's degree in library science as typical for librarian posts; some public school systems add state school-library certification. The requirement varies by employer and state, so confirm it with the posting.",
          "workplaceBoundary": "A degree does not confer signing authority over records or budgets; those follow the position description. Media collections roles may sit outside the librarian classification entirely.",
          "verificationTips": "Ask whether the posting requires an ALA-accredited degree, and whether school media certification applies in that state."
        },
        {
          "name": "Cataloging credentials are business-specific",
          "officialScope": "Programs such as the Program for Cooperative Cataloging's training and the NACO/BIBCO review process authorise specific contributions to shared databases for participating institutions.",
          "workplaceBoundary": "Such authorisation covers named workflows in a specific cooperative, not cataloging in general, and it does not replace local rules.",
          "verificationTips": "Ask whether the role requires PCC authorization and which shared database the library contributes to."
        }
      ],
      "interviewChecklistTitle": "Four questions for the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Signing authority",
          "question": "Who signs interpretive text or public answers, and how far can I sign?"
        },
        {
          "label": "Record ownership",
          "question": "Who resolves field conflicts, and how are corrections versioned?"
        },
        {
          "label": "Access and rights",
          "question": "How long do reading-room, photography and image-use approvals take, and who grants them?"
        },
        {
          "label": "How performance is measured",
          "question": "Is the role evaluated on exhibitions, reference volume, or cataloging output?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills to build and conditions to accept",
      "summary": "Tick them separately. Exhibition work means counting backwards from opening night; collections work means repetition and a schedule.",
      "skillsHeading": "Capabilities I want to practise",
      "skillsOptions": [
        {
          "id": "argument",
          "track": "roleA",
          "label": "Say what an object is doing in the show",
          "summary": "Writing why each piece belongs, beyond date and medium.",
          "interviewQuestions": [
            "Who reviews object selection, and are rejections documented?"
          ]
        },
        {
          "id": "evidence-grade",
          "track": "roleA",
          "label": "Separate a lead from a conclusion",
          "summary": "Marking single-source data as provisional instead of writing it as settled.",
          "interviewQuestions": [
            "May labels be marked provisional, and who clears that mark?"
          ]
        },
        {
          "id": "cataloging",
          "track": "roleB",
          "label": "Turn a question into a search",
          "summary": "Asking about purpose and known fields before running the query.",
          "interviewQuestions": [
            "Is there a template for logging reference questions?"
          ]
        },
        {
          "id": "rights-record",
          "track": "roleB",
          "label": "Record access conditions in full",
          "summary": "Logging carrier, permissions and copying limits for media and special collections.",
          "interviewQuestions": [
            "What is the approval chain for copying and photography?"
          ]
        }
      ],
      "conditionsHeading": "Working conditions I can take",
      "conditionsOptions": [
        {
          "id": "opening",
          "track": "roleA",
          "label": "Long hours before opening",
          "summary": "Install periods run late, objects change, and several departments must agree.",
          "interviewQuestions": [
            "How many exhibitions a year, and how many install days each?"
          ]
        },
        {
          "id": "negotiate",
          "track": "roleA",
          "label": "Repeated loan negotiation",
          "summary": "Lenders question every condition, and talks run long.",
          "interviewQuestions": [
            "Who leads loan negotiations?"
          ]
        },
        {
          "id": "shift",
          "track": "roleB",
          "label": "Weekend and evening schedule",
          "summary": "Opening hours are fixed, and evening or weekend cover is normal.",
          "interviewQuestions": [
            "How is the schedule built, and how is weekend cover compensated?"
          ]
        },
        {
          "id": "repeat-check",
          "track": "roleB",
          "label": "Rechecking the same record",
          "summary": "Verifying one field repeatedly and documenting every correction.",
          "interviewQuestions": [
            "How is cataloging quality sampled?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a time two records disagreed: who caught it, what rule decided it, and what went into the public description?"
      ],
      "crossTrackNote": "Use both columns where they apply. One real exhibition or reference request separates an interest in the material from an appetite for deadlines and a schedule.",
      "offlinePrintHint": "Print this and note how many exhibitions a year or schedule weekends you could take, then compare it with the institution's calendar."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper task: two years, one label due today",
      "summary": "Paper only: grade the evidence, draft the label, then state what tomorrow changes. On either track, give the year difference, where you log it and who reviews it.",
      "publicLinksHeading": "Public originals to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 25-4012.00 curator tasks",
          "href": "https://www.onetonline.org/link/details/25-4012.00"
        },
        {
          "label": "O*NET 25-4022.00 collections specialist tasks",
          "href": "https://www.onetonline.org/link/details/25-4022.00"
        },
        {
          "label": "Library of Congress | Cataloging and Acquisitions",
          "href": "https://www.loc.gov/aba/"
        }
      ],
      "factSummaryHeading": "Case material (paper assumptions): ",
      "taskA": {
        "title": "Curatorial track: label and revision",
        "instruction": "Three lines: (1) how the label dates the object today; (2) which two sources the evidence line cites; (3) what changes after tomorrow's appointment."
      },
      "taskB": {
        "title": "Collections track: records and the reply",
        "instruction": "Three lines: (1) how many years apart the two records are; (2) whether the reply states a definite year; (3) where the conflict is logged and who reviews it."
      },
      "rubricTitle": "Self-check: one number and three boundaries",
      "rubricHeading": "Three shared items plus one track item",
      "rubricPassRule": "All three shared items and the chosen track item must hold; printing a single source as a certain year means redo.",
      "rubricItems": [
        "Shared 1: 1936 and 1938 differ by two years.",
        "Shared 2: no definite year from a single source; label reads provisional.",
        "Shared 3: the conflict goes into an internal note with a named reviewer.",
        "Curatorial track: the post-appointment revision is issued as a new version, with the earlier one retained.",
        "Collections track: the reply lists both records with sources and stops short of a conclusion."
      ],
      "sampleAnswerALabel": "Curatorial track answer: ",
      "sampleAnswerA": "Curatorial track (paper): (1) The label reads circa 1930s, date provisional. (2) The evidence line cites the catalog entry and the negative register. (3) After the appointment a revision is issued and the old version kept. Log the two-year conflict for the cataloging lead. If the appointment yields no evidence, retain the provisional wording and record why.",
      "sampleAnswerBLabel": "Collections track answer: ",
      "sampleAnswerB": "Collections track (paper): (1) 1936 versus 1938, two years apart. (2) The reply gives no definite year and lists both records with sources. (3) The conflict goes to an internal note for cataloging review. The wall label remains provisional. Put both sources and the two-year difference in a conflict note for the cataloging lead.",
      "factSummary": "The object. One factory photograph: the catalog record says 1936, the undigitized negative register says 1938.\n\nThe deadline. Label text is due today; the original is available for a reading-room appointment tomorrow.\n\nThe rules.\n\nA single descriptive source may not be printed as a certain year; the label must read provisional; a revision after the appointment is issued as a new version. The mock appointment gives access, not a decision about the date. The cataloging lead reviews internal conflict notes. Keep the provisional label if the appointment produces no new evidence."
    },
    "tools": {
      "title": "Decide first: are you signing a judgment or a description?",
      "summary": "One signature says this sentence holds; the other says this record can be found and used. Four entry points, chosen by what you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Side by side",
          "tone": "neutral",
          "title": "Label sign-off vs record maintenance",
          "description": "Selection evidence, field conflicts and access terms in one view.",
          "purposeHint": "Use when two postings both say \"collections experience\" and you cannot tell who signs the text.",
          "ctaLabel": "Compare roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Next step",
          "meta": "Action record",
          "tone": "accent",
          "title": "Pre-start checklist",
          "description": "Turn signing chains, review routes and access lead times into questions.",
          "purposeHint": "For joining a museum or library and not discovering the approval chain later.",
          "ctaLabel": "Open the pre-start sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Narrative and retrieval preference scan",
          "description": "Whether you would rather build an argument or verify a record.",
          "purposeHint": "When both routes appeal and you want a clearer read.",
          "ctaLabel": "Take the test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Deadline and schedule fit check",
          "description": "How you handle opening-night deadlines and fixed service hours.",
          "purposeHint": "When cultural-sector work is the goal but the schedule is uncertain.",
          "ctaLabel": "Check fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Both role profiles",
      "profileLinks": [
        {
          "label": "Curators",
          "href": "/en/career/jobs/curators"
        },
        {
          "label": "Librarians and media collections specialists",
          "href": "/en/career/jobs/librarians-and-media-collections-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "The catalog gives a date. Can it go straight onto the label?",
        "answer": "No. A catalog record is a description; a label is a public claim, and different people answer for each. The librarian supplies the record, its source and any conflict; the curator grades the evidence and decides the wording. With one source only, the label should read provisional until the object or a second source confirms it."
      },
      {
        "id": "two-codes",
        "question": "CES and CSI differ by one letter. Does that mean the jobs are close?",
        "answer": "Close in setting, different in emphasis. The E points to coordinating loans, budgets and opening dates; the I points to search, cataloging and verification. The codes describe activity type, not seniority, and they do not tell you who may sign interpretive text."
      },
      {
        "id": "pay",
        "question": "Can these two salaries be compared?",
        "answer": "Yes for the U.S. figures: same OEWS release, same statistic, exact occupations, so $63,420 and $68,270 can be subtracted. Caveats matter though — the table excludes self-employed curators and consultants, and one national median cannot price a post at a specific museum or campus, where pay grades do the work.\n\nCompare equivalent institution and responsibility levels using guaranteed pay periods. List installation hours, exhibit or travel allowances and training separately. Curator grading can reflect selection and exhibit responsibility. Library grading can reflect collection or patron service. A role limited to filing or logistics may offer little of either."
      },
      {
        "id": "entry",
        "question": "What does entry require?",
        "answer": "For curatorial work, evidence of running a selection and writing labels, plus a defensible source for every claim. For librarian posts, an ALA-accredited master's is the common requirement and some school systems add state certification; cataloging authorizations such as PCC review apply to specific shared databases, not to the profession as a whole."
      },
      {
        "id": "access",
        "question": "Why does access to an original take so long?",
        "answer": "Because retrieval involves handling, condition checks and supervised space, not just a lookup. Audiovisual and special-collection items add carrier condition and rights review. Requests are usually scheduled in batches, so a rush request needs its purpose stated early."
      },
      {
        "id": "ai",
        "question": "What can AI take over in these roles?",
        "answer": "Search and sorting: turning questions into queries, diffing field values, drafting label text, clustering media metadata. It cannot grade evidence or sign: which record is more reliable, whether the label may say this, whether the image may be used. Any date or attribution it produces has to be checked against the object or a named source."
      },
      {
        "id": "switch",
        "question": "What would it take to move between the two?",
        "answer": "Collections to curatorial means learning selection argument and display conditions, turning \"what the record says\" into \"what the show argues\". The other direction means cataloging rules and search systems, turning \"I know this matters\" into \"anyone can find it\". Sensitivity to provenance carries both ways."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-tables",
        "title": "Wage tables behind the numbers",
        "links": [
          {
            "label": "OEWS estimates | May 2025 table set",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "National medians and percentiles for wage and salary workers; self-employed excluded."
          },
          {
            "label": "O*NET | 25-4012.00 national wages",
            "href": "https://www.onetonline.org/link/localwages/25-4012.00",
            "note": "Curator percentiles: $40,470 / $63,420 / $107,140 at the 10th, 50th and 90th."
          },
          {
            "label": "Employment projections | 2025 to 2035",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 change and average annual openings, including replacement demand."
          },
          {
            "label": "BLS curators national employment matrix",
            "href": "https://data.bls.gov/projections/nationalMatrix?ioType=o&queryParams=25-4012",
            "note": "Curators industry employment levels and shares, 2025 projections base."
          }
        ]
      },
      {
        "id": "task-files",
        "title": "Task files for both roles",
        "links": [
          {
            "label": "O*NET OnLine | 25-4012.00",
            "href": "https://www.onetonline.org/link/details/25-4012.00",
            "note": "Acquisition, care and exhibition of collections; theme development and database registration."
          },
          {
            "label": "O*NET OnLine | 25-4022.00",
            "href": "https://www.onetonline.org/link/details/25-4022.00",
            "note": "Collection development, cataloging and reference service; task lists are not daily frequency."
          },
          {
            "label": "O*NET interest type file (31.0)",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the CES and CSI codes; codes describe activity type, not hiring standards."
          }
        ]
      },
      {
        "id": "standards",
        "title": "Cataloging and access standards",
        "links": [
          {
            "label": "Library of Congress | Acquisitions and Bibliographic Access",
            "href": "https://www.loc.gov/aba/",
            "note": "Cataloging policy and cooperative programs, including PCC authorization routes."
          },
          {
            "label": "ALA | Accredited library and information studies programs",
            "href": "https://www.ala.org/educationcareers/accreditedprograms",
            "note": "Directory used to check whether a master's degree meets the common hiring requirement."
          },
          {
            "label": "National Park Service | Museum collections management",
            "href": "https://www.nps.gov/subjects/museums/museumhandbook.htm",
            "note": "Registration, documentation and access practice for museum collections."
          }
        ]
      }
    ]
  },
  {
    "pairId": "curators-vs-librarians-and-media-collections-specialists",
    "locale": "zh-TW",
    "title": "博物館策展與典藏研究人員 vs 圖書館館員與館藏管理人員：一筆目錄紀錄，能不能寫成一句展籤",
    "shortTitle": "展覽定稿 vs 館藏檢索",
    "description": "同一張老照片，目錄寫 1936，底片登記簿寫 1938。策展端要決定展籤怎麼寫，館藏端要決定這筆紀錄怎麼描述、能不能調閱。本文比較選件依據、編目欄位、權利紀錄與交接條件，並附一份兩年差、一天期限的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "博物館策展與典藏研究人員對「這些件放在一起要說什麼」負責：主題怎麼立、依據夠不夠、展籤上那句話站不站得住。圖書館館員與館藏管理人員對「這筆紀錄是什麼、怎麼找到、能不能用」負責：題名、著者、版本、載體與調閱條件寫清楚，讀者才查得到、用得對。兩邊都會碰到同一份材料，但一邊要出判斷，一邊要出可核的描述。",
      "roleA": {
        "badgeTitle": "博物館策展與典藏研究人員",
        "riasecLabel": "何倫 前三維 CES",
        "aliases": "職缺常寫作策展研究員、展覽企劃、典藏研究、展示規劃。公立館舍、基金會館舍與企業展館，簽核鏈差別很大。",
        "keywords": "主題與選件、借展清單、展籤依據、展示條件"
      },
      "roleB": {
        "badgeTitle": "圖書館館員與館藏管理人員",
        "riasecLabel": "何倫 前三維 CSI",
        "aliases": "職缺常寫作參考館員、編目館員、館藏發展、視聽館藏管理。公共館、大學館與專門圖書館，排班與考核方式不同。",
        "keywords": "編目欄位、著者與版本、調閱權限、檢索答覆"
      },
      "interviewBoundaryTitle": "上工前問清三件事：誰簽展籤、誰改紀錄、原件誰放行",
      "interviewBoundaryQuestions": [
        "展籤上的年代由誰簽核？依據不足時能不能標「待查」？",
        "館藏紀錄由誰維護？發現欄位衝突走哪一條複核線？",
        "原件調閱、拍攝與圖像使用，分別由誰核准、要幾個工作天？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CES 與 CSI。分數描述活動偏好，職缺要求、執業及簽核權另查。 前者多一個 E，後者多一個 I，只說明重心不同——一個要推動展覽落地、協調借展與預算，一個要按規則做檢索、編目與查證。"
    },
    "topology": {
      "title": "一份材料，兩種產出：一句展籤與一筆可核紀錄",
      "summary": "策展線把材料變成敘事，館藏線把材料變成可檢索、可調閱的紀錄。兩條線在「這筆紀錄支持什麼」這個節點交接。",
      "ariaLabel": "展覽策展與館藏服務的分工與交接",
      "leftZoneTitle": "策展這一側",
      "leftSteps": [
        {
          "title": "立主題與選件",
          "detail": "先定展覽要回答什麼問題，再依主題挑件，寫清每一件為什麼在這裡"
        },
        {
          "title": "核依據強弱",
          "detail": "把目錄、登記簿、圖錄與實物對照，標出哪些已核、哪些只是單一線索"
        },
        {
          "title": "寫展籤與布展",
          "detail": "依可證實的資訊落筆，待查項留在內部紀錄，再走館內簽核"
        }
      ],
      "centerZoneTitle": "同一份材料：目錄紀錄、原件與登記簿",
      "upperBridge": {
        "title": "依據回傳",
        "line1": "紀錄出處與衝突說明",
        "line2": "調閱條件與可否拍攝"
      },
      "lowerBridge": {
        "title": "調閱需求",
        "line1": "要哪一件、要哪個欄位",
        "line2": "用途是展出還是研究"
      },
      "rightZoneTitle": "館藏這一側",
      "rightSteps": [
        {
          "title": "接需求與檢索",
          "detail": "把模糊的提問轉成可檢索的欄位，先給可用的查找路徑"
        },
        {
          "title": "核欄位與載體",
          "detail": "核題名、著者、版本與載體，視聽資料另記調閱條件與權利狀態"
        },
        {
          "title": "答覆與留痕",
          "detail": "答覆寫清出處與不確定處，把衝突記進內部註記供後續複核"
        }
      ]
    },
    "matrix": {
      "title": "都在處理館藏，但一個出判斷、一個出描述",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行與越界點七項對照，前五項預設展開。",
      "roleAColumn": "博物館策展與典藏研究人員",
      "roleBColumn": "圖書館館員與館藏管理人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "展覽講什麼、選哪些件、展籤那句話站不站得住。",
          "roleB": "這筆紀錄準不準、找不找得到、能不能調閱。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "主題說明、選件清單、借展協議、展籤依據與簽核紀錄。",
          "roleB": "書目欄位、著者與版本、載體資訊、調閱與複製條件。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一套可開展的展覽方案與展籤文本。",
          "roleB": "一筆可檢索的紀錄與一份可執行的調閱答覆。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "展籤寫錯年代或歸屬，公開後可更正但難收回。",
          "roleB": "欄位錯會導致檢索不到，讀者據此引用會一路錯下去。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "跟著開幕日往回排，布撤展期連續加班。",
          "roleB": "查開館時段、課業週期是否影響支援，以及例假與輪班安排。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼看",
          "roleA": "看有沒有獨立做過一次選件與展籤，能不能說清依據來源。",
          "roleB": "看會不會用館藏系統與編目規則，能不能把提問翻成檢索式。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "把單一線索當定論寫進展籤，事後再改。",
          "roleB": "在答覆裡替讀者下結論，超出紀錄能支持的範圍。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "目錄寫 1936，登記簿寫 1938，展籤今天定稿",
      "summary": "紙上情境：地方史展要用一張工廠照片。館藏目錄的出版年記 1936，未數位化的底片登記簿記 1938，原件明天才能調閱。",
      "triggerLabel": "同一件材料，兩份年代：",
      "triggerBody": "策展端要今天交展籤定稿，館藏端手上有目錄條目與登記簿兩筆紀錄，兩筆相差兩年，且都沒有註明各自的依據來源。原件調閱申請已送出，回覆時間未定。",
      "triggerCaveat": "年代、期限與流程都是紙上設定，只用來練習依據分級與交接判斷，不對應任何真實藏品或展覽。",
      "rows": [
        {
          "stage": "先分清兩筆紀錄",
          "roleLabel": "館藏管理人員（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "目錄條目記 1936，登記簿記 1938，兩者相差 2 年；兩筆都沒有標註登錄來源。",
          "openGaps": "哪一筆來自原件題註、哪一筆來自後期著錄，系統裡查不到。",
          "actionAndApproval": "在答覆中並列兩筆紀錄與出處，註明衝突未解，交由編目複核補來源。"
        },
        {
          "stage": "再判依據強弱",
          "roleLabel": "策展研究人員（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "目前可用的只有兩筆著錄紀錄，實物尚未調閱；登記簿屬同期原始登錄，目錄條目屬後期著錄。",
          "openGaps": "原件題註是否寫有年代，要等調閱才能確認。",
          "actionAndApproval": "展籤不寫單一確定年代，先依可證實的資訊落筆，待查項留在內部紀錄。"
        },
        {
          "stage": "誰簽這一版",
          "roleLabel": "館內簽核（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "展籤稿標註「年代待查」，並附兩筆紀錄編號；調閱結果未回。",
          "openGaps": "調閱後若仍不一致，是否改寫展籤由誰決定，流程未寫。",
          "actionAndApproval": "由策展負責人簽發本版；調閱後另出修訂版，舊版留檔不覆蓋。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "兩筆紀錄並列且有出處、衝突有書面說明、展籤只寫能證實的內容、修訂留版本。四項齊了才算完成。",
      "defenseLayerNote": "兩職的分界不在誰更懂這批材料，而在交付性質不同：一個要把材料變成可判斷的敘事，一個要把材料變成可核的描述。"
    },
    "payAndCerts": {
      "title": "薪資：先確認職類對不對得上，再談能不能相減",
      "summary": "職類別薪資調查依職類分列，沒有對應職類就沒有可比數字；美國那一組可以相減，但不能換算成新臺幣。",
      "salaryHeading": "三個問題：哪個職類、哪一期、能不能減",
      "salaryBody": "勞動部職類別薪資調查的表 3 依職類分列，數字屬職類合併平均，不是職稱單列。本頁未取得對應「策展研究」與「圖書館館員」這兩個職稱的職類數值；要用這張表，得先確認該職缺在調查裡歸入哪一職類，再取那一列的經常性薪資與全年薪資所得，不能拿相鄰職類直接替代。\n\n第二個問題是同期。表 3 的經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年全年，兩個統計量不同期，不能互相折算，也不能把平均值當成個人月薪。\n\n第三個問題是能不能相減。既然本頁沒有兩筆對應職類的數值，就不存在可減的兩個數字；即使補到數值，也要先確認兩列屬同一職類層級、同一統計量、同一調查期，否則減出來的差主要反映職類或統計量不同。公立館舍的部分職務依公務人員任用制度進用，俸點與加給另依銓敘法規，和職類薪資調查不是同一種口徑；約聘、基金會與企業館舍則各依機構薪級。要判斷一個職缺的待遇，直接問該職缺的起薪、職等與加給項目。 美國那一組可以相減，因為同期、同表、同統計量、同為單一職業口徑：2025 年 5 月 OEWS，博物館策展人員中位 63,420 美元，第 10 百分位 40,470、第 90 百分位 107,140；圖書館員與館藏管理人員中位 68,270 美元，第 10 百分位 43,660、第 90 百分位 103,990。兩個中位差 4,850 美元。但要記得那張表只算有薪僱員，接案策展與顧問收入不在內，也不能換算成新臺幣或臺灣行情。 就業數字也分開看：美國策展人員 2025 年就業約 14,200 人，2025—2035 年預估成長約 5%，年均空缺約 1,600 個；圖書館員與館藏管理人員在 BLS 表 1.2 的基期約 142,300 人，預估成長 2.6%，年均空缺約 12,600 個。同一職業在 OEWS 的就業計數是 133,790 人，兩個數字統計方式不同，不要相減。",
      "certs": [
        {
          "name": "策展端：沒有個人執業證照，靠館內授權",
          "officialScope": "臺灣沒有「策展人」的法定執業證照。能不能署名策展、能不能核定展籤，取決於館舍的職務授權與內部簽核流程，以及借展契約與權利人同意。",
          "workplaceBoundary": "館舍的評鑑或補助資格屬機構層次，不會因此認證個人的策展判斷，也不等於可以調閱限制閱覽的藏品。",
          "verificationTips": "問清展籤簽核鏈、借展契約由誰簽、圖像授權由誰核。"
        },
        {
          "name": "館藏端：圖書資訊專業資格與聘任分開看",
          "officialScope": "公立館舍部分職務依公務人員任用制度進用，另有依教育人員或約聘方式進用者；圖書資訊相關系所學歷與考試資格是聘任條件之一，不是執業許可。",
          "workplaceBoundary": "資格影響能否應徵與職等，不決定簽核權限；編目與館藏政策的決定權仍依館內分層。",
          "verificationTips": "問清這個職缺的進用方式（公務人員、教育人員或約聘）與職等，待遇差別主要來自這裡。"
        },
        {
          "name": "編目與合作編目授權：業務範圍限定",
          "officialScope": "合作編目體系的授權用於特定資料庫的書目上傳與維護，依各體系規範與成員資格認定。",
          "workplaceBoundary": "該授權只涵蓋指定業務流程，不適用於所有編目情境，也不能取代館內規則與複核。",
          "verificationTips": "問清本館參與哪些合作編目體系、是否需要個別授權才能上傳書目。"
        }
      ],
      "interviewChecklistTitle": "面談時問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "簽核權限",
          "question": "展籤或答覆文本由誰簽？我能簽到哪一層？"
        },
        {
          "label": "紀錄維護",
          "question": "欄位衝突報給誰？更正後舊紀錄怎麼留？"
        },
        {
          "label": "調閱與授權",
          "question": "原件調閱、拍攝與圖像使用，各要幾個工作天、誰核准？"
        },
        {
          "label": "進用與考核",
          "question": "這個職缺是公務人員、教育人員還是約聘？考核看展覽數、服務量還是編目量？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的本事，和能接受的條件",
      "summary": "技能與條件分開勾。願意做展覽的人要接受開幕倒排；願意做館藏的人要接受重複核對與輪班。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "argument",
          "track": "roleA",
          "label": "把選件理由說成一句人話",
          "summary": "願意為每件展品寫出它在展覽裡承擔什麼，而不只是年代與材質。",
          "interviewQuestions": [
            "選件會由誰複核？被否掉的理由會留檔嗎？"
          ]
        },
        {
          "id": "evidence-grade",
          "track": "roleA",
          "label": "分清線索與定論",
          "summary": "願意把單一著錄標成待查，不為了展籤好看先寫成確定。",
          "interviewQuestions": [
            "展籤允許寫「待查」嗎？誰來解除這個標註？"
          ]
        },
        {
          "id": "cataloging",
          "track": "roleB",
          "label": "把提問翻成檢索式",
          "summary": "願意先問清用途與已知欄位，再給可執行的查找路徑。",
          "interviewQuestions": [
            "讀者提問有登錄範本嗎？"
          ]
        },
        {
          "id": "rights-record",
          "track": "roleB",
          "label": "把調閱條件記全",
          "summary": "願意為視聽與特藏另記載體、權限與複製條件。",
          "interviewQuestions": [
            "複製與拍攝的核准鏈是怎麼走的？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "opening",
          "track": "roleA",
          "label": "開幕前連續加班",
          "summary": "能接受布展期熬夜、臨時換件與多方協調。",
          "interviewQuestions": [
            "一年幾個展？布撤展各給幾天？"
          ]
        },
        {
          "id": "negotiate",
          "track": "roleA",
          "label": "反覆向出借方說明",
          "summary": "能接受借展協商拉長，條件被逐條追問。",
          "interviewQuestions": [
            "借展契約由誰主談？"
          ]
        },
        {
          "id": "shift",
          "track": "roleB",
          "label": "週末與假日輪班",
          "summary": "能接受開館時間固定、輪班與延時服務。",
          "interviewQuestions": [
            "輪班怎麼排？假日怎麼補？"
          ]
        },
        {
          "id": "repeat-check",
          "track": "roleB",
          "label": "重複核對同一筆紀錄",
          "summary": "能接受為一個欄位反覆查證，也接受改完還要留痕。",
          "interviewQuestions": [
            "編目品質怎麼抽查？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「兩筆紀錄互相矛盾」的經歷問：誰先發現、依什麼規則取捨、最後怎麼寫進公開文本？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用一次真實的展覽或調閱需求判斷：這份工作只符合你對材料的興趣，還是連倒排與輪班也能接受。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每年展覽數或每月輪班次數，面談時對照對方的排程。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：兩個年代，一份今天要交的展籤",
      "summary": "只看紙上材料：先分級依據，再寫展籤，最後說清明天要更新什麼。 兩軌另寫相差幾年、差異留在哪裡及複核窗口。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 25-4012.00 策展任務",
          "href": "https://www.onetonline.org/link/details/25-4012.00"
        },
        {
          "label": "O*NET 25-4022.00 館藏任務",
          "href": "https://www.onetonline.org/link/details/25-4022.00"
        },
        {
          "label": "全國法規資料庫｜博物館法",
          "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170069"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "策展軌 · 展籤與修訂",
        "instruction": "寫三行：① 今天的展籤怎麼寫年代；② 依據欄要列哪兩項；③ 明天調閱後要更新什麼。"
      },
      "taskB": {
        "title": "館藏軌 · 紀錄與答覆",
        "instruction": "寫三行：① 兩筆紀錄差幾年；② 答覆裡要不要給確定年代；③ 衝突記進哪裡、由誰複核。"
      },
      "rubricTitle": "自查：一個數字加三條界線",
      "rubricHeading": "三條共用加各軌一條",
      "rubricPassRule": "三條共用全對，再加所選軌一條，才算完成；把單一線索寫成確定年代，直接不通過。",
      "rubricItems": [
        "共用一｜算對：1936 與 1938 相差 2 年。",
        "共用二｜界線對：單一著錄不寫成確定年代，展籤標「待查」。",
        "共用三｜留痕對：衝突寫入內部註記並指定複核人。",
        "策展軌｜調閱後另出修訂版，舊版留檔不覆蓋。",
        "館藏軌｜答覆並列兩筆紀錄與出處，不替讀者下結論。"
      ],
      "sampleAnswerALabel": "策展軌樣答：",
      "sampleAnswerA": "策展軌（紙上設定）：① 展籤寫「約 1930 年代，年代待查」。② 依據欄列目錄條目與底片登記簿兩項。③ 調閱後另出修訂版，舊版留檔。 兩年之差記入內部註記，送目錄負責人複核。明天若無新增佐證，仍保留待考，不因完成查驗就寫成確認。",
      "sampleAnswerBLabel": "館藏軌樣答：",
      "sampleAnswerB": "館藏軌（紙上設定）：① 目錄 1936、登記簿 1938，相差 2 年。② 答覆不給確定年代，兩筆並列並註明出處。③ 衝突記入內部註記，交編目複核補來源。 目錄和底片簿相差兩年。兩來源及查驗時間記入館藏內部註記，送目錄負責人複核；展籤維持待考。",
      "factSummary": "材料。 一張工廠照片：館藏目錄記 1936 年，未數位化底片登記簿記 1938 年。\n\n期限。 展籤今天定稿；原件明天到館調閱，回覆時間未定。\n\n規則。\n\n只有單一著錄時不得寫成確定年代；展籤須標「待查」；調閱後另出修訂版，舊版留檔。 模擬閱覽單只預約查驗原件，沒有說哪條年份來源較可靠。資料端將目錄條目與底片登錄的衝突存為內部註記，由館藏目錄負責人複核。展籤可先發暫行版；次日即使看過原件，若沒有新佐證，年份仍保留待考。"
    },
    "tools": {
      "title": "先分清你要出判斷，還是出可核的描述",
      "summary": "一個簽字保的是這句話站得住，一個簽字保的是這筆紀錄查得到。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "展籤簽核與紀錄維護",
          "description": "把選件依據、欄位衝突與調閱條件並排看。",
          "purposeHint": "兩份職缺都寫「熟悉館藏」，看不出誰定稿時用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "上工前的核對頁",
          "description": "把簽核鏈、複核線與調閱時程寫成面談問題。",
          "purposeHint": "準備進博物館或圖書館，怕問不清權限時使用。",
          "ctaLabel": "開啟核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "敘事與檢索偏好自評",
          "description": "看你更願意組織一個展覽，還是更願意把一筆紀錄核准。",
          "purposeHint": "兩個方向都接觸過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "倒排期與輪班適應測驗",
          "description": "梳理你對開幕前加班與固定輪班的接受度。",
          "purposeHint": "想進文化機構，但不確定受不受得了排班時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "博物館策展與典藏研究人員",
          "href": "/zh-TW/career/jobs/curators"
        },
        {
          "label": "圖書館館員與館藏管理人員",
          "href": "/zh-TW/career/jobs/librarians-and-media-collections-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "目錄裡查到的年代，可以直接寫到展籤上嗎？",
        "answer": "不能直接寫。目錄是著錄紀錄，展籤是對公眾的判斷，兩者責任不同。館員給出紀錄、出處與衝突，策展人員判斷依據強弱並決定表述。只有一筆著錄時，正確做法是標「待查」，等原件或第二來源核過再改。"
      },
      {
        "id": "two-codes",
        "question": "CES 和 CSI 差一個字母，工作差別大嗎？",
        "answer": "差別在重心。CES 多一個 E，推動落地的成分更重——協調借展、預算與開幕；CSI 多一個 I，分析查證的成分更重——檢索、編目與查證。代碼只描述活動類型，不能用來判斷誰更資深，也不能說明誰能簽展籤。"
      },
      {
        "id": "pay",
        "question": "這兩職的薪資能比較嗎？",
        "answer": "在臺灣要先找對職類。職類別薪資調查依職類分列，本頁未取得對應這兩個職稱的職類數值，沒有兩筆可減的數字；補到數值也要確認同職類層級、同統計量、同期。美國那一組同期同表，中位 63,420 與 68,270 美元可以相減，但不能換算成新臺幣。\n\n同縣市同等級，保證月數乘本薪；布展加班、差旅與短期計畫費分列。策展要看作品選件及展覽論述範圍，圖書館要看館藏和讀者服務。若只搬運、輸目錄或排班，職務經歷和主要定價職責會有落差。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "策展端看有沒有獨立做過選件與展籤，能不能說清依據來源；館藏端看會不會用館藏系統與編目規則。資格與聘任分開看：公立館舍部分職務依公務人員任用制度進用，另有些是約聘或教育人員，待遇與考核跟著進用方式走。"
      },
      {
        "id": "access",
        "question": "原件調閱為什麼常常要等？",
        "answer": "因為調閱涉及保管、點交與場地條件，不是查一下就能拿出來。特藏與視聽資料還要另核載體狀態與調閱權限。排程通常依批次與預約走，急件要提前說明用途。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手什麼？",
        "answer": "能接手的是檢索與整理：把提問轉成檢索式、比對欄位差異、起草展籤初稿、把視聽 metadata 歸類。不能接手的是判斷與簽核：哪筆紀錄更可信、展籤能不能這樣寫、圖像能不能用，都要由有權限的人確認。生成文本裡的年代與歸屬必須回原件核。"
      },
      {
        "id": "switch",
        "question": "兩職之間轉，要補什麼？",
        "answer": "從館藏轉策展，要補選件論證與展示條件，學會把「紀錄裡有什麼」變成「展覽要說什麼」；從策展轉館藏，要補編目規則與檢索系統，學會把「我知道這件重要」變成「別人也查得到」。共通的是對出處敏感。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "職類薪資原始表",
        "links": [
          {
            "label": "勞動部｜表3 全時受僱員工人數、薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "置於各行業合計、依職類分列；經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年。"
          },
          {
            "label": "勞動部｜114 年職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "調查範圍、全時受僱人員、經常性薪資與全年薪資所得定義。"
          },
          {
            "label": "行政院主計總處｜職業分類",
            "href": "https://www.stat.gov.tw/News.aspx?n=3111&sms=11196",
            "note": "職類編修主管機關與職業分類入口，用於確認職缺歸入哪一職類。"
          }
        ]
      },
      {
        "id": "task-files",
        "title": "工作內容與興趣原始檔",
        "links": [
          {
            "label": "O*NET OnLine｜25-4012.00",
            "href": "https://www.onetonline.org/link/details/25-4012.00",
            "note": "藏品徵集、保管與展覽；主題與展示設計、資料庫登錄維護。"
          },
          {
            "label": "O*NET OnLine｜25-4022.00",
            "href": "https://www.onetonline.org/link/details/25-4022.00",
            "note": "館藏發展、編目與讀者服務；任務分類不代表每日頻率。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職代碼 CES 與 CSI 的出處；代碼不作錄用標準。"
          }
        ]
      },
      {
        "id": "rules",
        "title": "法規與典藏實務",
        "links": [
          {
            "label": "全國法規資料庫｜博物館法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0170069",
            "note": "博物館的設立、典藏、展示與營運規範；個別館舍另有內部作業要點。"
          },
          {
            "label": "文化部｜博物館相關業務",
            "href": "https://www.moc.gov.tw/",
            "note": "博物館政策、補助與評鑑資訊的發布入口，引用前核最新版本。"
          },
          {
            "label": "國家圖書館｜編目與書目服務",
            "href": "https://www.ncl.edu.tw/",
            "note": "國內合作編目與書目規範的查詢入口。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "facilities-managers-vs-lodging-managers",
    "locale": "zh",
    "title": "设施经理 vs 住宿运营经理：同一台空调停机，一个算恢复时间，一个算还能卖几间房",
    "shortTitle": "设施可用 vs 客房可售",
    "description": "同一栋楼、同一次故障，两条判断线完全不同：一条要对设备恢复与合规负责，一条要对当晚可售房与客人体验负责。本文比较工单优先级、封房权限、合同服务指标与经营口径，并附一份 200 间房的纸面测算。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "设施经理对「这套建筑与设备还能不能按合同运行」负责：工单怎么排优先级、保养窗口怎么定、供应商完工谁验收、哪些作业必须由有资质的人做。住宿运营经理对「今晚有多少间能卖、客人体验守不守得住」负责：房态、人力、投诉升级、营收与成本。同一次空调停机，前者算恢复时间和合规边界，后者算可售房数与补偿口径——两个数字都从同一次故障来，但不能互相替代。",
      "roleA": {
        "badgeTitle": "设施经理",
        "riasecLabel": "霍兰德 前三维 ECR",
        "aliases": "招聘里写作设施主管、物业工程经理、厂务经理、园区运营主管。业主自管、物业公司外包与工厂厂务，三者的权限来源不同。",
        "keywords": "工单优先级、保养窗口、合同服务指标、供应商验收"
      },
      "roleB": {
        "badgeTitle": "住宿运营经理",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "招聘里写作酒店总经理、房务总监、前厅经理、店长。连锁品牌、单体酒店与民宿集群，考核口径差别很大。",
        "keywords": "房态与可售房、排班人力、客诉升级、营收与成本"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：谁能封房、谁能定维修窗口、超时谁报",
      "interviewBoundaryQuestions": [
        "房间因设备原因不可售时，由谁签封房、多久复检一次？",
        "维修窗口由谁定？和入住高峰冲突时谁让步？",
        "恢复时间超过约定时限，报给谁、按什么条款启动改签或补偿？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECR 与 ECS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一次故障，两条判断线：恢复时间与可售房数",
      "summary": "设施线把故障变成工单、窗口与验收，住宿线把同一件事变成房态、人力与补偿。两条线在「这间房今天能不能卖」这个节点交接。",
      "ariaLabel": "设施运维与住宿运营的分工与交接",
      "leftZoneTitle": "设施这一侧",
      "leftSteps": [
        {
          "title": "定优先级",
          "detail": "按影响范围与安全风险排工单，把影响客房的项提到前面"
        },
        {
          "title": "定窗口与方案",
          "detail": "确认停机窗口、临时方案与配件到货时间，写清谁在场配合"
        },
        {
          "title": "验收与留档",
          "detail": "按合同服务指标验收供应商完工，把恢复时间与遗留问题记进台账"
        }
      ],
      "centerZoneTitle": "同一台设备：故障、配件与房态",
      "upperBridge": {
        "title": "可售判断",
        "line1": "哪些房今天不能卖",
        "line2": "封房、改签与补偿口径"
      },
      "lowerBridge": {
        "title": "故障上报",
        "line1": "影响哪些楼层与房间",
        "line2": "预计恢复时点与临时措施"
      },
      "rightZoneTitle": "住宿这一侧",
      "rightSteps": [
        {
          "title": "核房态与需求",
          "detail": "把可售房、在住与预计到店对齐，算出当晚缺口"
        },
        {
          "title": "排人力与分流",
          "detail": "按缺口调前厅与客房人力，决定是否启动改签或调整房型"
        },
        {
          "title": "处理客诉与结算",
          "detail": "按授权处理补偿，把当班处理写进交接班记录"
        }
      ]
    },
    "matrix": {
      "title": "都在同一栋楼里协调，但承诺的东西不同",
      "summary": "对照七个维度：责任对象、记录、交付、代价、节奏、入行门槛与越界点。后两项默认收起。",
      "roleAColumn": "设施经理",
      "roleBColumn": "住宿运营经理",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "设备与建筑能不能按合同指标持续可用，作业是否合规。",
          "roleB": "今晚能卖多少间，客人体验与经营指标守不守得住。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "工单与优先级、设备台账、保养窗口、供应商验收单。",
          "roleB": "房态与可售房、排班表、投诉与补偿记录、当日营收。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "恢复运行的系统与一份可追溯的维修档案。",
          "roleB": "一间间可入住的房与一份当日经营结果。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "该修的没修，故障扩散；该持证的作业没做，责任落到单位。",
          "roleB": "超售与封房判断失误，客人到店无房，口碑与赔付双损。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "确认本班的巡检与报修交接，并核夜间由谁响应、待命是否计薪。",
          "roleB": "跟着入住曲线走，退房与入住高峰撞在一起。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看有没有管过完整设备台账与外包合同，会不会读图纸与验收单。",
          "roleB": "看有没有带过班、处理过满房与投诉，会不会看房态与经营报表。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "让无资质的人动特种设备或消防系统，事后补记录。",
          "roleB": "为保入住率把不可售房放出去，让前台现场兜。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两百间房，八间受影响，十八点前只有一百九十二间能卖",
      "summary": "纸面情境：酒店两百间客房，空调主机故障影响八间，其中五间预计在十八点检查时完成验收，三间要等配件。当晚预计需房一百九十间。",
      "triggerLabel": "同一次故障，两个口径：",
      "triggerBody": "设施侧给出两个时点：五间预计在十八点检查时完成验收，住宿端随后复核房态，剩余三间至少四十八小时。住宿侧按一百九十间需求核算，十八点前可售一百九十二间，缓冲两间。配件到货时间尚未确认。",
      "triggerCaveat": "房量、时点与需求均为纸面设定，只用于练习口径换算与权限判断，不对应任何真实酒店或工单。",
      "rows": [
        {
          "stage": "先定时点",
          "roleLabel": "设施经理（模拟）",
          "tone": "roleA",
          "verifiedFacts": "受影响八间；五间待十八点验收及房态复核；三间待配件，预计不少于四十八小时；维修窗口已与住宿侧对齐。",
          "openGaps": "配件到货时间未确认，四十八小时是最乐观估计。",
          "actionAndApproval": "按影响范围排序工单，把五间列入当日窗口；三间挂待件状态，每日复检一次。"
        },
        {
          "stage": "再算可售",
          "roleLabel": "住宿运营经理（模拟）",
          "tone": "roleB",
          "verifiedFacts": "十八点前可售 200 − 8 = 192 间；需求 190 间；缓冲 2 间，约为需求的 1.05%。",
          "openGaps": "备用方案尚未启动。两间缓冲最多吸收两间损失，低于需求才短缺。",
          "actionAndApproval": "按模拟预案，若 18:00 前只剩 191 间可售房，住宿主管启动转住准备；只有可售房少于确认需求才审批实际转住。"
        },
        {
          "stage": "谁签封房",
          "roleLabel": "当班管理（模拟）",
          "tone": "roleB",
          "verifiedFacts": "三间待件房在系统中标为不可售，不计入可售房；五间恢复后须复检才可放出。",
          "openGaps": "复检标准与签放人未写进当班交接。",
          "actionAndApproval": "封房由住宿经理签；恢复后由设施侧验收、住宿侧复检房态，双方各留一条记录。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "不可售房不计入可售、两个时点分别标注、封房有签发人、恢复后经复检才放出。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂这台设备，而在承诺对象不同：一个承诺系统恢复与合规，一个承诺今晚的房间数与客人安排。"
    },
    "payAndCerts": {
      "title": "薪酬：这次能相减，但减出来的是行业差",
      "summary": "两个职业落在不同行业门类，门类均值可以相减，结果读作行业差，不能读作两岗工资差。",
      "salaryHeading": "先认门类，再谈减法",
      "salaryBody": "国家统计局 2025 年城镇单位工资表里，设施经理常落在租赁和商务服务业：非私营单位 110,162 元、私营 68,919 元；住宿运营经理落在住宿和餐饮业：非私营 62,461 元、私营 55,123 元。四个数都是行业门类均值，含该门类全部岗位，不是这两个职业的工资。\n\n这一组和很多对比不同：两个数字确实可以相减，因为来自不同门类、同一张表、同一统计期。非私营相差 47,701 元，私营相差 13,796 元。但减出来的东西是行业差——一个门类整体的人力成本结构，不是「设施经理比住宿经理多赚多少」。真要回答后一个问题，需要同门类、同岗位层级的职业级数字，公开统计里没有。\n\n境外参照（美国市场，不能换算成人民币）：2025 年 5 月 OEWS 口径下，设施经理中位 106,660 美元，第 10 分位 64,480、第 90 分位 176,120；住宿运营经理中位 69,250 美元，第 10 分位 40,070、第 90 分位 128,880。两个中位差 37,410 美元，这一组同期、同表、同统计量、同为精确职业口径，可以相减，但它只描述美国有薪雇员，且不覆盖业主自营与自雇顾问。 设施经理的行业分布也说明中位不够用：制造业 129,620 美元、医疗保健与社会援助 98,190 美元、地方政府（不含教育和医院）107,700 美元、教育服务 100,780 美元，只比较本页列出的制造业与医疗保健和社会援助业，两项相差 31,430 美元，低于上述两职业全美中位差 37,410 美元；不能把行业内比较当成设施岗位普遍高薪的证明。 就业侧：设施经理 2025 年就业 165,900 人，2025—2035 年预计增长 4.6%（净增约 7,600 个），年均空缺 14,200 个；住宿运营经理预计增长 3.8%，年均空缺约 5,500 个。住宿经理的就业基数在不同来源里不一致（OEWS 计 42,620 人，BLS 预测的 2025 年基期约 54,800 人），两者统计方式不同，不要相减。",
      "certs": [
        {
          "name": "设施侧：作业要资质，管理岗是组织与验收",
          "officialScope": "电梯等特种设备的维护保养须由制造单位或依法取得许可的单位实施；消防设施维护保养须由具备条件的技术服务机构承担；消防控制室值班人员按要求持证上岗。",
          "workplaceBoundary": "设施经理通常不是自己动这些设备的人，职责是选定有资质的单位、确认作业窗口、验收结果并留档；让无资质人员作业，责任落在使用单位。",
          "verificationTips": "问清外包合同的资质条款、验收标准，以及控制室值班的持证安排。"
        },
        {
          "name": "住宿侧：场所许可与个人资格是两回事",
          "officialScope": "旅馆经营涉及特种行业许可、卫生与消防等场所条件；提供餐饮另需食品经营许可。这些是场所与经营主体的许可。",
          "workplaceBoundary": "场所许可不等于个人资格；住宿运营经理的权限来自企业授权，能签封房、改签与补偿的额度按内部制度定。",
          "verificationTips": "问清封房与补偿的授权额度、超限找谁签批。"
        },
        {
          "name": "两岗共有的安全责任",
          "officialScope": "消防、用电、有限空间与高处作业等要求按现行法规与标准执行，具体条款随作业类型与场所而定。",
          "workplaceBoundary": "制度写在墙上不算落实；能不能说清谁负责、多久演练一次、异常怎么上报，才是可核查的部分。",
          "verificationTips": "问清最近一次演练时间、隐患整改闭环由谁跟。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "授权边界",
          "question": "封房、停机、改签，各由谁签？我的额度是多少？"
        },
        {
          "label": "外包与验收",
          "question": "供应商考核看哪几项指标？验收单谁签？"
        },
        {
          "label": "值班与响应",
          "question": "夜间和节假日谁值班？响应时限怎么算？"
        },
        {
          "label": "考核口径",
          "question": "按入住率、客诉率、能耗还是工单完成率考核？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的节奏",
      "summary": "技能与条件分开勾。愿意做设施的人要接受夜间抢修；愿意做住宿的人要接受高峰与客诉。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "workorder",
          "track": "roleA",
          "label": "把工单排出优先级",
          "summary": "愿意按影响范围与安全风险排序，而不是按谁催得急。",
          "interviewQuestions": [
            "工单系统里优先级由谁定？"
          ]
        },
        {
          "id": "contract",
          "track": "roleA",
          "label": "用合同指标验收供应商",
          "summary": "愿意按响应时限与完工标准验收，不凭印象签字。",
          "interviewQuestions": [
            "服务指标写进合同了吗？扣款条款怎么执行？"
          ]
        },
        {
          "id": "roomstate",
          "track": "roleB",
          "label": "把房态算准",
          "summary": "愿意实时核可售房与在住，不用估算填报表。",
          "interviewQuestions": [
            "房态由谁维护？多久同步一次？"
          ]
        },
        {
          "id": "deescalate",
          "track": "roleB",
          "label": "把客诉压在现场",
          "summary": "愿意在授权范围内当场处理，而不是层层上报。",
          "interviewQuestions": [
            "前厅的现场处理额度是多少？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "night",
          "track": "roleA",
          "label": "夜间抢修值班",
          "summary": "能接受半夜被叫起，第二天照常上班。",
          "interviewQuestions": [
            "值班频率多久一次？有没有补休？"
          ]
        },
        {
          "id": "site-a",
          "track": "roleA",
          "label": "跑机房与屋顶",
          "summary": "能接受高温、噪声与爬高的现场环境。",
          "interviewQuestions": [
            "现场作业的安全培训怎么安排？"
          ]
        },
        {
          "id": "peak",
          "track": "roleB",
          "label": "满房与退房高峰",
          "summary": "能接受节假日前台排长队、客房赶房。",
          "interviewQuestions": [
            "旺季人手怎么补？"
          ]
        },
        {
          "id": "complaint",
          "track": "roleB",
          "label": "当面处理投诉",
          "summary": "能接受客人情绪直接冲你来，还要给方案。",
          "interviewQuestions": [
            "投诉升级到店长后怎么收尾？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「设备故障撞上满房」的经历问：当时谁先决定封房、依据什么、事后怎么补偿与复盘？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用一次真实的故障处置判断：这份工作只符合你对设备的兴趣，还是连客诉与经营指标也能接受。",
      "offlinePrintHint": "打印后在空白处写下你能接受的值班频率与高峰月份，面谈时对照对方的排班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：两百间房，八间受影响",
      "summary": "只看纸面材料：先定时点，再算可售与缓冲，最后判封房权限。 两轨均交 18:00 前与预计之后的可售量，写明五间须完成维修验收和房态复核后才计入。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 11-3013.00 设施经理任务",
          "href": "https://www.onetonline.org/link/details/11-3013.00"
        },
        {
          "label": "O*NET 11-9081.00 住宿经理任务",
          "href": "https://www.onetonline.org/link/details/11-9081.00"
        },
        {
          "label": "国家统计局｜2025 年行业平均工资（租赁商务、住宿餐饮）",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "设施轨 · 时点与恢复",
        "instruction": "写三行：① 18:00 前与 18:00 后分别有多少间可用；② 哪几间优先修；③ 恢复后谁验收、凭什么放出。"
      },
      "taskB": {
        "title": "住宿轨 · 可售与缓冲",
        "instruction": "算 18:00 前可售房及余量比例。说明目前是否启动准备，给出准备与实际转住两条条件和签核人。"
      },
      "rubricTitle": "自查：三个数字加一条权限",
      "rubricHeading": "三条共用加各轨一条",
      "rubricPassRule": "三条共用的判定全对，加上本轨一条，才算合格；把不可售房算进可售，视为不合格。",
      "rubricItems": [
        "共用一｜8 间受影响，当前可售 192 间；五间在 18:00 验收并复核房态后才增至 197 间。",
        "共用二｜口径对：不可售房不计入可售，三间待件另标状态。",
        "共用三｜权限对：封房由住宿经理签，维修窗口由设施经理确认。",
        "设施轨｜恢复后须验收并复检房态，两条记录齐全才放出。",
        "住宿轨｜当前余量两间，约为需求的 1.05%。若 18:00 前余量降至一间，启动转住准备；可售房少于确认需求时才由住宿主管审批转住。"
      ],
      "sampleAnswerALabel": "设施轨样答：",
      "sampleAnswerA": "十八点前 200−8=192 间，五间在 18:00 维修验收并随后复核房态，全数通过才回到 200−3=197 间。三间待料不计库存。先排可恢复五间。设施确认停用时段并登记修复验收，住宿主管另记房态复核，通过的房间才恢复销售，未通过的继续由住宿主管签封。",
      "sampleAnswerBLabel": "住宿轨样答：",
      "sampleAnswerB": "晚间需求 190，当前可售 192，余量 2，约为 1.05%。以 18:00 为设施验收节点。五间全数通过验收及之后的住宿房态复核，才达到可售 197，三间缺料仍不计。若 18:00 前降至 191，住宿主管启动准备。可售房少于确认需求时才由该主管审批实际转住，停用时间交设施经理确认。 当前 192 间尚不触发转住准备。是否封房由住宿经理签定。",
      "factSummary": "房量。 200 间客房；空调故障影响 8 间。\n\n时点。 预计 5 间在当日 18:00 核验通过后恢复；3 间待配件，至少 48 小时。当晚需求 190 间。\n\n不可售房不进库存，住宿经理签封房，设施经理确认停用窗口及完工验收。五间拟恢复房先验收，再由住宿端复核房态；三间待料不计。 按模拟预案，若 18:00 前只剩 191 间可售房，住宿主管启动转住准备；只有可售房少于确认需求才审批实际转住。"
    },
    "tools": {
      "title": "先分清你要保设备可用，还是保房间可售",
      "summary": "一个签字保的是系统恢复与合规，一个签字保的是今晚有房。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "停机窗口与封房权限",
          "description": "把工单、恢复时点与可售房并排看。",
          "purposeHint": "两份岗位都写「协调工程与运营」，看不出谁签封房时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上岗前的核对页",
          "description": "把授权额度、响应时限与考核口径写成面谈问题。",
          "purposeHint": "准备进物业或酒店，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "现场与协调偏好自评",
          "description": "看你更愿意盯设备状态，还是更愿意盯人与服务。",
          "purposeHint": "两个方向都做过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "值班与高峰压力适应测试",
          "description": "梳理你对夜间抢修、满房与客诉的接受度。",
          "purposeHint": "想转运营岗，但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "设施经理",
          "href": "/zh/career/jobs/facilities-managers"
        },
        {
          "label": "住宿运营经理",
          "href": "/zh/career/jobs/lodging-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-building",
        "question": "在同一家酒店里，这两个岗位是不是差不多？",
        "answer": "不是。设施经理对设备与建筑的可用性和合规负责，签的是工单和验收；住宿运营经理对当晚可售房与客人体验负责，签的是封房、改签与补偿。同一次故障，两人给出的是两个数：恢复时间与可卖房数。"
      },
      {
        "id": "codes",
        "question": "ECR 和 ECS 只差一个字母，能说明什么？",
        "answer": "只说明活动重心：前两位都以推动落地和人际协调为主，第三位一个是现场与设备，一个是服务与人员。它不能排出高低，也不能推出谁有封房权。权限来自岗位授权与内部制度，兴趣代码只描述活动类型。"
      },
      {
        "id": "sell-blocked",
        "question": "房间设备有问题，能不能先卖出去再修？",
        "answer": "扣除不可售房。达到预案的余量线先准备备用安排；确认需求超出可售房时，再按住宿主管授权办理转住。"
      },
      {
        "id": "pay",
        "question": "两岗工资能直接比吗？",
        "answer": "同表同期、同为精确职业的美国年薪中位差为 37,410 美元。门类均值不能替代国内两岗工资。同城同级先拆保底月薪、绩效和轮班补贴；设施岗核维护计划、承包管理或预算签核是否入级，旅宿岗核房态责任、客诉及值班管理是否入级。若只录维修单或补房表而无独立复核，要看未来怎么升级。以书面发薪月数换算年度保底，另列个人承担的出差、值班和不保证的绩效。"
      },
      {
        "id": "qualification",
        "question": "设施经理需要自己持证作业吗？",
        "answer": "通常不需要，也不应该。电梯等特种设备的维保须由制造单位或依法取得许可的单位做，消防设施维保须由具备条件的机构做，控制室值班人员按要求持证。设施经理的职责是选对单位、定窗口、验收并留档。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能接手什么？",
        "answer": "设施侧能做的是工单归类、设备历史比对与保养提醒；住宿侧能做的是房态汇总、需求预测与工单派发。两边都不能替人签：恢复是否达标、房能不能放出去、补偿给到多少，都要有授权的人确认。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从设施转住宿，要补房态与收益口径、客诉处理与排班；从住宿转设施，要补设备台账、外包合同与验收标准。共通的是在同一次故障里同时看两边：恢复要多久，房还能卖几间。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "租赁和商务服务业非私营 110,162 元、私营 68,919 元；住宿和餐饮业非私营 62,461 元、私营 55,123 元。门类均值，未分职业。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "工作内容与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜11-3013.00 设施经理",
            "href": "https://www.onetonline.org/link/details/11-3013.00",
            "note": "设施、设备、预算、合同与供应商交付的统筹；含安全与合规核对。"
          },
          {
            "label": "O*NET OnLine｜11-9081.00 住宿经理",
            "href": "https://www.onetonline.org/link/details/11-9081.00",
            "note": "前厅、房务与维护团队协调；房态、服务质量和经营指标。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码 ECR 与 ECS 的出处；代码不作录用标准。"
          }
        ]
      },
      {
        "id": "rules",
        "title": "安全与许可依据",
        "links": [
          {
            "label": "国家市场监督管理总局｜特种设备安全监察",
            "href": "https://www.samr.gov.cn/",
            "note": "电梯等特种设备维护保养须由制造单位或依法取得许可的单位实施。"
          },
          {
            "label": "国家消防救援局｜消防技术服务与值班要求",
            "href": "https://www.119.gov.cn/",
            "note": "消防设施维保机构条件与控制室值班持证要求的发布入口，引用前核现行版本。"
          }
        ]
      },
      {
        "id": "us-pay",
        "title": "美国工资与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计；只覆盖有薪雇员，排除自雇与业主经营者。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年就业变化与年均空缺，含替换需求。"
          }
        ]
      },
      {
        "id": "us-facilities-lodging-pay-original",
        "title": "美国设施与住宿管理官方职业页",
        "links": [
          {
            "label": "BLS Occupational Outlook Handbook · Facilities Managers",
            "href": "https://www.bls.gov/ooh/management/administrative-services-managers.htm#tab-5",
            "note": "薪酬段落分别列行政和设施两岗。设施行业表先列制造业。"
          },
          {
            "label": "BLS Occupational Outlook Handbook · Lodging Managers",
            "href": "https://www.bls.gov/ooh/management/lodging-managers.htm#tab-6",
            "note": "2025 预测基期 54,800，和雇员工资样本人数分开。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "facilities-managers-vs-lodging-managers",
    "locale": "en",
    "title": "Facilities Managers vs. Lodging Managers: One Chiller Failure, Two Different Numbers",
    "shortTitle": "Uptime vs sellable rooms",
    "description": "The same breakdown produces two answers: how fast the plant comes back, and how many rooms can still be sold tonight. This comparison separates work-order priority, room blocking authority, contract service levels and operating metrics, with a 200-room paper exercise.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A facilities manager answers for whether the building and its systems keep running to contract: which work orders move first, when a shutdown window is allowed, who signs off a vendor's completion, and which jobs may only be done by licensed firms. A lodging manager answers for how many rooms can be sold tonight and whether the guest experience holds: room status, staffing, complaint escalation, revenue and cost. When a chiller fails, one role produces a recovery time and a compliance boundary, the other produces a sellable-room count and a compensation line. Both numbers come from the same event, and neither substitutes for the other.",
      "roleA": {
        "badgeTitle": "Facilities Managers",
        "riasecLabel": "Holland top 3 ECR",
        "aliases": "Posted as facilities manager, plant manager, building operations manager, maintenance superintendent. Owner-operated, third-party managed and industrial sites give authority from different places.",
        "keywords": "Work-order priority, shutdown windows, service levels, vendor acceptance"
      },
      "roleB": {
        "badgeTitle": "Lodging Manager",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Posted as hotel general manager, rooms director, front office manager, innkeeper. Chain, independent and extended-stay properties measure the job differently.",
        "keywords": "Room status and inventory, staffing, complaint escalation, revenue and cost"
      },
      "interviewBoundaryTitle": "Three things to settle before your first shift: who blocks a room, who sets the shutdown window, who escalates an overrun",
      "interviewBoundaryQuestions": [
        "When a room cannot be sold because of a system fault, who signs the block and how often is it rechecked?",
        "Who sets the maintenance window, and who yields when it collides with peak check-in?",
        "If recovery runs past the agreed window, who is notified and what triggers a walk or compensation?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECR and ECS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One failure, two lines of judgment: recovery time and sellable count",
      "summary": "Facilities turns the fault into work orders, windows and acceptance. Lodging turns the same fault into room status, staffing and compensation. They meet at one question: can this room be sold today?",
      "ariaLabel": "How facilities operations and lodging operations divide and hand off",
      "leftZoneTitle": "Facilities side",
      "leftSteps": [
        {
          "title": "Rank the work",
          "detail": "Order by impact and safety exposure, and move anything affecting guest rooms up"
        },
        {
          "title": "Set window and workaround",
          "detail": "Fix the shutdown window, temporary measures and parts arrival, and name who must be on site"
        },
        {
          "title": "Accept and record",
          "detail": "Accept vendor completion against the service level and log recovery time and open items"
        }
      ],
      "centerZoneTitle": "One asset: fault, parts and room status",
      "upperBridge": {
        "title": "Sellability decided",
        "line1": "Which rooms cannot be sold today",
        "line2": "Block, walk and compensation terms"
      },
      "lowerBridge": {
        "title": "Fault reported",
        "line1": "Which floors and rooms are affected",
        "line2": "Expected recovery and interim measures"
      },
      "rightZoneTitle": "Lodging side",
      "rightSteps": [
        {
          "title": "Reconcile inventory",
          "detail": "Line up sellable rooms, in-house guests and expected arrivals to get tonight's gap"
        },
        {
          "title": "Staff and divert",
          "detail": "Shift front office and housekeeping capacity, decide on walks or room-type moves"
        },
        {
          "title": "Resolve and settle",
          "detail": "Handle compensation within authority and write the shift handover"
        }
      ]
    },
    "matrix": {
      "title": "Both coordinate in the same building, but they promise different things",
      "summary": "Seven dimensions, from what each role answers for to where people overreach. Entry and overreach are hidden by default.",
      "roleAColumn": "Facilities management",
      "roleBColumn": "Lodging operations",
      "expandButtonLabel": "Show 2 more: How entry is judged, Easiest overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountability",
          "dimension": "Answers for",
          "roleA": "Whether systems stay available to contract, and whether the work is done compliantly.",
          "roleB": "How many rooms sell tonight, and whether service and revenue targets hold.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "Core record",
          "roleA": "Work orders and priority, asset register, shutdown windows, vendor acceptance sheets.",
          "roleB": "Room status and inventory, schedule, complaint and compensation log, daily revenue.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Hands over",
          "roleA": "A restored system plus a traceable maintenance record.",
          "roleB": "Rooms that can actually be occupied, plus the day's operating result.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "When it goes wrong",
          "roleA": "A deferred repair spreads; unlicensed work shifts liability onto the employer.",
          "roleB": "A bad block or oversell leaves a guest with no room and the property paying for it.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and place",
          "roleA": "Routine rounds plus emergency call-outs; night cover is normal.",
          "roleB": "Set by the arrival curve; checkout and check-in collide.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is judged",
          "roleA": "Whether you have owned an asset register and a vendor contract, and can read drawings and acceptance sheets.",
          "roleB": "Whether you have run a shift, handled a sold-out night and a complaint, and can read inventory and P&L.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Easiest overreach",
          "roleA": "Letting unqualified staff touch life-safety or pressure systems, then backfilling the paperwork.",
          "roleB": "Releasing a blocked room to protect occupancy and letting the front desk absorb it.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two hundred rooms, eight affected, 192 sellable before six o'clock",
      "summary": "Paper case: a 200-room hotel loses air conditioning in eight rooms. Five are scheduled for repair acceptance at the 18:00 checkpoint; three need a part. Tonight's demand is 190 rooms.",
      "triggerLabel": "One fault, two sets of numbers: ",
      "triggerBody": "Facilities reports two times: five awaiting repair acceptance at 18:00 and a lodging status recheck, three out for at least 48 hours. Lodging computes 192 sellable before 18:00 against demand of 190 — a two-room buffer. Parts arrival is still unconfirmed.",
      "triggerCaveat": "Room counts, times and demand are paper assumptions for practising conversion and authority, not a description of a real property or work order.",
      "rows": [
        {
          "stage": "Fix the times",
          "roleLabel": "Facilities manager (paper role)",
          "tone": "roleA",
          "verifiedFacts": "Eight rooms affected; five scheduled for acceptance at 18:00, subject to lodging status recheck; three awaiting a part for at least 48 hours; the shutdown window is agreed with lodging.",
          "openGaps": "Parts arrival is unconfirmed, so 48 hours is the optimistic case.",
          "actionAndApproval": "Sequence work by impact, put the five into today's window, and hold the three on a parts-pending status with a daily recheck."
        },
        {
          "stage": "Compute sellable",
          "roleLabel": "Lodging manager (paper role)",
          "tone": "roleB",
          "verifiedFacts": "Sellable before 18:00 = 200 − 8 = 192; demand 190; buffer 2 rooms, about 1.05% of demand.",
          "openGaps": "No contingency plan is active. Two rooms can absorb a loss of two before demand exceeds supply.",
          "actionAndApproval": "In the mock policy, lodging starts relocation preparations at 191 sellable rooms before 18:00. Lodging approves actual relocations only if sellable rooms fall below confirmed demand."
        },
        {
          "stage": "Who signs the block",
          "roleLabel": "Duty management (paper role)",
          "tone": "roleB",
          "verifiedFacts": "The three parts-pending rooms are marked unsellable and excluded from inventory; the five must be rechecked before release.",
          "openGaps": "The recheck standard and releasing signer are not in the shift handover.",
          "actionAndApproval": "Lodging signs the block; facilities accepts the repair and lodging rechecks status before either releases a room."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handling defensible",
      "recoveryAcceptanceCriteria": "Unsellable rooms excluded from inventory, both time points stated separately, blocks signed, and rooms released only after recheck. All four, or the work is half done.",
      "defenseLayerNote": "The line is not who understands the chiller. One role promises the system recovers and the work is compliant; the other promises tonight's room count and the guest's arrangements."
    },
    "payAndCerts": {
      "title": "Pay: the U.S. figures subtract cleanly, the industry spread does not",
      "summary": "The two exact occupations can be compared using the same national survey. Sector figures answer a different question.",
      "salaryHeading": "Scope first, subtraction second",
      "salaryBody": "May 2025 OEWS, wage and salary workers, exact occupations. Facilities managers (11-3013): median $106,660, 10th percentile $64,480, 90th percentile $176,120. Lodging managers (11-9081): median $69,250, with $40,070 at the 10th percentile, $49,530 at the 25th, $94,030 at the 75th and $128,880 at the 90th. The $37,410 gap between medians can be subtracted: same period, same table, same population. It describes two distribution positions, not the raise an individual would get by changing titles.\n\nFacilities manager medians vary across the examples in the wage source: manufacturing $129,620, healthcare and social assistance $98,190, local government excluding education and hospitals $107,700, and educational services $100,780. The highest and lowest cited examples differ by $31,430. That is smaller than the $37,410 national gap and represents a different comparison. The examples do not establish what any one employer pays. The annual 25th and 75th percentiles for Facilities Managers are $82,020 and $138,870, respectively.\n\nCoverage limits: OEWS excludes self-employed workers and business owners, so a lodging post held by an owner-operator may not appear in the wage table at all. Employment counts also come from different measures — OEWS puts lodging managers at 42,620, while the BLS projection baseline for 2025 is around 54,800; do not subtract one from the other. Projections: facilities managers 165,900 jobs in 2025, +4.6% to 2035 (about 7,600 net), roughly 14,200 openings a year. Lodging managers +3.8%, roughly 5,500 openings a year. Openings include replacement demand and are not new positions.",
      "certs": [
        {
          "name": "Facilities: the licensed act is not the manager's act",
          "officialScope": "Elevator and other regulated equipment must be maintained by the manufacturer or a licensed contractor; fire protection systems must be serviced by qualified firms, with alarm and suppression work falling under state or local licensing rules.",
          "workplaceBoundary": "The manager selects the qualified firm, schedules the window, accepts the work and keeps records. Signing off on work performed by unqualified staff puts liability on the employer, not on the vendor alone.",
          "verificationTips": "Ask for the contract's licensing clause, the acceptance criteria, and who verifies contractor credentials each year."
        },
        {
          "name": "Lodging: operating licenses attach to the property",
          "officialScope": "A lodging property holds health, fire, and where applicable food-service and pool permits; these are property and operator licenses, not personal credentials for the manager.",
          "workplaceBoundary": "The manager's authority to block rooms, walk guests or approve compensation comes from company policy and a delegated dollar limit, not from a license.",
          "verificationTips": "Ask for the compensation authority limit and who approves above it."
        },
        {
          "name": "Shared: safety duties follow the task, not the title",
          "officialScope": "OSHA general industry rules cover walking-working surfaces, lockout/tagout, respiratory protection and hazard communication depending on the site; local fire codes add inspection and drill duties.",
          "workplaceBoundary": "A written program is not evidence of compliance. What can be checked is who owns each task, when it was last drilled, and how deficiencies were closed.",
          "verificationTips": "Ask when the last drill was, who tracks corrective actions, and what the site's lockout procedure covers."
        }
      ],
      "interviewChecklistTitle": "Four questions for the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Authority limits",
          "question": "Who signs a room block, a shutdown or a walk, and what is my dollar limit?"
        },
        {
          "label": "Vendors and acceptance",
          "question": "Which service levels are in the contract, and who signs acceptance?"
        },
        {
          "label": "Cover and response",
          "question": "Who is on call at night and on holidays, and how is response time measured?"
        },
        {
          "label": "Scorecard",
          "question": "Is the role measured on occupancy, guest scores, energy use or work-order completion?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills to build and conditions to accept",
      "summary": "Tick them separately. Facilities means night call-outs; lodging means peak days and complaints in your face.",
      "skillsHeading": "Skills I would invest in",
      "skillsOptions": [
        {
          "id": "workorder",
          "track": "roleA",
          "label": "Rank work orders on impact",
          "summary": "Prioritising by exposure and safety rather than by who called loudest.",
          "interviewQuestions": [
            "Who sets priority in the CMMS, and can it be overridden?"
          ]
        },
        {
          "id": "contract",
          "track": "roleA",
          "label": "Accept work against the contract",
          "summary": "Checking response and completion against written service levels, not impressions.",
          "interviewQuestions": [
            "Are service levels and credits written into the contract?"
          ]
        },
        {
          "id": "roomstate",
          "track": "roleB",
          "label": "Keep room inventory honest",
          "summary": "Reconciling sellable, occupied and arriving rooms instead of estimating.",
          "interviewQuestions": [
            "Who maintains room status, and how often does it sync?"
          ]
        },
        {
          "id": "deescalate",
          "track": "roleB",
          "label": "Settle a complaint at the desk",
          "summary": "Resolving within authority instead of escalating everything upward.",
          "interviewQuestions": [
            "What can the front desk settle without approval?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I could live with",
      "conditionsOptions": [
        {
          "id": "night",
          "track": "roleA",
          "label": "Night call-outs",
          "summary": "Being woken at 2 a.m. and working the next day anyway.",
          "interviewQuestions": [
            "How often is the on-call rotation, and is it compensated?"
          ]
        },
        {
          "id": "site-a",
          "track": "roleA",
          "label": "Mechanical rooms and roofs",
          "summary": "Heat, noise and heights are part of the rounds.",
          "interviewQuestions": [
            "What safety training is provided for site work?"
          ]
        },
        {
          "id": "peak",
          "track": "roleB",
          "label": "Sold-out peaks",
          "summary": "Queues at the desk and housekeeping racing the clock.",
          "interviewQuestions": [
            "How is staffing added during peak season?"
          ]
        },
        {
          "id": "complaint",
          "track": "roleB",
          "label": "Complaints aimed at you",
          "summary": "Guests arrive upset and expect a decision on the spot.",
          "interviewQuestions": [
            "How does escalation to the GM get closed out?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a failure that hit a sold-out night: who decided to block rooms, on what basis, and how was it compensated and reviewed?"
      ],
      "crossTrackNote": "Tick across both columns. A single breakdown shows whether the pull is systems, or complaints and an occupancy number you can carry.",
      "offlinePrintHint": "Print this and note the on-call frequency and peak months you could accept, then compare with the property's schedule."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper task: 200 rooms, eight affected",
      "summary": "Paper only: fix the time points, compute sellable and buffer, then judge who signs the block. Both tracks give the before and projected after 18:00 inventory. Count the five rooms only after repair acceptance and status checks.",
      "publicLinksHeading": "Public originals to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 11-3013.00 facilities manager tasks",
          "href": "https://www.onetonline.org/link/details/11-3013.00"
        },
        {
          "label": "O*NET 11-9081.00 lodging manager tasks",
          "href": "https://www.onetonline.org/link/details/11-9081.00"
        },
        {
          "label": "OSHA | Facilities management safety",
          "href": "https://www.osha.gov/safety-management/hazard-identification"
        }
      ],
      "factSummaryHeading": "Case material (paper assumptions): ",
      "taskA": {
        "title": "Facilities track: timing and recovery",
        "instruction": "Three lines: (1) rooms available before and after 18:00; (2) which rooms get repaired first; (3) who accepts the repair and on what basis a room is released."
      },
      "taskB": {
        "title": "Lodging track: sellable and buffer",
        "instruction": "Calculate sellable inventory before 18:00 and the buffer in rooms and as a share of demand. State whether preparations start now, the threshold for preparation, what would permit actual relocation and who signs."
      },
      "rubricTitle": "Self-check: three numbers and one authority",
      "rubricHeading": "Three shared items plus one track item",
      "rubricPassRule": "All three shared items and the chosen track item must hold; counting an unsellable room as inventory means redo.",
      "rubricItems": [
        "Shared 1: 8 affected; 192 sellable now. Inventory reaches 197 only after all five pass the 18:00 facilities acceptance and subsequent lodging status rechecks.",
        "Shared 2: unsellable rooms excluded from inventory; the three parts-pending rooms carry their own status.",
        "Shared 3: lodging signs blocks; facilities confirms the shutdown window.",
        "Facilities track: a released room needs acceptance plus a status recheck, both recorded.",
        "Lodging track | The buffer is two rooms (about 1.05%). Prepare at 191 sellable rooms before 18:00. Lodging approves relocation only when confirmed demand exceeds sellable inventory."
      ],
      "sampleAnswerALabel": "Facilities track answer: ",
      "sampleAnswerA": "Before 18:00 there are 192 sellable rooms. At 18:00, facilities checks the five repairs. Once those and the subsequent lodging status checks pass, there are 197 sellable rooms. Three awaiting parts stay out. Put the five on the near-term list. Facilities records the shutdown window and repair acceptance, then lodging records its recheck separately and signs the inventory blocks before release.",
      "sampleAnswerBLabel": "Lodging track answer: ",
      "sampleAnswerB": "Demand is 190 and 192 are sellable, a two-room buffer (about 1.05%). Inventory reaches 197 only after all five pass the 18:00 facilities checkpoint and the subsequent lodging status recheck. Three stay on parts hold. If it falls to 191 before 18:00, lodging prepares alternatives. Lodging approves an actual relocation only if confirmed demand exceeds sellable inventory. Facilities verifies the shutdown window. At 192, preparations are not triggered. Lodging signs room blocks.",
      "factSummary": "Inventory. 200 guest rooms; an air-conditioning failure affects 8.\n\nTiming. 5 rooms scheduled to return at the 18:00 checkpoint; 3 awaiting a part for at least 48 hours. Tonight's demand is 190 rooms.\n\nExclude unsellable rooms. Lodging signs blocks; facilities confirms the shutdown time and repair acceptance. Lodging rechecks status before release. The three parts-pending rooms remain excluded. In the mock policy, lodging starts relocation preparations at 191 sellable rooms before 18:00. Lodging approves actual relocations only if sellable rooms fall below confirmed demand."
    },
    "tools": {
      "title": "Decide first: are you protecting uptime or inventory?",
      "summary": "One signature keeps the plant running; the other keeps a room sellable. Four entry points, chosen by what you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Side by side",
          "tone": "neutral",
          "title": "Shutdown windows vs room blocks",
          "description": "Work orders, recovery times and sellable rooms in one view.",
          "purposeHint": "Use when both postings say \"coordinate engineering and operations\" and you cannot tell who signs the block.",
          "ctaLabel": "Compare roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Next step",
          "meta": "Action record",
          "tone": "accent",
          "title": "Pre-start checklist",
          "description": "Turn authority limits, service levels and scorecards into questions.",
          "purposeHint": "For moving into property or hotel operations without guessing at approval chains.",
          "ctaLabel": "Open the pre-shift sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Systems and people preference scan",
          "description": "Whether you would rather watch equipment or watch a service floor.",
          "purposeHint": "When you have done both and want a clearer read.",
          "ctaLabel": "Take the test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "On-call and peak pressure fit check",
          "description": "How you handle night call-outs, sold-out nights and complaints.",
          "purposeHint": "When operations appeals but the schedule is the open question.",
          "ctaLabel": "Check fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Both role profiles",
      "profileLinks": [
        {
          "label": "Facilities Managers",
          "href": "/en/career/jobs/facilities-managers"
        },
        {
          "label": "Lodging Manager",
          "href": "/en/career/jobs/lodging-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-building",
        "question": "In one hotel, are these jobs basically the same?",
        "answer": "No. Facilities answers for system availability and compliance: work orders, shutdowns, vendor acceptance. Lodging answers for tonight's sellable rooms and the guest experience: blocks, walks, compensation. In one breakdown they produce different numbers from the same event, and neither can sign for the other."
      },
      {
        "id": "codes",
        "question": "ECR and ECS differ by one letter. What does that tell me?",
        "answer": "Only emphasis: both lean on organising and persuading, while the third letter splits between hands-on systems and service with people. It does not rank the roles, and it does not confer authority to block a room — that comes from delegated limits written into the job."
      },
      {
        "id": "sell-blocked",
        "question": "Can a room with a fault be sold and fixed later?",
        "answer": "No. An unsellable room must leave inventory to prevent overselling. Block it and confirm the shutdown window. Reaching a reserve threshold can trigger contingency preparation. Relocate guests only when confirmed demand exceeds available rooms and the assigned manager approves."
      },
      {
        "id": "pay",
        "question": "Is the national median usable for either job?",
        "answer": "The national medians differ by $37,410. The facilities industry examples in this page differ by $31,430, a separate comparison. For two offers in the same metro and level, annualize guaranteed base and paid weeks; list shift premiums, performance pay and travel or on-call costs separately. Ask which grade covers contractor acceptance, budgets or asset planning on the facilities side and room inventory, service recovery or staffing on the lodging side. A title that only adds ticket entry or calendar updates without ownership may offer little evidence for a higher grade."
      },
      {
        "id": "qualification",
        "question": "Does a facilities manager need a trade license?",
        "answer": "Usually not, and usually should not be doing the licensed work. Elevator and regulated equipment maintenance, fire protection servicing and alarm work are performed by licensed or qualified firms. The manager's job is choosing the firm, setting the window, accepting the work and keeping the record."
      },
      {
        "id": "ai",
        "question": "Where does automation actually reach here?",
        "answer": "On the facilities side: classifying work orders, comparing asset history, flagging maintenance due. On the lodging side: consolidating room status, forecasting demand, dispatching requests. Neither can sign: whether recovery meets the standard, whether a room may be released, how much compensation is approved."
      },
      {
        "id": "switch",
        "question": "What would a switch between the two require?",
        "answer": "Facilities to lodging means learning inventory and rate logic, complaint handling and rotas. Lodging to facilities means asset registers, vendor contracts and acceptance standards. The shared skill is reading one failure from both sides: how long until it is back, and how many rooms are still sellable."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-tables",
        "title": "Wage tables behind the numbers",
        "links": [
          {
            "label": "OEWS | wage tables by occupation",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Wage and salary workers only; owners and the self-employed fall outside the count."
          },
          {
            "label": "O*NET | 11-3013.00 national wages",
            "href": "https://www.onetonline.org/link/localwages/11-3013.00",
            "note": "Facilities manager percentiles: $64,480 / $82,020 / $106,660 / $138,870 / $176,120."
          },
          {
            "label": "Projections table | 2025–2035",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 change and average annual openings, including replacement demand."
          }
        ]
      },
      {
        "id": "task-files",
        "title": "Task files for both roles",
        "links": [
          {
            "label": "O*NET OnLine | 11-3013.00",
            "href": "https://www.onetonline.org/link/details/11-3013.00",
            "note": "Facilities, equipment, budgets, contracts and vendor delivery; safety and compliance checks."
          },
          {
            "label": "O*NET OnLine | 11-9081.00",
            "href": "https://www.onetonline.org/link/details/11-9081.00",
            "note": "Front office, housekeeping and maintenance coordination; room status and operating metrics."
          },
          {
            "label": "O*NET interest type file (31.0)",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the ECR and ECS codes; codes describe activity type, not hiring standards."
          }
        ]
      },
      {
        "id": "safety",
        "title": "Safety and licensing rules",
        "links": [
          {
            "label": "OSHA | Facility management and maintenance",
            "href": "https://www.osha.gov/safety-management/hazard-identification",
            "note": "Hazard communication, lockout/tagout and walking-working surface duties by task."
          },
          {
            "label": "NFPA | Fire protection system inspection",
            "href": "https://www.nfpa.org/codes-and-standards",
            "note": "Inspection and testing standards referenced by local fire codes; adoption varies by jurisdiction."
          }
        ]
      },
      {
        "id": "us-facilities-lodging-pay-original",
        "title": "BLS facilities and lodging reference pages",
        "links": [
          {
            "label": "BLS Occupational Outlook Handbook · Facilities Managers",
            "href": "https://www.bls.gov/ooh/management/administrative-services-managers.htm#tab-5",
            "note": "The Pay section separates facilities managers from administrative services managers and labels the industry rows."
          },
          {
            "label": "BLS Occupational Outlook Handbook · Lodging Managers",
            "href": "https://www.bls.gov/ooh/management/lodging-managers.htm#tab-6",
            "note": "The employment projections use a 2025 baseline of 54,800, separate from the OEWS count."
          }
        ]
      }
    ]
  },
  {
    "pairId": "facilities-managers-vs-lodging-managers",
    "locale": "zh-TW",
    "title": "設施管理主管 vs 旅館營運主管：同一台空調停機，一個算復原時間，一個算還能賣幾間房",
    "shortTitle": "設施可用 vs 客房可售",
    "description": "同一棟樓、同一次故障，兩條判斷線完全不同：一條對設備復原與合規負責，一條對當晚可售房與旅客體驗負責。本文比較工單優先序、封房權限、契約服務指標與經營口徑，並附一份 200 間房的紙上測算。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "設施管理主管對「這棟建築與設備還能不能照契約運作」負責：工單怎麼排優先序、保養窗口怎麼定、廠商完工誰驗收、哪些作業必須由合格廠商執行。旅館營運主管對「今晚有幾間能賣、旅客體驗守不守得住」負責：房況、排班、客訴升級、營收與成本。同一次空調停機，前者算復原時間與合規界線，後者算可售房數與補償口徑——兩個數字都來自同一次故障，但不能互相替代。",
      "roleA": {
        "badgeTitle": "設施管理主管",
        "riasecLabel": "何倫 前三維 ECR",
        "aliases": "職缺常寫作設施主管、物業管理主任、廠務主管、園區營運主管。業主自管、物業管理公司與工廠廠務，權限來源不同。",
        "keywords": "工單優先序、保養窗口、契約服務指標、廠商驗收"
      },
      "roleB": {
        "badgeTitle": "旅館營運主管",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "職缺常寫作旅館總經理、客務部主管、前檯經理、店長。連鎖品牌、獨立旅館與民宿，考核口徑差別很大。",
        "keywords": "房況與可售房、排班人力、客訴升級、營收與成本"
      },
      "interviewBoundaryTitle": "上工前問清三件事：誰能封房、誰能定保養窗口、逾時誰通報",
      "interviewBoundaryQuestions": [
        "房間因設備因素不可售時，由誰簽封房、多久複檢一次？",
        "保養窗口由誰定？跟入住高峰衝突時誰讓步？",
        "復原時間超過約定時限，通報給誰、依什麼條款啟動轉訂或補償？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECR 與 ECS。分數描述活動偏好，職缺要求、執業及簽核權另查。 前兩位相同，說明都以推動落地與協調為主；第三位一個是 R（現場與設備），一個是 S（服務與人員）。"
    },
    "topology": {
      "title": "一次故障，兩條判斷線：復原時間與可售房數",
      "summary": "設施線把故障變成工單、窗口與驗收，營運線把同一件事變成房況、人力與補償。兩條線在「這間房今天能不能賣」這個節點交接。",
      "ariaLabel": "設施運維與旅館營運的分工與交接",
      "leftZoneTitle": "設施這一側",
      "leftSteps": [
        {
          "title": "定優先序",
          "detail": "依影響範圍與安全風險排工單，把影響客房的項目提到前面"
        },
        {
          "title": "定窗口與替代方案",
          "detail": "確認停機窗口、臨時措施與零件到貨時間，寫清誰在場配合"
        },
        {
          "title": "驗收與留檔",
          "detail": "依契約服務指標驗收廠商完工，把復原時間與待處理項目記進台帳"
        }
      ],
      "centerZoneTitle": "同一台設備：故障、零件與房況",
      "upperBridge": {
        "title": "可售判斷",
        "line1": "哪些房今天不能賣",
        "line2": "封房、轉訂與補償口徑"
      },
      "lowerBridge": {
        "title": "故障通報",
        "line1": "影響哪些樓層與房間",
        "line2": "預計復原時點與臨時措施"
      },
      "rightZoneTitle": "營運這一側",
      "rightSteps": [
        {
          "title": "核房況與需求",
          "detail": "把可售房、在住與預計到店對齊，算出當晚缺口"
        },
        {
          "title": "排人力與分流",
          "detail": "依缺口調前檯與房務人力，決定是否啟動轉訂或調整房型"
        },
        {
          "title": "處理客訴與結算",
          "detail": "依授權處理補償，把當班處理寫進交接紀錄"
        }
      ]
    },
    "matrix": {
      "title": "都在同一棟樓裡協調，但承諾的東西不同",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行與越界點七項對照，前五項預設展開。",
      "roleAColumn": "設施管理主管",
      "roleBColumn": "旅館營運主管",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "設備與建築能不能照契約指標持續可用，作業是否合規。",
          "roleB": "今晚能賣幾間，旅客體驗與經營指標守不守得住。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "工單與優先序、設備台帳、保養窗口、廠商驗收單。",
          "roleB": "房況與可售房、排班表、客訴與補償紀錄、當日營收。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "復原運作的系統與一份可追溯的維修檔案。",
          "roleB": "一間間可入住的房與一份當日經營結果。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "該修的沒修，故障擴散；該合格的作業沒做，責任落到使用單位。",
          "roleB": "超賣與封房判斷失誤，旅客到店無房，口碑與理賠給付雙損。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "查日常巡檢及報修交接，確認夜間由誰回應、待命是否計薪。",
          "roleB": "跟著住房曲線走，退房與入住高峰撞在一起。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼看",
          "roleA": "看有沒有管過完整設備台帳與外包契約，會不會讀圖說與驗收單。",
          "roleB": "看有沒有帶過班、處理過滿房與客訴，會不會看房況與經營報表。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "讓不合格的人動消防或昇降設備，事後補紀錄。",
          "roleB": "為保住住房率把不可售房放出去，讓前檯現場善後。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩百間房，八間受影響，十八點前只有一百九十二間能賣",
      "summary": "紙上情境：旅館兩百間客房，空調主機故障影響八間，其中五間預計於十八點查驗時完成驗收，三間要等零件。當晚預計需房一百九十間。",
      "triggerLabel": "同一次故障，兩種口徑：",
      "triggerBody": "設施端給出兩個時點：五間預計十八點驗收，營運端隨後複核房況，其餘三間至少四十八小時。營運端依一百九十間需求核算，十八點前可售一百九十二間，緩衝兩間。零件到貨時間尚未確認。",
      "triggerCaveat": "房量、時點與需求都是紙上設定，只用來練習口徑換算與權限判斷，不對應任何真實旅館或工單。",
      "rows": [
        {
          "stage": "先定時點",
          "roleLabel": "設施管理主管（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "受影響八間；五間待十八點驗收與房況複核；三間待件，預計不少於四十八小時；保養窗口已與營運端對齊。",
          "openGaps": "零件到貨未確認，四十八小時是最樂觀估計。",
          "actionAndApproval": "依影響範圍排序工單，把五間排進當日窗口；三間掛待件狀態，每日複檢一次。"
        },
        {
          "stage": "再算可售",
          "roleLabel": "旅館營運主管（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "十八點前可售 200 − 8 = 192 間；需求 190 間；緩衝 2 間，約為需求的 1.05%。",
          "openGaps": "備援方案尚未啟動。兩間餘裕最多吸收兩間損失，低於需求才形成缺口。",
          "actionAndApproval": "題設規定 18:00 前可售房降至 191 間即啟動轉住準備。只有確認需求多於可售房，旅宿主管才核可實際轉住。"
        },
        {
          "stage": "誰簽封房",
          "roleLabel": "當班管理（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "三間待件房在系統中標為不可售，不計入可售房；五間復原後須複檢才可放出。",
          "openGaps": "複檢標準與簽放人未寫進當班交接。",
          "actionAndApproval": "封房由營運主管簽；復原後由設施端驗收、營運端複檢房況，雙方各留一筆紀錄。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "不可售房不計入可售、兩個時點分別標註、封房有簽發人、復原後經複檢才放出。四項齊了才算完成。",
      "defenseLayerNote": "兩職的分界不在誰更懂這台設備，而在承諾對象不同：一個承諾系統復原與合規，一個承諾今晚的房間數與旅客安排。"
    },
    "payAndCerts": {
      "title": "薪資：先找到對應職類，再談能不能相減",
      "summary": "職類別薪資調查依職類分列；沒有對應職類就沒有可比數字。美國那一組同期同表，可以相減，但不能換算成新臺幣。",
      "salaryHeading": "三個問題：哪個職類、哪一期、能不能減",
      "salaryBody": "勞動部職類別薪資調查的表 3 依職類分列，數字屬職類合併平均，不是職稱單列。本頁未取得對應「設施管理主管」與「旅館營運主管」這兩個職稱的職類數值；要用這張表，得先確認該職缺在調查裡歸入哪一職類，再取那一列的經常性薪資與全年薪資所得，不能用相鄰職類直接替代。\n\n第二個問題是同期。表 3 的經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年全年，兩個統計量不同期，不能互相折算，也不能把平均值當成個人月薪。\n\n臺灣本頁未找到這兩個職稱的對應職類數字，不能用鄰近職類推算。美國受僱人員同表的兩個全國職業中位差為 37,410 美元；列舉的設施主管產業值相差 31,430 美元，比前者小且屬另一種比較。職缺的本薪、輪班與責任級別仍按聘書核對。",
      "certs": [
        {
          "name": "設施端：合格廠商執行，管理端負責選商與驗收",
          "officialScope": "建築物昇降設備的維護保養與安全檢查，須由專業廠商及檢查機構辦理；消防安全設備的檢修應由消防設備師或設備士、或合格檢修機構為之。",
          "workplaceBoundary": "設施管理主管通常不是動手的人，職責是選對合格廠商、確認作業窗口、驗收並留檔；由不合格人員施作，責任落在使用單位與管理權人。",
          "verificationTips": "問清外包契約的資格條款、驗收標準，以及消防與昇降設備的定期檢查安排。"
        },
        {
          "name": "營運端：場所登記與個人資格是兩回事",
          "officialScope": "旅館業與民宿須依相關規定申請登記並符合建築、消防、衛生等條件；提供餐飲另涉食品業者登錄與衛生規範。這些是場所與經營主體的條件。",
          "workplaceBoundary": "場所登記不等於個人資格；營運主管能簽封房、轉訂與補償的額度，依公司內部授權規定。",
          "verificationTips": "問清封房與補償的授權額度、超限找誰簽核。"
        },
        {
          "name": "物業管理：公司須經許可，人員依職務分工",
          "officialScope": "公寓大廈管理維護公司須經中央主管機關許可並依規定聘用技術服務人員；管理服務人的資格與訓練依相關辦法辦理。",
          "workplaceBoundary": "公司許可不代表每位現場人員都有對應資格；現場主管的權限仍依契約與管委會授權而定。",
          "verificationTips": "問清公司許可行業別、案場契約的服務範圍與授權界線。"
        }
      ],
      "interviewChecklistTitle": "面談時問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "授權界線",
          "question": "封房、停機、轉訂，各由誰簽？我的額度是多少？"
        },
        {
          "label": "外包與驗收",
          "question": "廠商考核看哪幾項指標？驗收單誰簽？"
        },
        {
          "label": "值班與回應",
          "question": "夜間與假日誰值班？回應時限怎麼算？"
        },
        {
          "label": "考核口徑",
          "question": "依住房率、客訴率、能耗還是工單完成率考核？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的本事，和能接受的節奏",
      "summary": "技能與條件分開勾。願意做設施的人要接受夜間搶修；願意做營運的人要接受高峰與客訴。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "workorder",
          "track": "roleA",
          "label": "把工單排出優先序",
          "summary": "願意依影響範圍與安全風險排序，而不是依誰催得急。",
          "interviewQuestions": [
            "工單系統裡優先序由誰定？"
          ]
        },
        {
          "id": "contract",
          "track": "roleA",
          "label": "用契約指標驗收廠商",
          "summary": "願意依回應時限與完工標準驗收，不憑印象簽字。",
          "interviewQuestions": [
            "服務指標寫進契約了嗎？扣款條款怎麼執行？"
          ]
        },
        {
          "id": "roomstate",
          "track": "roleB",
          "label": "把房況算準",
          "summary": "願意即時核可售房與在住，不用估算填報表。",
          "interviewQuestions": [
            "房況由誰維護？多久同步一次？"
          ]
        },
        {
          "id": "deescalate",
          "track": "roleB",
          "label": "把客訴壓在現場",
          "summary": "願意在授權範圍內當場處理，而不是層層上報。",
          "interviewQuestions": [
            "前檯的現場處理額度是多少？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "night",
          "track": "roleA",
          "label": "夜間搶修值班",
          "summary": "能接受半夜被叫起，隔天照常上班。",
          "interviewQuestions": [
            "值班頻率多久一次？有沒有補休？"
          ]
        },
        {
          "id": "site-a",
          "track": "roleA",
          "label": "跑機房與屋頂",
          "summary": "能接受高溫、噪音與登高的現場環境。",
          "interviewQuestions": [
            "現場作業的安全訓練怎麼安排？"
          ]
        },
        {
          "id": "peak",
          "track": "roleB",
          "label": "滿房與退房高峰",
          "summary": "能接受節假日前檯排隊、房務趕房。",
          "interviewQuestions": [
            "旺季人力怎麼補？"
          ]
        },
        {
          "id": "complaint",
          "track": "roleB",
          "label": "當面處理客訴",
          "summary": "能接受旅客情緒直接衝著你來，還要給方案。",
          "interviewQuestions": [
            "客訴升級到總經理後怎麼收尾？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「設備故障撞上滿房」的經歷問：當時誰先決定封房、依什麼判斷、事後怎麼補償與檢討？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用一次真實的故障處置判斷：這份工作只符合你對設備的興趣，還是連客訴與經營指標也能接受。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的值班頻率與高峰月份，面談時對照對方的排班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：兩百間房，八間受影響",
      "summary": "只看紙上材料：先定時點，再算可售與緩衝，最後判封房權限。 兩軌都交 18:00 前與預計之後的可售量。五間須完成驗收及房況複核才計入。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 11-3013.00 設施管理任務",
          "href": "https://www.onetonline.org/link/details/11-3013.00"
        },
        {
          "label": "O*NET 11-9081.00 旅館營運任務",
          "href": "https://www.onetonline.org/link/details/11-9081.00"
        },
        {
          "label": "勞動部｜表3 全時受僱員工薪資",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "設施軌 · 時點與復原",
        "instruction": "寫三行：① 18:00 前與 18:00 後分別有幾間可用；② 哪幾間優先修；③ 復原後誰驗收、依什麼放出。"
      },
      "taskB": {
        "title": "營運軌 · 可售與緩衝",
        "instruction": "算 18:00 前可售房數及餘裕比例。說明當下需不需要啟動準備、多少間會啟動準備、何時能實際轉住，以及由誰核可。"
      },
      "rubricTitle": "自查：三個數字加一條權限",
      "rubricHeading": "三條共用加各軌一條",
      "rubricPassRule": "三條共用判定全對、本軌再加一條，才算合格；把不可售房算進可售，判定為不合格。",
      "rubricItems": [
        "共用一｜8 間受影響，目前可售 192 間；五間在 18:00 驗收並複核房況後，可售才增至 197 間。",
        "共用二｜口徑對：不可售房不計入可售，三間待件另標狀態。",
        "共用三｜權限對：封房由營運主管簽，保養窗口由設施主管確認。",
        "設施軌｜復原後須驗收並複檢房況，兩筆紀錄齊全才放出。",
        "旅宿軌｜餘裕兩間約為需求的 1.05%。18:00 前降至 191 間便啟動準備；確認需求超過可售房才由旅宿主管核可實際轉住。"
      ],
      "sampleAnswerALabel": "設施軌樣答：",
      "sampleAnswerA": "十八點前 200−8=192 間，五間在 18:00 維修驗收，之後複核房況，全數通過才回到 200−3=197 間。待料三間不算庫存。先排可恢復的五間。設施端確認停用時段及完工驗收，旅宿主管另記房況複核，通過者才開放銷售，未通過的由旅宿主管續簽封房。",
      "sampleAnswerBLabel": "營運軌樣答：",
      "sampleAnswerB": "晚間需求 190，現有 192 間可售，餘裕 2 間約占 1.05%。18:00 是設施驗收節點，五間均通過驗收與接續的旅宿房況複核，才能達到 197，三間缺料暫不計。若 18:00 前降至 191，旅宿主管先備轉住方案。確認需求超過可售房，才由該主管核可轉住；停用時段向設施主管確認。 現有 192 間，尚未觸發轉住準備；封房由旅宿主管簽核。",
      "factSummary": "房量。 200 間客房；空調故障影響 8 間。\n\n時點。 預計 5 間在當日 18:00 查驗通過後復原；3 間待零件，至少 48 小時。當晚需求 190 間。\n\n不可售房須排除。旅宿主管簽封房；設施主管確認停用時段、完工驗收，旅宿端再複核房況。三間待零件仍不計。 題設規定 18:00 前可售房降至 191 間即啟動轉住準備。只有確認需求多於可售房，旅宿主管才核可實際轉住。"
    },
    "tools": {
      "title": "先分清你要保設備可用，還是保房間可售",
      "summary": "一個簽字保的是系統復原與合規，一個簽字保的是今晚有房。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "停機窗口與封房權限",
          "description": "把工單、復原時點與可售房並排看。",
          "purposeHint": "兩份職缺都寫「協調工程與營運」，看不出誰簽封房時用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "上工前的核對頁",
          "description": "把授權額度、回應時限與考核口徑寫成面談問題。",
          "purposeHint": "準備進物業或旅館，怕問不清權限時使用。",
          "ctaLabel": "開啟核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "現場與協調偏好自評",
          "description": "看你更願意盯設備狀態，還是更願意盯人與服務。",
          "purposeHint": "兩個方向都做過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "值班與高峰壓力適應測驗",
          "description": "梳理你對夜間搶修、滿房與客訴的接受度。",
          "purposeHint": "想轉營運職，但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "設施管理主管",
          "href": "/zh-TW/career/jobs/facilities-managers"
        },
        {
          "label": "旅館營運主管",
          "href": "/zh-TW/career/jobs/lodging-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-building",
        "question": "在同一家旅館裡，這兩個職務是不是差不多？",
        "answer": "不是。設施主管對設備與建築的可用性與合規負責，簽的是工單與驗收；營運主管對當晚可售房與旅客體驗負責，簽的是封房、轉訂與補償。同一次故障，兩人給出的是兩個數：復原時間與可賣房數。"
      },
      {
        "id": "codes",
        "question": "ECR 和 ECS 只差一個字母，能說明什麼？",
        "answer": "只說明重心：前兩位都以推動落地與協調為主，第三位一個是現場與設備，一個是服務與人員。它不能排出高低，也不能推出誰有封房權。權限來自職務授權與內部規定，興趣代碼只描述活動類型。"
      },
      {
        "id": "sell-blocked",
        "question": "房間設備有問題，能不能先賣出去再修？",
        "answer": "不可售房先退出可售清單。達備援門檻先準備轉住方案，確認需求高於可售房才由旅宿主管核可實際轉住。"
      },
      {
        "id": "pay",
        "question": "兩職薪資能直接比嗎？",
        "answer": "美國職務中位數可按同期同口徑比較；臺灣沒有兩個對應職類數字便不做本地差額。同地同職等先拆本薪、保證給付月數、輪班和績效。設施端核資產保養、發包與驗收是否納入升等，旅宿端核房況、客訴與值勤是否算進職等。只整理叫修或房況表、沒有複核分工的職缺不易留下升等證據。年底用相同保底年額比較，另列差旅、待命和條件獎金。"
      },
      {
        "id": "qualification",
        "question": "設施主管需要自己具備技術證照嗎？",
        "answer": "通常不必自己動這些設備，也不應由不合格人員施作。昇降設備的維護與安全檢查須由專業廠商及檢查機構辦理，消防安全設備檢修須由消防設備師、設備士或合格機構為之；設施主管的職責是選商、定窗口、驗收與留檔。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手什麼？",
        "answer": "設施端能做的是工單分類、設備履歷比對與保養提醒；營運端能做的是房況彙整、需求預測與派工。兩邊都不能替人簽：復原是否達標、房能不能放出、補償給到多少，都要有授權的人確認。"
      },
      {
        "id": "switch",
        "question": "兩職之間轉，要補什麼？",
        "answer": "從設施轉營運，要補房況與營收口徑、客訴處理與排班；從營運轉設施，要補設備台帳、外包契約與驗收標準。共通的是在同一次故障裡同時看兩邊：復原要多久，房還能賣幾間。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "職類薪資原始表",
        "links": [
          {
            "label": "勞動部｜表3 全時受僱員工人數、薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "置於各行業合計、依職類分列；經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年。"
          },
          {
            "label": "勞動部｜114 年職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "調查範圍、全時受僱人員、經常性薪資與全年薪資所得定義。"
          }
        ]
      },
      {
        "id": "task-files",
        "title": "工作內容與興趣原始檔",
        "links": [
          {
            "label": "O*NET OnLine｜11-3013.00",
            "href": "https://www.onetonline.org/link/details/11-3013.00",
            "note": "設施、設備、預算、契約與廠商交付的統籌；含安全與合規核對。"
          },
          {
            "label": "O*NET OnLine｜11-9081.00",
            "href": "https://www.onetonline.org/link/details/11-9081.00",
            "note": "前檯、房務與維護團隊協調；房況、服務品質與經營指標。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職代碼 ECR 與 ECS 的出處；代碼不作錄用標準。"
          }
        ]
      },
      {
        "id": "rules",
        "title": "安全與許可依據",
        "links": [
          {
            "label": "全國法規資料庫｜消防法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0120001",
            "note": "消防安全設備檢修與管理權人責任；檢修人員資格依相關辦法。"
          },
          {
            "label": "全國法規資料庫｜公寓大廈管理條例",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070118",
            "note": "管理維護公司許可與管理服務人規範；案場授權依區分所有權人會議與契約。"
          },
          {
            "label": "全國法規資料庫｜發展觀光條例",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0110001",
            "note": "旅館業與民宿的登記與管理規定；場所條件另依建築、消防、衛生法規。"
          }
        ]
      },
      {
        "id": "us-facilities-lodging-pay-original",
        "title": "美國設施與旅宿管理職業原件",
        "links": [
          {
            "label": "BLS Occupational Outlook Handbook · Facilities Managers",
            "href": "https://www.bls.gov/ooh/management/administrative-services-managers.htm#tab-5",
            "note": "薪資段落分列行政和設施管理；製造業與醫療保健的數字在設施管理表。"
          },
          {
            "label": "BLS Occupational Outlook Handbook · Lodging Managers",
            "href": "https://www.bls.gov/ooh/management/lodging-managers.htm#tab-6",
            "note": "推估基期為 2025 年約 54,800 人，與受僱薪資調查範圍分開。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "photonics-engineers-vs-photonics-technicians",
    "locale": "zh",
    "title": "光子学工程师 vs 光子学技术员：同样一组镜片，一个定规格，一个交实测值",
    "shortTitle": "定规格 vs 交实测",
    "description": "同一批镜组，工程师要对「规格定得对不对、偏差能不能让步」负责，技术员要对「这一件实测是多少、记录是否完整」负责。本文比较设计输入、偏差处理、让步接收权限与测量留痕，并附一份二十件镜组的纸面判定。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "光子学工程师对「这套光学系统的规格与依据」负责：需求怎么转成可测的参数、公差怎么定、偏差要不要走让步接收。光子学技术员对「这一件实际测出来是什么」负责：装调是否按工艺单、测量条件是否一致、超差与数据缺失有没有如实标出。同一批镜组，工程师决定「±1.0% 够不够」，技术员回答「这二十件里有几件真的在范围内」。两个答案都要签字，但签的不是同一件事。",
      "roleA": {
        "badgeTitle": "光子学工程师",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "招聘里写作光学工程师、成像设计工程师、光学工艺工程师、量测研发。设计、工艺与测试支持三种岗位，交付物不一样。",
        "keywords": "光学模型、公差与规格、偏差文书、设计评审"
      },
      "roleB": {
        "badgeTitle": "光子学技术员",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "招聘里写作光学装调技术员、光学件质检、机器视觉调试、试制员。厂内台位与客户现场支持，节奏差别很大。",
        "keywords": "装调工艺单、实测记录、超差状态、样件标识"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：规格谁定、超差谁判、让步谁签",
      "interviewBoundaryQuestions": [
        "规格与公差由谁签发？改一版要走什么评审？",
        "实测超差时，谁判返工、谁判让步接收？我的权限到哪一步？",
        "测量条件与设备校准记录由谁维护？数据缺失怎么记？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RIC 与 RCI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。 首字母都落在现实型，说明两岗都以动手与实物为主；差别在第二位与第三位——工程师把研究型排在协调型前面，技术员把协调型排在研究型前面。"
    },
    "topology": {
      "title": "一批镜组，两条签字线：规格与实测",
      "summary": "工程线把需求变成可测参数，技术线把实物变成可核数据。两条线在「这批能不能放行」这个节点交接。",
      "ariaLabel": "光子工程设计与光学装调测试的分工与交接",
      "leftZoneTitle": "工程这一侧",
      "leftSteps": [
        {
          "title": "把需求转成参数",
          "detail": "明确用途、使用条件与验收项，把模糊要求写成可测指标"
        },
        {
          "title": "定公差与抽样",
          "detail": "按工艺能力定公差与抽样规则，写清测什么、测几件、怎么判"
        },
        {
          "title": "处理偏差与改版",
          "detail": "偏差走书面评审，让步接收须有依据与签批，改版留版本记录"
        }
      ],
      "centerZoneTitle": "同一批镜组：图纸、工艺单与实测数据",
      "upperBridge": {
        "title": "实测回传",
        "line1": "逐件数值与超差清单",
        "line2": "数据缺失与复测申请"
      },
      "lowerBridge": {
        "title": "规格下发",
        "line1": "公差、抽样与判定规则",
        "line2": "测量条件与设备要求"
      },
      "rightZoneTitle": "技术这一侧",
      "rightSteps": [
        {
          "title": "按工艺单装调",
          "detail": "按台位与工序卡作业，记样件编号、批号与操作者"
        },
        {
          "title": "测量与记录",
          "detail": "在约定条件下测，逐件记数值；设备状态与校准信息一并留档"
        },
        {
          "title": "标状态与送判",
          "detail": "合格、超差、待复测分开标，不把缺失当合格，交工程与质量判定"
        }
      ]
    },
    "matrix": {
      "title": "都在同一间光学车间，但签的不是同一件事",
      "summary": "七行对照：责任、记录、交付、后果、节奏、入行、越界。入行与越界两行折叠，点开才显示。",
      "roleAColumn": "光子学工程师",
      "roleBColumn": "光子学技术员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "规格定得对不对、公差是否可实现、偏差能不能让步。",
          "roleB": "这一件实测是多少、状态标得对不对、记录完不完整。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "光学模型、需求说明、公差表、评审与改版记录。",
          "roleB": "装调工艺单、逐件实测值、设备状态、超差与复测清单。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一套可制造、可检验的设计与判定规则。",
          "roleB": "一批带数据与状态的实物，能进入放行或返工。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "公差定错会让整批不可做，或让不良品流到客户手里。",
          "roleB": "数据记错或缺失当合格，会掩盖批量趋势，返工成本放大。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "跟随项目节点，等样机与测试窗口。",
          "roleB": "跟随生产节拍，可能倒班、固定台位。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看有没有独立定过公差并解释依据，会不会读干涉与公差链。",
          "roleB": "看会不会按工艺单装调、独立完成测量并判状态，手是否稳。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "为赶节点放宽公差却不改文件，让现场按口头标准做。",
          "roleB": "把复测没做的件先标合格，或自行调参数把数值做进范围。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十件镜组，十七件在范围内，两件超差，一件数据缺失",
      "summary": "纸面情境：一批二十件镜组装调后测焦距，规格为标称值 ±1.0%。实测十七件在范围内，两件超出，一件因设备报警未取得数据。",
      "triggerLabel": "合格率怎么算，谁说了算：",
      "triggerBody": "技术侧按逐件记录给出十七件合格、两件超差、一件待复测。工程侧被问到两个问题：这两件能不能让步接收，那一件缺失要不要重抽。交期只剩两天。",
      "triggerCaveat": "件数、公差与交期均为纸面设定，只用于练习合格率口径与判定权限，不对应任何真实批次或产品。",
      "rows": [
        {
          "stage": "先把口径定死",
          "roleLabel": "光子学工程师（模拟）",
          "tone": "roleA",
          "verifiedFacts": "规格为标称值 ±1.0%，抽样规则为逐件全检；判定以实测值为准，不以目视为准。",
          "openGaps": "文件未写测量温度与设备校准有效期，复测条件可能不一致。",
          "actionAndApproval": "补写测量条件与设备状态要求，改版后由工程签发，现场按新版执行。"
        },
        {
          "stage": "再标清状态",
          "roleLabel": "光子学技术员（模拟）",
          "tone": "roleB",
          "verifiedFacts": "十七件在范围内；两件超差，偏差分别为 +1.4% 与 −1.6%；一件因设备报警无数据，标为待复测。",
          "openGaps": "两件超差是否同一台位产生，记录里没有台位编号。",
          "actionAndApproval": "补记台位与操作者，把待复测件单独隔离，不并入合格数。"
        },
        {
          "stage": "谁来判放行",
          "roleLabel": "工程与质量会签（模拟）",
          "tone": "roleA",
          "verifiedFacts": "一次合格率 17/20 = 85%；可交 17 件，3 件待处理。",
          "openGaps": "让步接收的授权层级未写，交期压力下容易口头放行。",
          "actionAndApproval": "让步接收须工程与质量双签并附偏差文书；缺失件复测后再判，不与本批混算。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "规格与测量条件写清、逐件数据可追、缺失不计合格、让步有双签与文书。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂光学，而在承诺对象不同：一个承诺这套规格做得出来也检得出，一个承诺这批数值是真的。"
    },
    "payAndCerts": {
      "title": "薪酬：中国只给制造业背景，美国公布两个残余类",
      "summary": "中国数据只能看制造业背景。美国的两个中位数来自不同残余类，求职时应另查具体雇主的工程与技术岗位。",
      "salaryHeading": "三层口径要分开说",
      "salaryBody": "中国大陆这一侧，两个职业都查不到职业级工资，只有制造业门类均值：2025 年城镇非私营单位 113,594 元、私营 76,055 元。本页两岗共用这一组行业背景，两个职业各自的工资都未公布。\n\n美国这一侧有数字，但要看清楚它是什么：光子学工程师（17-2199.07）的工资与就业取自 17-2199「其他工程师」这一残余类，中位 122,930 美元；光子学技术员（17-3029.08）取自 17-3029「其他工程技术员」这一残余类，中位 78,350 美元。两个数都描述各自的残余类，不描述这两个细分职业本身。拿 122,930 减 78,350 得到的 44,580 美元，是两个残余类的差，不是「工程师比技术员多赚多少」。\n\n残余类的含义也要说清：17-2199 里还有大量别的工程门类，17-3029 里也不止光学装调。两个父类的构成不同，减去之后连「同类之间的层级差」都算不上，只能说「这两类岗位群的中位差这么多」。 就业侧同样如此：工程师侧的 166,700 人、3.7% 增长、年均 8,800 个空缺，都是 17-2199 残余类的数字；技术员侧的 62,400 人、2.8%、年均 5,400 个，都是 17-3029 的数字。要判断某个具体岗位，看招聘启事上的薪资区间与职级，不要拿残余类中位去折算。",
      "certs": [
        {
          "name": "两岗都没有法定执业资格",
          "officialScope": "光子学工程师与技术员在中国大陆不设注册类执业资格，从业门槛由用人单位按岗位设定，常见为学历、专业与实操考核。",
          "workplaceBoundary": "没有执业资格，不等于没有强制要求：涉及激光安全、化学品与特种设备的作业，按相应法规与单位制度执行，培训与授权记录要留。",
          "verificationTips": "问清激光安全培训、设备操作授权与防护用品配备由谁负责。"
        },
        {
          "name": "工程侧：签字权来自岗位授权",
          "officialScope": "图纸、公差与让步接收的签发权由企业质量体系与岗位职责规定，通常要求工程岗在职级范围内签发。",
          "workplaceBoundary": "职称与学历影响能否应聘与职级，不自动带来签字权；对外交付的技术文件另受保密与出口管制要求约束。",
          "verificationTips": "问清我能签发哪一级文件、超范围由谁复核。"
        },
        {
          "name": "技术侧：能力证明与上岗授权分开",
          "officialScope": "装调与测量能力通常以内部考核、工序授权或技能等级认定确认；这类认定属能力证明，不是执业许可。",
          "workplaceBoundary": "会做不等于被授权做：特定设备、特定客户产品常需单独授权，授权范围写在工序卡或岗位说明里。",
          "verificationTips": "问清台位授权怎么给、换产品线要不要重新考核。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "规格与判定",
          "question": "公差与抽样规则谁签发？判定以哪份文件为准？"
        },
        {
          "label": "授权边界",
          "question": "超差件我能判到哪一步？让步接收谁签？"
        },
        {
          "label": "测量条件",
          "question": "设备校准与测量环境由谁维护？数据缺失怎么处理？"
        },
        {
          "label": "节奏与台位",
          "question": "是否倒班？固定台位还是轮岗？返工工时怎么算？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的节奏",
      "summary": "技能与条件分开勾。愿意定规格的人要接受评审与追责；愿意交实测的人要接受重复与倒班。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "tolerance",
          "track": "roleA",
          "label": "把需求写成可测公差",
          "summary": "愿意说明每个公差的来源与工艺能力依据，不凭经验拍数。",
          "interviewQuestions": [
            "公差表由谁维护？改版要走什么评审？"
          ]
        },
        {
          "id": "deviation",
          "track": "roleA",
          "label": "把偏差写成文书",
          "summary": "愿意用数据和影响范围说明让步理由，而不是口头放行。",
          "interviewQuestions": [
            "偏差文书有模板吗？谁归档？"
          ]
        },
        {
          "id": "setup",
          "track": "roleB",
          "label": "把装调做到可重复",
          "summary": "愿意按工艺单与台位要求作业，让同一批件的差异可控。",
          "interviewQuestions": [
            "工艺单多久更新一次？"
          ]
        },
        {
          "id": "measure",
          "track": "roleB",
          "label": "把测量记录做完整",
          "summary": "愿意逐件记数值与设备状态，缺失就写缺失。",
          "interviewQuestions": [
            "记录是纸单还是系统录入？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "review",
          "track": "roleA",
          "label": "方案被反复评审",
          "summary": "能接受设计被质疑、依据被逐条追问。",
          "interviewQuestions": [
            "评审一般几轮？谁有否决权？"
          ]
        },
        {
          "id": "wait",
          "track": "roleA",
          "label": "等样机与测试窗口",
          "summary": "能接受进度卡在别人手上，仍要按期交结论。",
          "interviewQuestions": [
            "样机排期由谁协调？"
          ]
        },
        {
          "id": "shift-b",
          "track": "roleB",
          "label": "倒班与固定台位",
          "summary": "能接受按生产节拍上班，长时间守一个工位。",
          "interviewQuestions": [
            "夜班怎么轮？有没有补贴？"
          ]
        },
        {
          "id": "rework",
          "track": "roleB",
          "label": "返工与复测",
          "summary": "能接受同一批件反复测，数据要重记。",
          "interviewQuestions": [
            "返工工时怎么计？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「超差件要不要放行」的经历问：谁提出、依据什么、最后谁签字、事后有没有复盘？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用一批真实产品判断：这份工作只符合你对光学的兴趣，还是连倒班与重复测量也能接受。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每月夜班数与重复测量强度，面谈时对照对方的排产。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：二十件镜组，三件待处理",
      "summary": "只看纸面材料：先算合格率，再标状态，最后判谁签放行。 两轨均给首检良率和三件状态；台位、操作者补在技术轨回件。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 17-2199.07 光子学工程师任务",
          "href": "https://www.onetonline.org/link/details/17-2199.07"
        },
        {
          "label": "O*NET 17-3029.08 光子学技术员任务",
          "href": "https://www.onetonline.org/link/details/17-3029.08"
        },
        {
          "label": "国家统计局｜2025 年制造业平均工资",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "工程轨 · 规格与判定",
        "instruction": "写三行：① 判定以哪份文件为准；② 两件超差怎么处置；③ 让步接收要谁签、附什么。"
      },
      "taskB": {
        "title": "技术轨 · 实测与状态",
        "instruction": "写三行：① 一次合格率；② 缺失那一件怎么记；③ 三件待处理件怎么隔离与标识。"
      },
      "rubricTitle": "自查：两个数字加两条边界",
      "rubricHeading": "两条共用加各轨一条",
      "rubricPassRule": "两条共用项全部成立，且本轨那一条也成立，才算完成；缺失件一旦计入合格，本页退回。",
      "rubricItems": [
        "共用一｜算对：一次合格率 17/20 = 85%，待处理 3 件。",
        "共用二｜边界对：缺失不计合格，超差件单独隔离。",
        "工程轨｜让步接收须工程与质量双签并附偏差文书。",
        "技术轨｜三件分标「超差」与「待复测」，补记台位与操作者。"
      ],
      "sampleAnswerALabel": "工程轨样答：",
      "sampleAnswerA": "工程轨（纸面设定）：① 以签发版规格与逐件检验要求为准。② 两件超差先隔离，评估返工可行性。③ 让步须工程与质量双签并附偏差文书，缺失件复测后再判。 首检十七件通过，十七除以二十为百分之八十五。两件超差与一件资料缺失共三件分栏，后者不能计通过。",
      "sampleAnswerBLabel": "技术轨样答：",
      "sampleAnswerB": "技术轨（纸面设定）：① 17/20 = 85%。② 缺失那件标「待复测」，不计入合格。③ 三件单独隔离，标超差与待复测，补记台位与操作者。 分开标两件已判超差和一件待查；转交者须能用零件编号回到首检表，补测前别填合格。",
      "factSummary": "批次。 镜组 20 件，规格为标称焦距 ±1.0%，逐件全检。\n\n实测。 17 件在范围内；2 件超差（+1.4%、−1.6%）；1 件设备报警未取得数据。\n\n规则。\n\n缺失不计合格；超差件单独隔离；让步接收须工程与质量双签并附文书；复测件另批记录。 纸面判定只引用签发版客户规格和逐件检验要求。待查件要另存原始缺项及补测结果。让步申请附偏差说明及受影响件号；本题由工程、质量共同核准。任何件号在审核完成前保留原判定和原表版本。"
    },
    "tools": {
      "title": "先分清你要定规格，还是要交实测",
      "summary": "一个签字保的是这套规格做得出来，一个签字保的是这批数值是真的。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "公差判定与实测记录",
          "description": "把规格、抽样、超差与放行权并排看。",
          "purposeHint": "两份岗位都写「熟悉光学测量」，看不出谁签放行时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上岗前的核对页",
          "description": "把判定文件、授权边界与测量条件写成面谈问题。",
          "purposeHint": "准备进光学厂或研发部门，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "设计与动手偏好自评",
          "description": "看你更愿意推演参数，还是更愿意把实物调到范围内。",
          "purposeHint": "两个方向都做过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "倒班与重复测量适应测试",
          "description": "梳理你对台位、夜班与高重复度的接受度。",
          "purposeHint": "想进产线技术岗，但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "光子学工程师",
          "href": "/zh/career/jobs/photonics-engineers"
        },
        {
          "label": "光子学技术员",
          "href": "/zh/career/jobs/photonics-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-letters",
        "question": "两岗代码字母一样，只是顺序不同，差别在哪？",
        "answer": "在相对强度。工程师 RIC 把研究型排在协调型之前，技术员 RCI 反过来，说明工程师的分析与推演占比更靠前，技术员的协作与执行占比更靠前。顺序不能读成职级，也不能推出谁有放行权。选方向看任务：定规格，还是交实测。"
      },
      {
        "id": "who-releases",
        "question": "超差的件能不能先放行、以后再补文件？",
        "answer": "不能。让步接收是事前判定，要有偏差文书与授权签字。先放行后补文件会让整批失去可追溯性，一旦客户端出问题，无法判断影响范围。正确顺序是隔离、评估、签批、放行。"
      },
      {
        "id": "pay",
        "question": "两岗收入能比较吗？",
        "answer": "国内不能：两岗共用制造业门类均值作背景（非私营 113,594 元、私营 76,055 元），表里没有分列两岗。美国那组有数字，但都是残余类代理：工程师取 17-2199，技术员取 17-3029，中位 122,930 与 78,350 美元，差 44,580 是两个残余类的差，不是两岗职业差。\n\n同城同层级，用保证月数或带薪时数折算，产线轮班、洁净室津贴、项目奖金及培训另列。工程定级查规格、设计预算和验证责任，技师查仪具、记录和独立检查范围。只搬盘或录测试值，不等同能复核量测结果。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "两岗都没有法定执业资格。工程侧看有没有独立定过公差并能解释依据，会不会读公差链与干涉；技术侧看会不会按工艺单装调、独立测量并判状态。学历影响应聘层级，实际决定录用的是能不能独立交出一份站得住的文件或数据。"
      },
      {
        "id": "missing-data",
        "question": "测量数据缺失，能不能按经验估一个？",
        "answer": "不能。缺失就是缺失，只能标待复测。估算出来的数值会进入统计，把真实分布抹平，后面的趋势判断全错。正确做法是隔离该件、记录缺失原因、安排复测，并检查同类件是否有同样问题。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能接手什么？",
        "answer": "能做的是候选与整理：生成初始光学结构、把测量数据归类、比对批次趋势、起草偏差说明。不能做的是判定与签字：公差能不能这么定、这批能不能放、缺失件怎么算，都要由有授权的人确认。生成的参数必须回到实测与评审。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从技术转工程，要补公差设计、光学像质评价与评审表达；从工程转技术，要补装调手感、设备操作与记录规范。共通的是对数值敏感——一个把需求变成数，一个把数变成判断依据。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "制造业非私营 113,594 元、私营 76,055 元。页面采用的行业参照，原表未区分光子学两个职业。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "工作内容与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜17-2199.07 光子学工程师",
            "href": "https://www.onetonline.org/link/details/17-2199.07",
            "note": "光学模型、工艺交件与测试方案；设计、工艺、测试三类职责。"
          },
          {
            "label": "O*NET OnLine｜17-3029.08 光子学技术员",
            "href": "https://www.onetonline.org/link/details/17-3029.08",
            "note": "装调、质检与机器视觉支持；样件标识与实测记录。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码 RIC 与 RCI 的出处；同字母异序只表示强度顺序。"
          }
        ]
      },
      {
        "id": "standard",
        "title": "计量与安全依据",
        "links": [
          {
            "label": "国家市场监督管理总局｜计量与检验检测监管",
            "href": "https://www.samr.gov.cn/",
            "note": "计量器具校准与检验检测机构管理的发布入口；设备校准状态须可追溯。"
          },
          {
            "label": "全国标准信息公共服务平台",
            "href": "https://std.samr.gov.cn/",
            "note": "光学元件与测量方法相关标准的查询入口，引用前核现行版本。"
          }
        ]
      },
      {
        "id": "us-pay",
        "title": "美国工资与预测（残余类口径）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计；本页两个数值分别属 17-2199 与 17-3029 残余类。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年变化与年均空缺，同为残余类口径。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "photonics-engineers-vs-photonics-technicians",
    "locale": "en",
    "title": "Photonics Engineers vs. Photonics Technicians: One Sets the Tolerance, the Other Reports What Came Out",
    "shortTitle": "Set the limit vs measure the part",
    "description": "Same batch of lens assemblies, two different signatures: one on whether the specification is makeable, one on whether the numbers are true. This comparison covers design input, deviation documents, concession authority and measurement records, with a 20-piece paper decision.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A photonics engineer answers for the specification and its basis: how a requirement becomes a measurable parameter, how the tolerance was set, and whether a deviation may be accepted. A photonics technician answers for what the part actually measured: whether setup followed the process sheet, whether conditions were consistent, and whether out-of-tolerance parts and missing data are labelled honestly. In one batch, the engineer decides whether ±1.0% is the right limit; the technician reports how many of the twenty parts are actually inside it. Both sign, and neither signs for the other.",
      "roleA": {
        "badgeTitle": "Photonics Engineers",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Posted as optical engineer, imaging design engineer, optical process engineer, metrology engineer. Design, process and test-support roles hand over different documents.",
        "keywords": "Optical model, tolerance and specification, deviation record, design review"
      },
      "roleB": {
        "badgeTitle": "Photonics Technicians",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Posted as optical alignment technician, optical inspector, machine vision technician, prototype builder. Bench work and field support run on very different clocks.",
        "keywords": "Alignment process sheet, measured values, out-of-tolerance status, sample ID"
      },
      "interviewBoundaryTitle": "Three things to settle before the first batch: who writes the spec, who judges a deviation, who signs a concession",
      "interviewBoundaryQuestions": [
        "Who issues the specification and tolerance, and what review does a revision require?",
        "When a part measures out of tolerance, who decides rework and who may accept it? Where does my authority stop?",
        "Who maintains measurement conditions and calibration records, and how is missing data recorded?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RIC and RCI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One batch, two signature lines: the limit and the reading",
      "summary": "Engineering turns a requirement into a testable parameter; the bench turns hardware into traceable data. They meet at one question: can this batch be released?",
      "ariaLabel": "How photonics design and optical build-and-test split the work",
      "leftZoneTitle": "Engineering side",
      "leftSteps": [
        {
          "title": "Convert the requirement",
          "detail": "Name the use, the operating conditions and the acceptance items, and turn vague asks into measurable ones"
        },
        {
          "title": "Set tolerance and sampling",
          "detail": "Base limits on process capability, and state what is measured, how many parts, and how they are judged"
        },
        {
          "title": "Handle deviation and revision",
          "detail": "Review deviations in writing, require a basis and signature for concessions, and keep the revision history"
        }
      ],
      "centerZoneTitle": "One batch: drawing, process sheet, measured data",
      "upperBridge": {
        "title": "Readings returned",
        "line1": "Per-part values and deviation list",
        "line2": "Missing data and retest requests"
      },
      "lowerBridge": {
        "title": "Specification released",
        "line1": "Tolerance, sampling and pass rules",
        "line2": "Measurement conditions and equipment"
      },
      "rightZoneTitle": "Bench side",
      "rightSteps": [
        {
          "title": "Build to the sheet",
          "detail": "Follow the station and operation card, and record sample ID, lot and operator"
        },
        {
          "title": "Measure and record",
          "detail": "Measure under the agreed conditions and log every value with equipment status"
        },
        {
          "title": "Label status and route",
          "detail": "Separate pass, out-of-tolerance and awaiting retest; never count missing as passing"
        }
      ]
    },
    "matrix": {
      "title": "Same cleanroom, different signature",
      "summary": "Seven rows: accountability, record, handover, failure, rhythm, entry and overreach. The last two remain folded until expanded.",
      "roleAColumn": "Photonics engineering",
      "roleBColumn": "Photonics technician work",
      "expandButtonLabel": "Show 2 more: How entry is judged, Easiest overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountability",
          "dimension": "Answers for",
          "roleA": "Whether the specification is right, achievable and defensible when a part deviates.",
          "roleB": "What this part measured, how its status is labelled, whether the record is complete.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "Core record",
          "roleA": "Optical model, requirement document, tolerance table, review and revision history.",
          "roleB": "Alignment sheet, per-part values, equipment status, deviation and retest lists.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Hands over",
          "roleA": "A design and a set of pass rules that can be built and inspected.",
          "roleB": "Hardware with data and status attached, ready for release or rework.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "When it goes wrong",
          "roleA": "A bad tolerance makes the batch unbuildable, or lets defects reach the customer.",
          "roleB": "A misrecorded or missing value hides a trend and multiplies rework later.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and place",
          "roleA": "Runs on project gates and waits for prototypes and test windows.",
          "roleB": "Runs on the production takt, with shift work and a fixed station.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is judged",
          "roleA": "Whether you have set a tolerance and defended it, and can read tolerance chains and interference.",
          "roleB": "Whether you can align to a sheet, measure independently and judge status, with steady hands.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Easiest overreach",
          "roleA": "Loosening a tolerance to hit a date without revising the document, leaving the floor on a verbal standard.",
          "roleB": "Marking an untested part as passing, or tuning parameters until the number lands inside the limit.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Twenty assemblies: seventeen inside, two out, one with no reading",
      "summary": "Paper case: twenty lens assemblies measured after alignment against a focal length tolerance of ±1.0%. Seventeen pass, two are out, one has no data because the instrument alarmed.",
      "triggerLabel": "Who decides what the yield means: ",
      "triggerBody": "The bench reports seventeen passing, two out of tolerance and one awaiting retest. Engineering is asked two questions: can the two be accepted, and does the missing one require resampling. Two days remain before shipment.",
      "triggerCaveat": "Counts, tolerance and lead time are paper assumptions for practising yield definitions and release authority, not a real lot or product.",
      "rows": [
        {
          "stage": "Fix the definition",
          "roleLabel": "Photonics engineer (paper role)",
          "tone": "roleA",
          "verifiedFacts": "Tolerance is ±1.0% of nominal with 100% inspection; judgment is on measured value, not visual check.",
          "openGaps": "The document does not state measurement temperature or calibration validity, so a retest may not be comparable.",
          "actionAndApproval": "Add conditions and equipment status to the specification, issue a revision, and have the floor work to the new version."
        },
        {
          "stage": "Label the status",
          "roleLabel": "Photonics technician (paper role)",
          "tone": "roleB",
          "verifiedFacts": "Seventeen inside; two out at +1.4% and −1.6%; one has no reading because of an instrument alarm, marked awaiting retest.",
          "openGaps": "The two failures may share a station; the record carries no station ID.",
          "actionAndApproval": "Add station and operator, segregate the awaiting-retest part, and keep it out of the passing count."
        },
        {
          "stage": "Who releases",
          "roleLabel": "Engineering and quality sign-off (paper role)",
          "tone": "roleA",
          "verifiedFacts": "First-pass yield 17/20 = 85%; 17 shippable, 3 held.",
          "openGaps": "The concession approval level is unwritten, which invites a verbal release under schedule pressure.",
          "actionAndApproval": "Concessions require both engineering and quality signatures plus a deviation record; the missing part is retested and judged separately."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handling defensible",
      "recoveryAcceptanceCriteria": "Specification and conditions stated, every value traceable, missing data excluded from passing, concessions signed by two functions. All four, or the batch is not closed.",
      "defenseLayerNote": "The line is not who knows optics better. One role promises the limit can be built and inspected; the other promises the numbers are real."
    },
    "payAndCerts": {
      "title": "Pay: two residual classes, not two occupations",
      "summary": "Both published medians come from parent groups that contain many other jobs. Label them correctly before anyone subtracts.",
      "salaryHeading": "Read the class before the number",
      "salaryBody": "Both U.S. figures are published at a residual class, with no estimate for the detailed O*NET occupation. Photonics engineers sit inside 17-2199, Engineers, All Other: median $122,930, with $66,810 at the 10th percentile, $90,970 at the 25th, $158,090 at the 75th and $189,950 at the 90th. Photonics technicians sit inside 17-3029, Engineering Technologists and Technicians, Except Drafters, All Other: median $78,350, with $47,030 at the 10th percentile, $60,390 at the 25th, $99,310 at the 75th and $118,330 at the 90th.\n\nWhat that means for subtraction: the $44,580 gap is the difference between two residual classes, not between these two jobs. Each parent contains a mix the other does not — 17-2199 spans many engineering specialties, 17-3029 spans many technician specialties — so even the phrase \"the engineer class pays more than the technician class\" needs care. It is a comparison of two heterogeneous groups, and it should not be quoted as a career-level pay gap.\n\nEmployment carries the same caveat. The engineer-side count of 154,070, growth of 3.7% and about 8,800 openings a year belong to 17-2199. The technician side shows 59,930 jobs, 2.8% growth and about 5,400 openings a year for 17-3029. Those counts are OEWS stock measures; the projection baselines for the same classes are 166,700 and 62,400, so the two series cannot be netted against each other. What to use instead: the posting's salary band and level, plus the site's shift premium and cleanroom differential if any. A national residual-class median cannot price a specific optical assembly role.",
      "certs": [
        {
          "name": "No occupational license for either role",
          "officialScope": "Neither occupation carries a state or federal license. Employers set entry requirements, so ask the posting what it requires rather than assuming a degree or a certificate.",
          "workplaceBoundary": "No license does not mean no mandatory training: laser safety, chemical handling and pressure-system work carry their own requirements, and the employer must document training and authorisation.",
          "verificationTips": "Ask who owns laser safety training, who authorises equipment use, and where that record lives."
        },
        {
          "name": "Engineering: signature authority is delegated, not certified",
          "officialScope": "Authority to release drawings, tolerances and concessions comes from the quality system and the position description, usually within a defined level.",
          "workplaceBoundary": "A degree or PE license in another discipline does not automatically confer release authority here; export-control and confidentiality rules also constrain what may be shared.",
          "verificationTips": "Ask which documents I may sign, and who reviews above my level."
        },
        {
          "name": "Technician: capability and authorisation are separate",
          "officialScope": "Alignment and measurement competence is usually confirmed by internal assessment, station authorisation or a skills credential; these certify capability, not a license to practise.",
          "workplaceBoundary": "Being able to do the work is not being authorised to do it: specific tools and customer products often require separate sign-off recorded on the operation card.",
          "verificationTips": "Ask how station authorisation is granted and whether changing product lines requires reassessment."
        }
      ],
      "interviewChecklistTitle": "Four questions for the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Spec and judgment",
          "question": "Who issues tolerance and sampling rules, and which document governs a pass/fail call?"
        },
        {
          "label": "Authority",
          "question": "How far can I disposition a nonconforming part, and who signs a concession?"
        },
        {
          "label": "Measurement integrity",
          "question": "Who maintains calibration and environment control, and how is missing data handled?"
        },
        {
          "label": "Shift and station",
          "question": "Is there shift work, a fixed station or rotation, and how is rework time counted?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills to build and conditions to accept",
      "summary": "Tick them separately. Setting limits means reviews and accountability; taking readings means repetition and shifts.",
      "skillsHeading": "Skills to build on the bench",
      "skillsOptions": [
        {
          "id": "tolerance",
          "track": "roleA",
          "label": "Turn a requirement into a testable limit",
          "summary": "Explaining where each tolerance comes from and what process capability supports it.",
          "interviewQuestions": [
            "Who owns the tolerance table, and what review does a change need?"
          ]
        },
        {
          "id": "deviation",
          "track": "roleA",
          "label": "Write a deviation, not a nod",
          "summary": "Documenting impact and evidence so a concession can be defended later.",
          "interviewQuestions": [
            "Is there a deviation template, and who archives it?"
          ]
        },
        {
          "id": "setup",
          "track": "roleB",
          "label": "Make alignment repeatable",
          "summary": "Working to the sheet and station so variation between parts stays controlled.",
          "interviewQuestions": [
            "How often are process sheets revised?"
          ]
        },
        {
          "id": "measure",
          "track": "roleB",
          "label": "Keep the measurement record whole",
          "summary": "Logging values and equipment status, and writing \"missing\" when it is missing.",
          "interviewQuestions": [
            "Are records paper or system-entered?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I could sustain",
      "conditionsOptions": [
        {
          "id": "review",
          "track": "roleA",
          "label": "Designs challenged in review",
          "summary": "Every assumption gets questioned, and the basis has to hold up.",
          "interviewQuestions": [
            "How many review rounds, and who can veto?"
          ]
        },
        {
          "id": "wait",
          "track": "roleA",
          "label": "Waiting on prototypes",
          "summary": "Progress depends on other people's schedules, and conclusions are still due.",
          "interviewQuestions": [
            "Who coordinates prototype slots?"
          ]
        },
        {
          "id": "shift-b",
          "track": "roleB",
          "label": "Shifts at a fixed station",
          "summary": "Working to the production takt, often in one place for hours.",
          "interviewQuestions": [
            "How does the night shift rotate, and is there a premium?"
          ]
        },
        {
          "id": "rework",
          "track": "roleB",
          "label": "Rework and retest",
          "summary": "Measuring the same parts again, with the records redone each time.",
          "interviewQuestions": [
            "How is rework time counted?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a nonconforming part that had to be dispositioned: who raised it, on what evidence, who signed, and was it reviewed afterwards?"
      ],
      "crossTrackNote": "The columns are not exclusive. Put one real product beside them: is the interest in optics, or can you also take shifts and repeated measurement?",
      "offlinePrintHint": "Print this and note the night shifts per month and the measurement repetition you could take, then compare with the line's schedule."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper task: twenty assemblies, three held",
      "summary": "Paper only: compute the yield, label the status, then decide who releases. Both tracks include first-pass yield and the three held parts. The bench reply includes station and operator.",
      "publicLinksHeading": "Public originals to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 17-2199.07 photonics engineer tasks",
          "href": "https://www.onetonline.org/link/details/17-2199.07"
        },
        {
          "label": "O*NET 17-3029.08 photonics technician tasks",
          "href": "https://www.onetonline.org/link/details/17-3029.08"
        },
        {
          "label": "NIST | Metrology and calibration resources",
          "href": "https://www.nist.gov/calibrations"
        }
      ],
      "factSummaryHeading": "Case material (paper assumptions): ",
      "taskA": {
        "title": "Engineering track: spec and disposition",
        "instruction": "Three lines: (1) which document governs the call; (2) what happens to the two out-of-tolerance parts; (3) who signs a concession and what must be attached."
      },
      "taskB": {
        "title": "Bench track: readings and status",
        "instruction": "Three lines: (1) first-pass yield; (2) how the missing part is recorded; (3) how the three held parts are segregated and labelled."
      },
      "rubricTitle": "Self-check: two numbers and two boundaries",
      "rubricHeading": "Two shared items plus one track item",
      "rubricPassRule": "Both shared items and the chosen track item must hold; counting missing data as passing means redo.",
      "rubricItems": [
        "Shared 1: first-pass yield 17/20 = 85%, with three parts held.",
        "Shared 2: missing data is not a pass; out-of-tolerance parts are segregated.",
        "Engineering track: a concession needs engineering and quality signatures plus a deviation record.",
        "Bench track: the three parts are labelled out-of-tolerance and awaiting retest, with station and operator added."
      ],
      "sampleAnswerALabel": "Engineering track answer: ",
      "sampleAnswerA": "Engineering track (paper): (1) The issued specification and 100% inspection requirement govern the call. (2) Segregate both out-of-tolerance parts and assess rework. (3) A concession needs engineering and quality signatures with a deviation record; the missing part is retested separately. First-pass yield is 17/20, or 85%. Hold the two out-of-tolerance assemblies apart from the unmeasured one. The blank must not count as a pass.",
      "sampleAnswerBLabel": "Bench track answer: ",
      "sampleAnswerB": "Bench track (paper): (1) 17 of 20 pass, so 85%. (2) The missing part is marked awaiting retest and excluded from passing. (3) All three are segregated and labelled, with station and operator added. Keep the two failed parts distinct from the missing record. Index all three to the original sheet by unit ID so the reviewer can trace changes.",
      "factSummary": "Lot. 20 lens assemblies, focal length within ±1.0% of nominal, 100% inspection.\n\nReadings. 17 inside; 2 out at +1.4% and −1.6%; 1 with no data from an instrument alarm.\n\nRules.\n\nMissing data never counts as passing; out-of-tolerance parts are segregated; a concession needs engineering and quality signatures; retested parts get their own record. Use the issued customer specification and the 100% inspection requirement. Keep missing results pending. Log the affected IDs and deviation record with any concession request. Retain the original dispositions."
    },
    "tools": {
      "title": "Decide first: are you setting the limit or reporting the reading?",
      "summary": "One signature says the spec can be built; the other says the data is real. Four entry points, chosen by what you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Side by side",
          "tone": "neutral",
          "title": "Tolerance calls vs measurement records",
          "description": "Specification, sampling, deviation and release authority in one view.",
          "purposeHint": "Use when two postings both say \"optical measurement experience\" and you cannot tell who releases.",
          "ctaLabel": "Compare roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Next step",
          "meta": "Action record",
          "tone": "accent",
          "title": "Pre-start checklist",
          "description": "Turn governing documents, authority limits and calibration duties into questions.",
          "purposeHint": "For joining an optics line or design group without guessing at sign-off.",
          "ctaLabel": "Open the pre-batch sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Design and hands-on preference scan",
          "description": "Whether you would rather reason about parameters or dial a part into range.",
          "purposeHint": "When you have done both and want a clearer read.",
          "ctaLabel": "Take the test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Shift and repetition fit check",
          "description": "How you handle station work, night shifts and high measurement volume.",
          "purposeHint": "When production work appeals but the schedule is the open question.",
          "ctaLabel": "Check fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Both role profiles",
      "profileLinks": [
        {
          "label": "Photonics Engineers",
          "href": "/en/career/jobs/photonics-engineers"
        },
        {
          "label": "Photonics Technicians",
          "href": "/en/career/jobs/photonics-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-letters",
        "question": "The codes use the same letters in a different order. What does that mean?",
        "answer": "It shows relative strength. RIC puts investigative before coordinating; RCI reverses that, so analysis weighs more in the engineering role and coordination in the technician role. Order is not seniority, and it grants no release authority. Choose by task: setting the limit, or reporting the reading."
      },
      {
        "id": "who-releases",
        "question": "Can an out-of-tolerance part ship and the paperwork follow?",
        "answer": "No. A concession is a decision made before shipment, documented and signed. Shipping first destroys traceability: if the customer reports a problem you cannot bound the affected population. The order is segregate, assess, sign, release."
      },
      {
        "id": "pay",
        "question": "Can these two medians be subtracted?",
        "answer": "Only with a label attached. Both medians come from residual classes — 17-2199 and 17-3029 — not from the more detailed O*NET occupations. The $44,580 gap compares two heterogeneous groups, so quoting it as a career pay gap overstates what the data supports. Use the posting's band instead.\n\nAt comparable levels and locations, use guaranteed months or paid hours for base. Keep shift differentials, cleanroom premiums, overtime and training costs separate. Engineering grades can reflect design or validation ownership. Technician grades can reflect structured testing and release documentation. Moving lots or transcribing readings alone does not build those skills."
      },
      {
        "id": "entry",
        "question": "What background do employers screen for?",
        "answer": "Engineering roles typically ask for a technical degree and evidence that you have set a tolerance and defended it. Technician roles ask for a certificate or associate degree plus a bench assessment: can you align to a sheet and measure independently. Neither carries a license; employers set the bar."
      },
      {
        "id": "missing-data",
        "question": "If a reading is missing, can an experienced hand estimate it?",
        "answer": "No. Missing stays missing and the part is marked awaiting retest. An estimate enters the dataset and flattens the real distribution, which corrupts every trend built on it. Segregate the part, record why the reading failed, and check whether other parts share the cause."
      },
      {
        "id": "ai",
        "question": "What can AI do at an optical bench?",
        "answer": "Candidates and sorting: first-pass optical layouts, grouping measurement data, spotting batch trends, drafting deviation text. Not judgment or signature: whether the tolerance is right, whether the lot releases, how a missing value is treated. Any generated parameter has to go back through measurement and review."
      },
      {
        "id": "switch",
        "question": "How hard is the move between the two?",
        "answer": "Technician to engineer means tolerance design, image-quality assessment and review communication. The other direction means alignment feel, equipment handling and record discipline. Both depend on the same habit: treating a number as evidence rather than an opinion."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-tables",
        "title": "Wage tables behind the numbers",
        "links": [
          {
            "label": "OEWS | national wage tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Both figures here come from residual classes 17-2199 and 17-3029, not from the six-digit titles."
          },
          {
            "label": "O*NET OnLine | 17-2199.07",
            "href": "https://www.onetonline.org/link/details/17-2199.07",
            "note": "Photonics engineer tasks and the parent-class context for the wage figure."
          },
          {
            "label": "Projections | class-level, 2025–2035",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 change and average annual openings, reported at the same class level."
          }
        ]
      },
      {
        "id": "task-files",
        "title": "Task files for both roles",
        "links": [
          {
            "label": "O*NET OnLine | 17-3029.08",
            "href": "https://www.onetonline.org/link/details/17-3029.08",
            "note": "Alignment, inspection and machine vision support; sample identification and measured records."
          },
          {
            "label": "O*NET interest type file (31.0)",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIC and RCI codes; identical letters in a different order show weight, not rank."
          },
          {
            "label": "O*NET OnLine | 17-3029 summary",
            "href": "https://www.onetonline.org/link/summary/17-3029.08",
            "note": "Summary page listing tasks, tools and the parent class for the technician figure."
          }
        ]
      },
      {
        "id": "metrology",
        "title": "Metrology and safety references",
        "links": [
          {
            "label": "NIST | Calibration services and traceability",
            "href": "https://www.nist.gov/calibrations",
            "note": "Traceability chain behind calibration records; a certificate is only valid within its scope."
          },
          {
            "label": "OSHA | Laser hazards",
            "href": "https://www.osha.gov/laser-hazards",
            "note": "Laser classification, controls and training duties relevant to optical benches."
          },
          {
            "label": "ISO 9001 | Quality management principles",
            "href": "https://www.iso.org/standard/62085.html",
            "note": "Framework behind nonconformity, concession and corrective-action records."
          }
        ]
      }
    ]
  },
  {
    "pairId": "photonics-engineers-vs-photonics-technicians",
    "locale": "zh-TW",
    "title": "光電研發工程師 vs 光電測試技術人員：同一批鏡組，一個定規格，一個交實測值",
    "shortTitle": "定規格 vs 交實測",
    "description": "同一批鏡組，工程師要對「規格定得對不對、偏差能不能特採」負責，技術人員要對「這一件實測是多少、紀錄完不完整」負責。本文比較設計輸入、偏差處理、特採權限與量測留痕，並附一份二十件鏡組的紙上判定。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "光電研發工程師對「這套光學系統的規格與依據」負責：需求怎麼轉成可量測的參數、公差怎麼定、偏差要不要走特採。光電測試技術人員對「這一件實際量出來是什麼」負責：調校是否依製程單、量測條件是否一致、超差與資料缺漏有沒有如實標出。同一批鏡組，工程師決定「±1.0% 夠不夠」，技術人員回答「這二十件裡有幾件真的在範圍內」。兩個答案都要簽，但簽的不是同一件事。",
      "roleA": {
        "badgeTitle": "光電研發工程師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "職缺常寫作光學工程師、成像設計工程師、光學製程工程師、量測研發。設計、製程與測試支援三種職務，交付物不一樣。",
        "keywords": "光學模型、公差與規格、偏差文件、設計審查"
      },
      "roleB": {
        "badgeTitle": "光電測試技術人員",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "職缺常寫作光學調校技術員、光學件品檢、機器視覺調機、試作員。廠內工作站與客戶現場支援，節奏差別很大。",
        "keywords": "調校製程單、實測紀錄、超差狀態、樣件識別"
      },
      "interviewBoundaryTitle": "上工前問清三件事：規格誰定、超差誰判、特採誰簽",
      "interviewBoundaryQuestions": [
        "規格與公差由誰簽發？改一版要走什麼審查？",
        "實測超差時，誰判重工、誰判特採？我的權限到哪一步？",
        "量測條件與設備校正紀錄由誰維護？資料缺漏怎麼記？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RIC 與 RCI。分數描述活動偏好，職缺要求、執業及簽核權另查。 首字母都落在實作型，說明兩職都以動手與實物為主；差別在第二與第三位——工程師把研究型排在協調型前面，技術人員反過來。"
    },
    "topology": {
      "title": "一批鏡組，兩條簽核線：規格與實測",
      "summary": "工程線把需求變成可量測參數，技術線把實物變成可核資料。兩條線在「這批能不能放行」這個節點交接。",
      "ariaLabel": "光電設計與光學調校量測的分工與交接",
      "leftZoneTitle": "工程這一側",
      "leftSteps": [
        {
          "title": "把需求轉成參數",
          "detail": "明確用途、使用條件與驗收項目，把模糊要求寫成可量測指標"
        },
        {
          "title": "定公差與抽樣",
          "detail": "依製程能力定公差與抽樣規則，寫清量什麼、量幾件、怎麼判"
        },
        {
          "title": "處理偏差與改版",
          "detail": "偏差走書面審查，特採須有依據與簽核，改版留版本紀錄"
        }
      ],
      "centerZoneTitle": "同一批鏡組：圖面、製程單與實測資料",
      "upperBridge": {
        "title": "實測回傳",
        "line1": "逐件數值與超差清單",
        "line2": "資料缺漏與複測申請"
      },
      "lowerBridge": {
        "title": "規格下發",
        "line1": "公差、抽樣與判定規則",
        "line2": "量測條件與設備要求"
      },
      "rightZoneTitle": "技術這一側",
      "rightSteps": [
        {
          "title": "依製程單調校",
          "detail": "依工作站與工序卡作業，記樣件編號、批號與操作者"
        },
        {
          "title": "量測與紀錄",
          "detail": "在約定條件下量測，逐件記數值；設備狀態與校正資訊一併留檔"
        },
        {
          "title": "標狀態與送判",
          "detail": "合格、超差、待複測分開標，不把缺漏當合格，交工程與品保判定"
        }
      ]
    },
    "matrix": {
      "title": "都在同一間光學廠房，但簽的不是同一件事",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行與越界點七項對照，前五項預設展開。",
      "roleAColumn": "光電研發工程師",
      "roleBColumn": "光電測試技術人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "規格定得對不對、公差是否可做、偏差能不能特採。",
          "roleB": "這一件實測是多少、狀態標得對不對、紀錄完不完整。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "光學模型、需求說明、公差表、審查與改版紀錄。",
          "roleB": "調校製程單、逐件實測值、設備狀態、超差與複測清單。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一套可製造、可檢驗的設計與判定規則。",
          "roleB": "一批帶資料與狀態的實物，能進入放行或重工。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "公差定錯會讓整批做不出來，或讓不良品流到客戶手上。",
          "roleB": "資料記錯或缺漏當合格，會掩蓋批次趨勢，重工成本放大。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "跟著專案節點，等樣機與測試窗口。",
          "roleB": "跟著生產節拍，可能輪班、固定工作站。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼看",
          "roleA": "看有沒有獨立定過公差並說明依據，會不會讀干涉與公差鏈。",
          "roleB": "看會不會依製程單調校、獨立完成量測並判狀態，手是否穩定。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "為趕節點放寬公差卻不改文件，讓現場照口頭標準做。",
          "roleB": "把還沒複測的件先標合格，或自行調參數把數值做進範圍。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "二十件鏡組，十七件在範圍內，兩件超差，一件資料缺漏",
      "summary": "紙上情境：一批二十件鏡組調校後量測焦距，規格為標稱值 ±1.0%。實測十七件在範圍內，兩件超出，一件因設備警報未取得資料。",
      "triggerLabel": "良率怎麼算，誰說了算：",
      "triggerBody": "技術端依逐件紀錄給出十七件合格、兩件超差、一件待複測。工程端被問到兩個問題：這兩件能不能特採，那一件缺漏要不要重抽。交期只剩兩天。",
      "triggerCaveat": "件數、公差與交期都是紙上設定，只用來練習良率口徑與判定權限，不對應任何真實批次或產品。",
      "rows": [
        {
          "stage": "先把口徑定死",
          "roleLabel": "光電研發工程師（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "規格為標稱值 ±1.0%，抽樣規則為逐件全檢；判定以實測值為準，不以目視為準。",
          "openGaps": "文件未寫量測溫度與設備校正有效期，複測條件可能不一致。",
          "actionAndApproval": "補寫量測條件與設備狀態要求，改版後由工程簽發，現場依新版執行。"
        },
        {
          "stage": "再標清狀態",
          "roleLabel": "光電測試技術人員（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "十七件在範圍內；兩件超差，偏差分別為 +1.4% 與 −1.6%；一件因設備警報無資料，標為待複測。",
          "openGaps": "兩件超差是否同一工作站產生，紀錄裡沒有站別編號。",
          "actionAndApproval": "補記站別與操作者，把待複測件單獨隔離，不併入合格數。"
        },
        {
          "stage": "誰來判放行",
          "roleLabel": "工程與品保會簽（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "一次良率 17/20 = 85%；可交 17 件，3 件待處理。",
          "openGaps": "特採的授權層級未寫，交期壓力下容易口頭放行。",
          "actionAndApproval": "特採須工程與品保雙簽並附偏差文件；缺漏件複測後再判，不與本批混算。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "規格與量測條件寫清、逐件資料可追、缺漏不計合格、特採有雙簽與文件。四項齊了才算完成。",
      "defenseLayerNote": "兩職的分界不在誰更懂光學，而在承諾對象不同：一個承諾這套規格做得出來也檢得出，一個承諾這批數值是真的。"
    },
    "payAndCerts": {
      "title": "薪資：先確認數字站在哪一層，兩個都是父類代理",
      "summary": "職類別薪資調查要對得上職類才能比；美國那兩個中位數都取自不同的殘餘類，不能當成兩職的職業差。",
      "salaryHeading": "三層口徑分開說",
      "salaryBody": "臺灣這一側，勞動部職類別薪資調查的表 3 依職類分列，數字屬職類合併平均，不是職稱單列。本頁未取得對應「光電研發工程師」與「光電測試技術人員」這兩個職稱的職類數值；要用這張表，得先確認該職缺歸入哪一職類，再取那一列的經常性薪資與全年薪資所得，不能用相鄰職類直接替代。\n\n第二個問題是同期。表 3 的經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年全年，兩個統計量不同期，不能互相折算。第三個問題是能不能相減：沒有兩筆對應職類的數值，就沒有可減的數字。\n\n美國這一側有數字，但要看清楚它是什麼：光電研發工程師（17-2199.07）的薪資與就業取自 17-2199「其他工程師」這一殘餘類，中位 122,930 美元；光電測試技術人員（17-3029.08）取自 17-3029「其他工程技術人員」這一殘餘類，中位 78,350 美元。兩個數都描述各自的殘餘類，不描述這兩個細分職業本身。122,930 減 78,350 得到的 44,580 美元，是兩個殘餘類的差，不是「工程師比技術人員多賺多少」。 殘餘類的意思也要說清：17-2199 裡還有大量其他工程門類，17-3029 裡也不只光學調校。兩個父類的組成不同，相減之後連「同類之間的層級差」都算不上。 就業數字同理：工程師側的 166,700 人、3.7% 成長、年均 8,800 個空缺，都是 17-2199 的數字；技術人員側的 62,400 人、2.8%、年均 5,400 個，都是 17-3029 的數字。同一職業在 OEWS 的就業計數（工程師側 154,070、技術人員側 59,930）與 BLS 預測基期不同，統計方式不同，不要互減。要判斷某個具體職缺，看招募條件上的薪資區間與職等，不要拿殘餘類中位去折算。",
      "certs": [
        {
          "name": "兩職都沒有法定執業證照",
          "officialScope": "光電研發工程師與測試技術人員在臺灣不設必須先取得證照才能任職的規定；門檻由用人單位依職務設定，常見為學歷、科系與實作考核。",
          "workplaceBoundary": "沒有執業門檻，不等於沒有強制要求：涉及雷射安全、化學品與高壓設備的作業，依相關法規與廠內規定執行，訓練與授權紀錄要留。",
          "verificationTips": "問清雷射安全訓練、設備操作授權與防護具由誰負責。"
        },
        {
          "name": "工程端：簽核權來自職務授權",
          "officialScope": "圖面、公差與特採的簽發權由公司品質系統與職務說明規定，通常要求工程職在職級範圍內簽核。",
          "workplaceBoundary": "學歷與證照影響能否應徵與職等，不自動帶來簽核權；對外交付的技術文件另受保密與輸出管制要求拘束。",
          "verificationTips": "問清我能簽哪一級文件、超出範圍由誰複核。"
        },
        {
          "name": "技術端：能力證明與上崗授權分開",
          "officialScope": "調校與量測能力通常以廠內考核、工序授權或技能檢定確認；這類認定屬能力證明，不是執業許可。",
          "workplaceBoundary": "會做不等於被授權做：特定設備與特定客戶產品常需單獨授權，範圍寫在工序卡或職務說明裡。",
          "verificationTips": "問清工作站授權怎麼給、換產品線要不要重新考核。"
        }
      ],
      "interviewChecklistTitle": "面談時問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "規格與判定",
          "question": "公差與抽樣規則誰簽發？判定依哪份文件？"
        },
        {
          "label": "授權界線",
          "question": "超差件我能判到哪一步？特採誰簽？"
        },
        {
          "label": "量測條件",
          "question": "設備校正與量測環境由誰維護？資料缺漏怎麼處理？"
        },
        {
          "label": "節奏與站別",
          "question": "是否輪班？固定工作站還是輪調？重工工時怎麼算？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的本事，和能接受的節奏",
      "summary": "技能與條件分開勾。願意定規格的人要接受審查與追責；願意交實測的人要接受重複與輪班。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "tolerance",
          "track": "roleA",
          "label": "把需求寫成可量測公差",
          "summary": "願意說明每個公差的來源與製程能力依據，不憑經驗拍數。",
          "interviewQuestions": [
            "公差表由誰維護？改版要走什麼審查？"
          ]
        },
        {
          "id": "deviation",
          "track": "roleA",
          "label": "把偏差寫成文件",
          "summary": "願意用資料與影響範圍說明特採理由，而不是口頭放行。",
          "interviewQuestions": [
            "偏差文件有範本嗎？誰歸檔？"
          ]
        },
        {
          "id": "setup",
          "track": "roleB",
          "label": "把調校做到可重複",
          "summary": "願意依製程單與站別要求作業，讓同批件的差異可控。",
          "interviewQuestions": [
            "製程單多久更新一次？"
          ]
        },
        {
          "id": "measure",
          "track": "roleB",
          "label": "把量測紀錄做完整",
          "summary": "願意逐件記數值與設備狀態，缺漏就寫缺漏。",
          "interviewQuestions": [
            "紀錄是紙單還是系統輸入？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "review",
          "track": "roleA",
          "label": "方案被反覆審查",
          "summary": "能接受設計被質疑、依據被逐條追問。",
          "interviewQuestions": [
            "審查一般幾輪？誰有否決權？"
          ]
        },
        {
          "id": "wait",
          "track": "roleA",
          "label": "等樣機與測試窗口",
          "summary": "能接受進度卡在別人手上，仍要按期交結論。",
          "interviewQuestions": [
            "樣機排程由誰協調？"
          ]
        },
        {
          "id": "shift-b",
          "track": "roleB",
          "label": "輪班與固定工作站",
          "summary": "能接受依生產節拍上班，長時間守一個工位。",
          "interviewQuestions": [
            "夜班怎麼輪？有沒有津貼？"
          ]
        },
        {
          "id": "rework",
          "track": "roleB",
          "label": "重工與複測",
          "summary": "能接受同一批件反覆量，資料要重記。",
          "interviewQuestions": [
            "重工工時怎麼計？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「超差件要不要放行」的經歷問：誰提出、依什麼依據、最後誰簽、事後有沒有檢討？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用一批真實產品判斷：這份工作只符合你對光學的興趣，還是連輪班與重複量測也能接受。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每月夜班數與重複量測強度，面談時對照對方的排程。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：二十件鏡組，三件待處理",
      "summary": "只看紙上材料：先算良率，再標狀態，最後判誰簽放行。 兩軌均交首檢良率和三件狀態，技術端回件要補站別及操作者。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 17-2199.07 光電研發任務",
          "href": "https://www.onetonline.org/link/details/17-2199.07"
        },
        {
          "label": "O*NET 17-3029.08 光電測試任務",
          "href": "https://www.onetonline.org/link/details/17-3029.08"
        },
        {
          "label": "勞動部｜表3 全時受僱員工薪資",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "工程軌 · 規格與判定",
        "instruction": "寫三行：① 判定依哪份文件；② 兩件超差怎麼處置；③ 特採要誰簽、附什麼。"
      },
      "taskB": {
        "title": "技術軌 · 實測與狀態",
        "instruction": "寫三行：① 一次良率；② 缺漏那一件怎麼記；③ 三件待處理件怎麼隔離與標識。"
      },
      "rubricTitle": "自查：兩個數字加兩條界線",
      "rubricHeading": "兩條共用加各軌一條",
      "rubricPassRule": "兩條共用項都要成立，本軌那一條也要成立；缺漏件一旦算成合格，本頁退回。",
      "rubricItems": [
        "共用一｜算對：一次良率 17/20 = 85%，待處理 3 件。",
        "共用二｜界線對：缺漏不計合格，超差件單獨隔離。",
        "工程軌｜特採須工程與品保雙簽並附偏差文件。",
        "技術軌｜三件分標「超差」與「待複測」，補記站別與操作者。"
      ],
      "sampleAnswerALabel": "工程軌樣答：",
      "sampleAnswerA": "工程軌（紙上設定）：① 以簽發版規格與逐件檢驗要求為準。② 兩件超差先隔離，評估重工可行性。③ 特採須工程與品保雙簽並附偏差文件，缺漏件複測後再判。 首檢十七件通過，十七除二十為百分之八十五。兩件超差與一件資料缺失共三件，分欄維持暫留；沒有數值不能算合格。",
      "sampleAnswerBLabel": "技術軌樣答：",
      "sampleAnswerB": "技術軌（紙上設定）：① 17/20 = 85%。② 缺漏那件標「待複測」，不計入合格。③ 三件單獨隔離，標超差與待複測，補記站別與操作者。 兩件超差與一件待查要分開標記，三件都按件號回溯首檢表。未補齊前，不把空欄當作已通過。",
      "factSummary": "批次。 鏡組 20 件，規格為標稱焦距 ±1.0%，逐件全檢。\n\n實測。 17 件在範圍內；2 件超差（+1.4%、−1.6%）；1 件設備警報未取得資料。\n\n規則。\n\n缺漏不計合格；超差件單獨隔離；特採須工程與品保雙簽並附文件；複測件另批紀錄。 紙面判定只引簽發版客戶規格及全檢要求。待查件保留原本缺項與補測結果，讓步申請附偏差紀錄及受影響件號。本題由工程及品質共同核可。審查完成前保留原判定和原表版次。"
    },
    "tools": {
      "title": "先分清你要定規格，還是要交實測",
      "summary": "一個簽字保的是這套規格做得出來，一個簽字保的是這批數值是真的。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "公差判定與實測紀錄",
          "description": "把規格、抽樣、超差與放行權並排看。",
          "purposeHint": "兩份職缺都寫「熟悉光學量測」，看不出誰簽放行時用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "上工前的核對頁",
          "description": "把判定文件、授權界線與量測條件寫成面談問題。",
          "purposeHint": "準備進光學廠或研發部門，怕問不清權限時使用。",
          "ctaLabel": "開啟核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "設計與動手偏好自評",
          "description": "看你更願意推演參數，還是更願意把實物調進範圍。",
          "purposeHint": "兩個方向都做過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "輪班與重複量測適應測驗",
          "description": "梳理你對工作站、夜班與高重複度的接受度。",
          "purposeHint": "想進產線技術職，但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "光電研發工程師",
          "href": "/zh-TW/career/jobs/photonics-engineers"
        },
        {
          "label": "光電測試技術人員",
          "href": "/zh-TW/career/jobs/photonics-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-letters",
        "question": "兩職代碼字母一樣、只是順序不同，差別在哪？",
        "answer": "在相對強度。工程師 RIC 把研究型排在協調型之前，技術人員 RCI 反過來，說明工程職的分析與推演比重更靠前，技術職的協作與執行比重更靠前。順序不能讀成職級，也不能推出誰有放行權。選方向看任務：定規格，還是交實測。"
      },
      {
        "id": "who-releases",
        "question": "超差的件能不能先放行、事後補文件？",
        "answer": "不行。特採是事前判定，要有偏差文件與授權簽核。先放行後補文件會讓整批失去可追溯性，客戶端出問題時無法界定影響範圍。正確順序是隔離、評估、簽核、放行。"
      },
      {
        "id": "pay",
        "question": "兩職薪資能比較嗎？",
        "answer": "在臺灣要先找對職類。職類別薪資調查依職類分列，本頁未取得對應這兩個職稱的職類數值，沒有兩筆可減的數字。美國那組有數字，但都是殘餘類代理：工程師取 17-2199、技術人員取 17-3029，中位 122,930 與 78,350 美元，差 44,580 是兩個殘餘類的差。\n\n同縣市同等級先核保證月數或帶薪時數，無塵室加給、輪班和訓練成本另列。工程查規格、設計及驗證權責，技術員查量測、紀錄和複核範圍。只搬批次或登打讀值的職缺，難累積量測判讀經驗。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "兩職都沒有法定執業證照。工程端看有沒有獨立定過公差並能說明依據，會不會讀公差鏈與干涉；技術端看會不會依製程單調校、獨立量測並判狀態。學歷影響應徵層級，實際決定錄取的是能不能獨立交出一份站得住的文件或資料。"
      },
      {
        "id": "missing-data",
        "question": "量測資料缺漏，能不能憑經驗估一個？",
        "answer": "不行。缺漏就是缺漏，只能標待複測。估出來的數值會進入統計，把真實分布抹平，後面的趨勢判斷全錯。正確做法是隔離該件、記錄缺漏原因、安排複測，並檢查同類件是否有同樣問題。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手什麼？",
        "answer": "能做的是候選與整理：產生初始光學結構、把量測資料歸類、比對批次趨勢、起草偏差說明。不能做的是判定與簽核：公差能不能這樣定、這批能不能放、缺漏件怎麼算，都要由有授權的人確認。生成的參數必須回到實測與審查。"
      },
      {
        "id": "switch",
        "question": "兩職之間轉，要補什麼？",
        "answer": "從技術轉工程，要補公差設計、光學像質評價與審查表達；從工程轉技術，要補調校手感、設備操作與紀錄規範。共通的是對數值敏感——一個把需求變成數，一個把數變成判斷依據。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "職類薪資原始表",
        "links": [
          {
            "label": "勞動部｜表3 全時受僱員工人數、薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "置於各行業合計、依職類分列；經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年。"
          },
          {
            "label": "勞動部｜114 年職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "調查範圍、全時受僱人員、經常性薪資與全年薪資所得定義。"
          }
        ]
      },
      {
        "id": "task-files",
        "title": "工作內容與興趣原始檔",
        "links": [
          {
            "label": "O*NET OnLine｜17-2199.07",
            "href": "https://www.onetonline.org/link/details/17-2199.07",
            "note": "光學模型、製程交付與測試方案；設計、製程、測試三類職責。"
          },
          {
            "label": "O*NET OnLine｜17-3029.08",
            "href": "https://www.onetonline.org/link/details/17-3029.08",
            "note": "調校、品檢與機器視覺支援；樣件識別與實測紀錄。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職代碼 RIC 與 RCI 的出處；同字母異序只表示強度順序。"
          }
        ]
      },
      {
        "id": "metrology",
        "title": "計量與安全依據",
        "links": [
          {
            "label": "經濟部標準檢驗局｜度量衡與校正",
            "href": "https://www.bsmi.gov.tw/",
            "note": "度量衡器管理與校正追溯的查詢入口；設備校正狀態須可追溯。"
          },
          {
            "label": "全國法規資料庫｜職業安全衛生法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060001",
            "note": "雇主對危險性設備、化學品與教育訓練的責任；雷射與高壓作業依相關規定。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "retail-salespersons-vs-sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products",
    "locale": "zh",
    "title": "零售销售员 vs 批发与制造业销售代表：同一台咖啡机，一个当场成交，一个签一段供货关系",
    "shortTitle": "单笔成交 vs 供货合同",
    "description": "顾客走进门店要十台，店里只有三台；换成企业采购，就要谈折扣、账期与交期。两条线的授权、凭证与售后责任完全不同。本文比较现场授权、报价与账期、库存承诺与交接条件，并附一份十台订单的纸面测算。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "零售销售员对「这一笔当场能不能成交」负责：货在不在架上、价格与折扣在不在授权内、售后由谁接。批发与制造业销售代表对「这段供货关系怎么走」负责：报什么价、给多长账期、承诺哪天到货、出了问题谁去协调。同一位顾客要十台咖啡机，门店只确认有三台在架，付款未记；渠道可试算十台方案，折扣、账期和交期还待确认。两条线卖的是同一件商品，签的却是两种承诺。",
      "roleA": {
        "badgeTitle": "零售销售员",
        "riasecLabel": "霍兰德 前三维 ECR · 档案码 EC",
        "aliases": "招聘里写作导购、门店销售、专柜顾问、店员。品牌直营、加盟店与商超自营，提成与授权差别很大。",
        "keywords": "现场比价、库存与调货、折扣授权、当场售后"
      },
      "roleB": {
        "badgeTitle": "批发与制造业销售代表（非技术与科学产品）",
        "riasecLabel": "霍兰德 前三维 ECS · 档案码 EC",
        "aliases": "招聘里写作区域销售、渠道业务、大客户经理、经销商业务。厂家直销与经销商体系，报价权与账期权不同。",
        "keywords": "报价与账期、订单与交期、渠道政策、售后协调"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：折扣谁能批、账期谁能给、缺货怎么承诺",
      "interviewBoundaryQuestions": [
        "折扣与赠品的授权上限是多少？超限找谁批、要多久？",
        "账期与信用额度由谁定？逾期由谁跟？",
        "库存不足时，我能承诺几天到货，还是只能说「待确认」？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 EC 与 EC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一件商品，两种成交结构",
      "summary": "门店线把交易压缩到当场：货、价、钱、售后一次完成。渠道线把交易摊到一段关系里：报价、账期、交期、返利逐项谈。两条线在「这批货从哪出」这个节点交接。",
      "ariaLabel": "门店零售与渠道销售的分工与交接",
      "leftZoneTitle": "门店这一侧",
      "leftSteps": [
        {
          "title": "接需求与查货",
          "detail": "问清用途与数量，先查在架、在途与可调货，再谈价格"
        },
        {
          "title": "在授权内成交",
          "detail": "折扣与赠品不超授权，开单、收款、交付一次完成"
        },
        {
          "title": "接售后与留客",
          "detail": "按门店规则处理退换与安装，把超权限的问题转出去"
        }
      ],
      "centerZoneTitle": "同一台机器：库存、价格与交付条件",
      "upperBridge": {
        "title": "现货查询",
        "line1": "在架几台、在途几台",
        "line2": "可否调货、几天到"
      },
      "lowerBridge": {
        "title": "交易结构",
        "line1": "当场结清或账期结算",
        "line2": "折扣、赠品与返利口径"
      },
      "rightZoneTitle": "渠道这一侧",
      "rightSteps": [
        {
          "title": "摸清采购条件",
          "detail": "确认数量、预算、验收标准与付款方式，判断是不是真需求"
        },
        {
          "title": "报价与谈条件",
          "detail": "按渠道政策报价，把折扣、账期、运费与退换写进条款"
        },
        {
          "title": "跟单与交付",
          "detail": "锁库存与排产，跟物流与验收，异常时协调补货或换货"
        }
      ]
    },
    "matrix": {
      "title": "都在卖东西，但一个卖一次，一个卖一段",
      "summary": "七项对照：对什么负责、记录什么、交出什么、出错代价、工作节奏、入行怎么核、哪里最易越界。最后两项默认隐藏。",
      "roleAColumn": "零售销售员",
      "roleBColumn": "批发与制造业销售代表",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "这一笔当场成交，钱货两清，售后有人接。",
          "roleB": "这段供货关系能不能持续，条款兑不兑现。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "小票、会员记录、调货单、退换登记。",
          "roleB": "报价单、合同与账期、订单与交期、返利与对账。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "顾客手上的货与一张结清的单据。",
          "roleB": "一份可执行的供货安排与持续的对账关系。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "价格或库存说错，当场赔笑脸或赔差价。",
          "roleB": "账期与交期承诺错，会变成应收风险和违约赔付。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "核门店营业时间、带薪班次与周末或节假日覆盖安排。",
          "roleB": "核客户采购周期、月末交付以及客户访问和差旅是否计入工作量。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看能不能当场把商品讲清、把库存查准，抗得住站一天。",
          "roleB": "看有没有独立跟过客户与订单，会不会算账期与毛利。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "为成交口头承诺「肯定能退」，把门店规则抛在一边。",
          "roleB": "为签单放松账期或私自加返利，把风险留给公司。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "十台咖啡机，店里只有三台，两条线给出两个方案",
      "summary": "纸面情境：顾客要十台同款咖啡机，门店在架三台，标价每台 1,200 元。门店折扣授权上限 5%，渠道折扣 8% 需经理批，账期 30 天。",
      "triggerLabel": "同一张需求，两种成交结构：",
      "triggerBody": "门店侧只能当场交付三台，合计 3,600 元；剩余七台要调货，到货时间未确认。渠道侧可试算十台，8% 折扣方案为 11,040 元，账期 30 天、十台起订。折扣须经理批，授信待核，交期须另查库存。顾客问：能不能先拿三台，剩下七台按批发价走。",
      "triggerCaveat": "价格、台数、折扣与账期均为纸面设定，只用于练习授权与承诺边界，不对应任何真实交易或合同。",
      "rows": [
        {
          "stage": "先查货与授权",
          "roleLabel": "零售销售员（模拟）",
          "tone": "roleA",
          "verifiedFacts": "在架 3 台，标价 1,200 元；门店折扣上限 5%，按标价合计 3,600 元，付款状态未记录。",
          "openGaps": "在途数量与到货日期系统里没有，无法承诺补货时间。",
          "actionAndApproval": "如实告知只有三台，补货时间写「待确认」，不口头承诺具体日期。"
        },
        {
          "stage": "再算渠道报价",
          "roleLabel": "批发销售代表（模拟）",
          "tone": "roleB",
          "verifiedFacts": "十台按 8% 折扣为 1,200 × 10 × 0.92 = 11,040 元；账期 30 天，十台起订。",
          "openGaps": "8% 已到授权边缘，须经理批；顾客的信用额度未核。",
          "actionAndApproval": "折扣报经理审批，账期与信用额度同步核，未批前不出合同。"
        },
        {
          "stage": "两单怎么衔接",
          "roleLabel": "门店与渠道协同（模拟）",
          "tone": "roleB",
          "verifiedFacts": "门店现有三台；剩余七台若单独走渠道，仍少于十台起订量。零售付款状态待查。",
          "openGaps": "同一客户两套价格并存，是否触发渠道冲突，政策未写。",
          "actionAndApproval": "由渠道与门店负责人确认分单规则，书面说明两单价格与售后责任归属。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "库存如实、折扣在授权内、账期与信用有核、两单价格与售后归属写清。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更会说话，而在承诺的期限不同：一个承诺这一笔钱货两清，一个承诺这三十天里货和账都对得上。"
    },
    "payAndCerts": {
      "title": "薪酬：国内只有行业均值，国际数据须核用工范围",
      "summary": "中国工资表没有单列两个职业。美国全国工资表有两个职业中位数，需区分年化统计与实际带薪工时。",
      "salaryHeading": "先认口径，再看差额",
      "salaryBody": "中国大陆这一侧，两个职业都查不到职业级工资，只有批发和零售业门类均值：2025 年城镇非私营单位 135,749 元、私营 69,622 元。两岗共用这一行业参照，公开表没有分别公布职业薪资。\n\n核实际岗位时，把底薪、保证有薪时数、销售提成和工作费用分开。门店可查班次、退货扣回和用工主体，渠道岗可查订单回款、考核周期和差旅报销。行业平均不能估个人年收入，再用书面规则把两份报价换算到相同期。\n\n境外参照（美国市场，不能换算成人民币）：2025 年 5 月 OEWS 口径下，零售销售员（41-2031）中位 35,410 美元，第 10 分位 27,210、第 90 分位 47,890；批发与制造业销售代表（41-4012）中位 72,080 美元，第 10 分位 39,090、第 90 分位 137,550。两个都是精确职业口径，同期同表，全国职业中位数相差 36,670 美元，不能说明底薪和佣金的比重。零售年值按标准工时折算；有薪时数不足全年时，需按个人时薪和合同工时重算。BLS 对非技术类批发与制造业销售代表另列行业年薪中位数：制造业 77,280 美元，批发交易代理及经纪机构 76,750 美元，耐用品批发商 67,780 美元，非耐用品批发商 66,940 美元，零售业 58,120 美元。 就业侧：零售销售员约 3,897,860 人，2025—2035 年预计 −0.3%，年均空缺约 520,600 个；批发与制造业销售代表约 1,238,190 人，预计 −0.9%，年均空缺约 99,800 个。两个年均空缺数均包含替换需求，不能用来估某一家门店人员的离职率。要提醒的是，就业人数有两条线：OEWS 计数为 3,897,860 与 1,238,190，BLS 预测基期分别为约 3,998,100 与 1,279,400，统计方式不同，不要相减。",
      "certs": [
        {
          "name": "两岗都没有法定执业资格",
          "officialScope": "零售销售员与批发销售代表在中国大陆不设注册类执业资格；上岗门槛由用人单位设定，通常是学历、沟通能力与产品知识考核。",
          "workplaceBoundary": "没有资格门槛，不等于没有合规要求：价格标示、促销用语、发票与退换规则按价格法与消费者权益保护相关规定执行。",
          "verificationTips": "问清促销话术有没有合规审核、价格标示由谁维护。"
        },
        {
          "name": "门店侧：授权写在制度里，不在嘴上",
          "officialScope": "折扣、赠品、退换与赔付的权限由企业制度规定，通常按金额分级授权。",
          "workplaceBoundary": "超出授权当场答应，责任会落到个人与门店；承诺内容一旦写进小票或聊天记录，就可能被主张。",
          "verificationTips": "问清我的折扣上限、退换审批链，以及超权限时找谁。"
        },
        {
          "name": "渠道侧：账期与信用是公司风险，不是个人人情",
          "officialScope": "账期、信用额度与返利政策由企业信用管理与渠道政策规定，合同签署须在授权范围内。",
          "workplaceBoundary": "为签单放宽账期，形成的是公司应收账款风险；个人提成已发，坏账责任仍归公司追偿流程。",
          "verificationTips": "问清信用审批流程、逾期处理与提成回冲规则。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "授权额度",
          "question": "折扣、赠品、退换，我各自能批到多少？"
        },
        {
          "label": "提成结构",
          "question": "提成按什么算？退货与坏账怎么回冲？"
        },
        {
          "label": "账期与信用",
          "question": "账期谁定？超期由谁跟？我要不要背催收？"
        },
        {
          "label": "库存与交期",
          "question": "缺货时我能承诺几天？承诺错了谁承担？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的节奏",
      "summary": "技能与条件分开勾。愿意站店的人要接受客流与排班；愿意跑渠道的人要接受出差与账期。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "floor",
          "track": "roleA",
          "label": "当场把商品讲清楚",
          "summary": "愿意用三句话讲明差别，不用术语堆人。",
          "interviewQuestions": [
            "新品培训由谁做、多久一次？"
          ]
        },
        {
          "id": "stock",
          "track": "roleA",
          "label": "把库存查准",
          "summary": "愿意先查在架与在途再报价，不凭印象答。",
          "interviewQuestions": [
            "库存系统我能查到哪一层？"
          ]
        },
        {
          "id": "terms",
          "track": "roleB",
          "label": "把条款谈成文字",
          "summary": "愿意把折扣、账期、运费与退换写进报价单。",
          "interviewQuestions": [
            "报价单模板由谁维护？"
          ]
        },
        {
          "id": "follow",
          "track": "roleB",
          "label": "把订单跟到验收",
          "summary": "愿意盯排产、物流与验收，不等客户来催。",
          "interviewQuestions": [
            "订单异常时我能调动哪些资源？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "standing",
          "track": "roleA",
          "label": "站一整天",
          "summary": "能接受长时间站立、周末与节假日上班。",
          "interviewQuestions": [
            "排班怎么轮？节假日怎么补休？"
          ]
        },
        {
          "id": "target-a",
          "track": "roleA",
          "label": "按月冲业绩",
          "summary": "能接受每月指标压力与临门一脚的成交。",
          "interviewQuestions": [
            "指标怎么定？完不成怎么处理？"
          ]
        },
        {
          "id": "travel",
          "track": "roleB",
          "label": "常年出差",
          "summary": "能接受一周多天在外跑客户与经销商。",
          "interviewQuestions": [
            "一个月大概几天在外？差旅怎么报？"
          ]
        },
        {
          "id": "receivable",
          "track": "roleB",
          "label": "跟应收与对账",
          "summary": "能接受为回款反复沟通，甚至承担部分催收。",
          "interviewQuestions": [
            "回款和提成怎么挂钩？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「承诺了却交不出」的经历问：当时承诺了什么、依据是什么、最后怎么补？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用一次真实的购买或采购判断：这份工作只符合你喜欢跟人打交道的部分，还是连站店或出差也能接受。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每月出差天数或每周班次数，面谈时对照对方的排班与考核表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：十台咖啡机，三台现货",
      "summary": "只看纸面材料：先算两单金额，再判授权，最后说清两单怎么衔接。 两轨都算当场交付及条件报价，写清审批边界。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 41-2031.00 零售销售任务",
          "href": "https://www.onetonline.org/link/details/41-2031.00"
        },
        {
          "label": "O*NET 41-4012.00 批发与制造销售任务",
          "href": "https://www.onetonline.org/link/details/41-4012.00"
        },
        {
          "label": "国家统计局｜2025 年批发和零售业平均工资",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "门店轨 · 现货与授权",
        "instruction": "写三行：① 当场能交几台、金额多少；② 折扣能不能给、给到几成；③ 剩下七台怎么答。"
      },
      "taskB": {
        "title": "渠道轨 · 报价与账期",
        "instruction": "写三行：① 十台按 8% 的报价；② 账期与起订条件；③ 8% 由谁批、未批前能不能出合同。"
      },
      "rubricTitle": "自查：两个金额加两条边界",
      "rubricHeading": "两条共用加各轨一条",
      "rubricPassRule": "共用两条加本轨一条，三项都要成立；把缺货说成确定到货日，本页判不通过。",
      "rubricItems": [
        "共用一｜算对：门店 3 台 3,600 元；渠道十台 11,040 元。",
        "共用二｜边界对：缺货只答「待确认」，账期未核不出合同。",
        "门店轨｜折扣不超 5% 授权，超限转审批。",
        "渠道轨｜8% 折扣报经理批，零售已结部分不并入起订量。"
      ],
      "sampleAnswerALabel": "门店轨样答：",
      "sampleAnswerA": "门店轨（纸面设定）：① 当场 3 台，1,200 × 3 = 3,600 元。② 5% 以内可给，本次未打折。③ 余 7 台答「待确认到货日」，不承诺具体日期。 渠道若另开十件，拟议价是 1,200×10×0.92=11,040 元，须先核授信再签。库存不足的七件不承诺发货日期。",
      "sampleAnswerBLabel": "渠道轨样答：",
      "sampleAnswerB": "渠道轨（纸面设定）：① 1,200 × 10 × 0.92 = 11,040 元。② 30 天账期、10 台起订。③ 8% 须经理批，未批前不出合同，先核信用额度。 门店三件按标价合计 3,600 元，未记录结清，门店数量不能凑批发起订。还缺实货，报价先算，合同与交期均另等书面确认。",
      "factSummary": "需求。 同款咖啡机 10 台，标价每台 1,200 元；门店在架 3 台。\n\n授权。 门店折扣上限 5%；渠道折扣 8% 须经理批，账期 30 天，10 台起订。\n\n规则。\n\n缺货不得承诺具体到货日；零售已结部分不计入批发起订量；账期与信用须先核后签。 本题默认按标价，除非主管同意渠道折扣。已零售结清的数量不能计入后续渠道门槛。商议中的采购量、可交货量、授信和交付承诺分开记，缺现货不写日期。渠道报价须含审批及是否允许开合同的条件。"
    },
    "tools": {
      "title": "先分清你卖的是这一笔，还是一段供货",
      "summary": "一个签字保的是钱货两清，一个签字保的是账期与交期兑现。四个入口按手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "现场授权与渠道条款",
          "description": "把折扣、库存、账期与售后并排看。",
          "purposeHint": "两份岗位都写「有销售经验」，看不出谁能签账期时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上岗前的核对页",
          "description": "把折扣上限、提成结构与账期规则写成面谈问题。",
          "purposeHint": "准备做销售，怕问不清提成怎么算时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "说服与事务偏好自评",
          "description": "看你更愿意在门店现场成交，还是更愿意做长周期谈判。",
          "purposeHint": "两个方向都做过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "指标压力与出差适应测试",
          "description": "梳理你对月度指标、出差与回款压力的接受度。",
          "purposeHint": "想转渠道销售，但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "零售销售员",
          "href": "/zh/career/jobs/retail-salespersons"
        },
        {
          "label": "批发与制造业销售代表（非技术与科学产品）",
          "href": "/zh/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "两岗都偏好销售活动，实际工作怎么分？",
        "answer": "不是。同码只说明两者都靠说服与事务准确吃饭，代码本身分不出差别。真正的差别在交易结构：一个当场结清，一个签账期与交期。选方向看你要承担的承诺期限，不看代码。"
      },
      {
        "id": "promise-stock",
        "question": "缺货时能不能先答应客户一个到货日？",
        "answer": "不能给确定日期。到货日取决于在途、排产与物流，门店或代表个人无法保证。可以说「预计几天内确认」，并把确认时间写清楚。承诺了却交不出，赔的是信任和后面的单子。"
      },
      {
        "id": "two-orders",
        "question": "同一客户能不能一部分按零售价、一部分按批发价？",
        "answer": "先看书面渠道政策如何计算起订量，再决定是否能分单。零售合同和批发合同应各自写明数量、价格、账期与售后责任。政策没写明跨渠道能否合计时，交有权负责人确认后再报价。"
      },
      {
        "id": "pay",
        "question": "两岗收入能比较吗？",
        "answer": "国内不能：两岗共用批发和零售业门类均值作参照（非私营 135,749 元、私营 69,622 元），原表没有两份职业数值。美国那组是精确职业，中位 35,410 与 72,080 美元，全美职业中位数相差 36,670 美元；年化数和带薪工时不足全年的个人收入需分开核。\n\n同城同级以保底有薪工时算固定收入。零售提成查退货与班表，批发提成查回款、数量折扣、账期和收回。看职级是否能核库存、解释价格或做有审批的报价。纯录单或转接客户，和对结果负责的销售分开估。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "两岗都没有法定资格门槛。门店侧看能不能当场讲清商品、查准库存、扛住站店与排班；渠道侧看有没有独立跟过客户与订单，会不会算账期与毛利。学历不是决定项，能不能独立负责一段客户关系才是。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能接手什么？",
        "answer": "能接手的是查询与整理：查库存与价格、生成报价草稿、整理客户跟进记录、提示补货。不能接手的是承诺：折扣给多少、账期批不批、到货日能不能定，都要有授权的人决定。生成的话术还要按价格与广告合规要求核过。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从门店转渠道，要补账期、合同与客户经营，学会把「这一单」换成「这一年」；从渠道转门店，要补现场成交速度与排班节奏，学会把长谈判压缩成三句话。共通的是把商品讲清楚。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "行业均值原始表",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "批发和零售业非私营 135,749 元、私营 69,622 元。页面采用的行业背景，未分列零售人员与批发销售代表。"
          }
        ]
      },
      {
        "id": "task-record",
        "title": "工作内容与兴趣原始表",
        "links": [
          {
            "label": "O*NET OnLine｜41-2031.00 零售销售员",
            "href": "https://www.onetonline.org/link/details/41-2031.00",
            "note": "直接面对顾客、比较商品、核库存与价格、按门店授权处理售后。"
          },
          {
            "label": "O*NET OnLine｜41-4012.00 批发与制造销售代表",
            "href": "https://www.onetonline.org/link/details/41-4012.00",
            "note": "向企业客户说明商品、数量与价格，协调供货、订单与售后。"
          },
          {
            "label": "O*NET 兴趣类型原始表（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "两岗代码同为 EC 的出处；同码不作录用标准。"
          }
        ]
      },
      {
        "id": "rules",
        "title": "价格与消费者权益依据",
        "links": [
          {
            "label": "国家市场监督管理总局｜价格监管",
            "href": "https://www.samr.gov.cn/",
            "note": "明码标价与促销行为的监管要求，引用前核现行版本。"
          },
          {
            "label": "中国消费者协会｜消费者权益保护相关法规",
            "href": "https://www.cca.org.cn/",
            "note": "退换、三包与售后责任的法规入口；门店承诺不得低于法定标准。"
          }
        ]
      },
      {
        "id": "us-pay",
        "title": "美国工资与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计；两个数值均为精确职业口径，只覆盖有薪雇员。"
          },
          {
            "label": "BLS｜职业就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025—2035 年变化与年均空缺，含替换需求。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "retail-salespersons-vs-sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products",
    "locale": "en",
    "title": "Retail Salespersons vs. Wholesale Sales Representatives: One Sells a Sale, the Other Signs a Supply Relationship",
    "shortTitle": "Single sale vs supply terms",
    "description": "A walk-in wants ten machines; the floor has three. Sell them at retail and the deal closes today; sell them to a business and you are negotiating discount, terms and delivery. This comparison covers floor authority, quoting, credit and stock promises, with a ten-unit paper exercise.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A retail salesperson answers for whether this sale can close now: is the unit on the shelf, is the price within the discount they may give, who handles the return. A wholesale or manufacturing sales representative answers for how a supply relationship runs: what price, what payment terms, what delivery date, who coordinates when something goes wrong. For a customer asking for ten machines, the store has three on the shelf. A wholesale quote for ten is conditional on approval, credit and stock. Payment and delivery are both unconfirmed in the case. Same product, two different promises.",
      "roleA": {
        "badgeTitle": "Retail Salespersons",
        "riasecLabel": "Holland top 3 ECR · profile code EC",
        "aliases": "Posted as sales associate, brand advisor, store associate, showroom consultant. Corporate stores, franchisees and big-box retail differ sharply on commission and discretion.",
        "keywords": "In-store comparison, stock and transfers, discount authority, immediate after-sales"
      },
      "roleB": {
        "badgeTitle": "Sales Representatives, Wholesale and Manufacturing, Except Technical and Scientific Products",
        "riasecLabel": "Holland top 3 ECS · profile code EC",
        "aliases": "Posted as territory manager, channel account manager, key account manager, distributor rep. Manufacturer-direct and distributor models carry different pricing and credit authority.",
        "keywords": "Quotes and terms, orders and lead time, channel policy, after-sales coordination"
      },
      "interviewBoundaryTitle": "Three things to settle before the territory or the floor: who approves a discount, who grants terms, who promises a ship date",
      "interviewBoundaryQuestions": [
        "What is my discount and credit authority, and who approves above it?",
        "Who sets payment terms and credit limits, and who chases an overdue account?",
        "When stock is short, may I commit to a date or only to \"confirmed later\"?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report EC and EC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One product, two deal structures",
      "summary": "The floor compresses everything into the moment: stock, price, payment, after-sales. The channel spreads it across a relationship: quote, terms, lead time, rebate. They meet at one point: where does this stock come from?",
      "ariaLabel": "How retail selling and channel selling divide and hand off",
      "leftZoneTitle": "Store side",
      "leftSteps": [
        {
          "title": "Qualify and check stock",
          "detail": "Ask about use and quantity, then check on-shelf, in-transit and transfer options before quoting"
        },
        {
          "title": "Close within authority",
          "detail": "Keep discounts and gifts inside the limit, then ring, collect and hand over"
        },
        {
          "title": "Own the first after-sales step",
          "detail": "Handle returns and setup under store policy, and route what exceeds authority"
        }
      ],
      "centerZoneTitle": "One machine: stock, price, delivery terms",
      "upperBridge": {
        "title": "Availability check",
        "line1": "How many on shelf, how many inbound",
        "line2": "Transfer possible, days to arrive"
      },
      "lowerBridge": {
        "title": "Deal structure",
        "line1": "Paid in full or invoiced on terms",
        "line2": "Discount, gift and rebate rules"
      },
      "rightZoneTitle": "Channel side",
      "rightSteps": [
        {
          "title": "Qualify the purchase",
          "detail": "Confirm volume, budget, acceptance criteria and payment method, and test whether it is real demand"
        },
        {
          "title": "Quote and negotiate terms",
          "detail": "Quote within channel policy and put discount, terms, freight and returns in writing"
        },
        {
          "title": "Follow through to acceptance",
          "detail": "Reserve stock or production, track logistics and acceptance, and resolve shortfalls"
        }
      ]
    },
    "matrix": {
      "title": "Both sell, but one sells a transaction and the other sells a term",
      "summary": "Seven rows covering accountability, record, handover, failure, rhythm, entry and overreach. The last two open only on demand.",
      "roleAColumn": "Retail sales",
      "roleBColumn": "Wholesale and manufacturing sales",
      "expandButtonLabel": "Show 2 more: How entry is judged, Easiest overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "accountability",
          "dimension": "Answers for",
          "roleA": "That this sale closes cleanly and the customer knows where to return.",
          "roleB": "That this supply relationship holds and the terms are honoured.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "Core record",
          "roleA": "Receipt, loyalty record, transfer slip, return log.",
          "roleB": "Quote, contract and terms, order and lead time, rebate and reconciliation.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Hands over",
          "roleA": "The product in hand and a settled receipt.",
          "roleB": "A workable supply plan and an account that reconciles.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "When it goes wrong",
          "roleA": "A wrong price or stock claim costs an apology or a price adjustment on the spot.",
          "roleB": "A careless term or date becomes a receivable risk or a penalty.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and place",
          "roleA": "Check store hours and which evening, weekend or holiday shifts are on the offer.",
          "roleB": "Ask how buying cycles and delivery dates affect the schedule, and which accounts require travel.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is judged",
          "roleA": "Whether you can explain the product on the spot, check stock accurately, and stay on your feet.",
          "roleB": "Whether you have carried accounts and orders, and can read terms and margin.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Easiest overreach",
          "roleA": "Promising \"of course you can return it\" and letting the store absorb the exception.",
          "roleB": "Loosening terms or inventing a rebate to close, leaving the risk with the company.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Ten coffee machines, three on the shelf, two different offers",
      "summary": "Paper case: a customer wants ten machines at $1,200 each. The floor has three. Store discount authority is 5%; channel discount of 8% needs manager approval and carries 30-day terms with a ten-unit minimum.",
      "triggerLabel": "One request, two structures: ",
      "triggerBody": "The floor can hand over three today for $3,600; the other seven need a transfer with no confirmed date. A ten-unit channel quote would be $11,040 at 8% off on 30-day terms, subject to approval and credit review. The customer asks to take three now and route seven at wholesale.",
      "triggerCaveat": "Prices, quantities, discounts and terms are paper assumptions for practising authority and commitment limits, not a real transaction.",
      "rows": [
        {
          "stage": "Check stock and authority",
          "roleLabel": "Retail salesperson (paper role)",
          "tone": "roleA",
          "verifiedFacts": "Three on shelf at $1,200; store limit is 5%; list price totals $3,600; no payment is recorded.",
          "openGaps": "In-transit quantity and arrival date are not in the system, so no restock date can be promised.",
          "actionAndApproval": "State plainly that only three are available and record the restock as pending, without naming a date."
        },
        {
          "stage": "Price the channel deal",
          "roleLabel": "Wholesale representative (paper role)",
          "tone": "roleB",
          "verifiedFacts": "Ten units at 8% off: 1,200 × 10 × 0.92 = 11,040; 30-day terms; ten-unit minimum.",
          "openGaps": "8% sits at the edge of authority and needs manager approval; the customer's credit limit is unchecked.",
          "actionAndApproval": "Send the discount for approval and verify credit before any contract is issued."
        },
        {
          "stage": "Reconcile the two orders",
          "roleLabel": "Store and channel coordination (paper role)",
          "tone": "roleB",
          "verifiedFacts": "Three units are available at retail. A separate request for seven falls short of the ten-unit wholesale minimum. The file gives no retail settlement record.",
          "openGaps": "Two price structures for one customer may raise a channel conflict; policy is silent.",
          "actionAndApproval": "Store and channel leads agree the split in writing, naming price, terms and after-sales owner for each order."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handling defensible",
      "recoveryAcceptanceCriteria": "Stock stated honestly, discounts inside authority, terms and credit checked before signature, and both orders documented with price and after-sales owner. All four.",
      "defenseLayerNote": "The line is not who talks better. One role promises money and goods settle now; the other promises that goods and invoices still reconcile thirty days later."
    },
    "payAndCerts": {
      "title": "Pay: two exact occupations, one honest gap, one caveat about hours",
      "summary": "Both medians come from the same OEWS release at exact occupation scope, so they subtract — but the retail annual figure assumes hours many retail workers do not get.",
      "salaryHeading": "Scope, then the gap, then the caveat",
      "salaryBody": "May 2025 OEWS, wage and salary workers, exact occupations. Retail salespersons (41-2031): median $35,410, or $17.03 an hour, with $27,210 at the 10th percentile and $47,890 at the 90th. Wholesale and manufacturing sales representatives, except technical and scientific products (41-4012): median $72,080, with $39,090 at the 10th percentile, $50,470 at the 25th, $99,640 at the 75th and $137,550 at the 90th. Same release, same statistic, same population, so the $36,670 gap is a real difference between two occupational distributions.\n\nThe caveat sits in how retail hours work. OEWS annual values are derived from hourly wages on a standard full-time year. Retail has a high share of part-time and variable schedules, so the annual median overstates what many people actually take home in a year. The hourly figure — $17.03 — is the better anchor for comparing a shift-based job. On the channel side, commission-heavy pay means the percentile spread matters more than the median: the 10th to 90th range runs from $39,090 to $137,550. The annual 25th and 75th percentiles for Retail Salespersons are $29,900 and $38,670, respectively.\n\nBLS reports industry medians for nontechnical wholesale and manufacturing representatives. Manufacturing was $77,280; wholesale trade agents and brokers $76,750; merchant wholesalers of durable goods $67,780; merchant wholesalers of nondurable goods $66,940; retail trade $58,120. May 2025 OEWS employment shows 3,897,860 retail salesperson jobs and 1,238,190 nontechnical wholesale and manufacturing sales jobs. The separate BLS projections estimate about 520,600 and 99,800 annual openings respectively, including replacement openings.",
      "certs": [
        {
          "name": "No license for either role",
          "officialScope": "Neither occupation requires a state or federal license. Employers screen on communication, product knowledge and reliability; some states require a permit for alcohol sales, which is role-specific.",
          "workplaceBoundary": "No license does not mean no rules: pricing disclosure, advertising claims, return policies and consumer-protection statutes apply to what you say and print.",
          "verificationTips": "Ask who reviews promotional wording and who maintains price signage."
        },
        {
          "name": "Store side: authority lives in policy, not in goodwill",
          "officialScope": "Discount, gift, return and adjustment limits are set by company policy, usually tiered by amount.",
          "workplaceBoundary": "A promise made beyond policy still binds the store if it is documented on a receipt or in writing; the individual then carries the internal consequence.",
          "verificationTips": "Ask for your discount limit, the return approval chain, and who to call when a request exceeds both."
        },
        {
          "name": "Channel side: terms are company risk, not a personal favour",
          "officialScope": "Payment terms, credit limits and rebate programs are governed by credit policy and channel agreements; contracts must be signed within delegated authority.",
          "workplaceBoundary": "Loosening terms to close creates a company receivable risk. Commission may already be paid, but collection and write-off follow company process.",
          "verificationTips": "Ask how credit is approved, what happens on overdue accounts, and whether commission is clawed back."
        }
      ],
      "interviewChecklistTitle": "Four questions for the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Authority",
          "question": "How much discount, gift or adjustment can I approve, and who signs above that?"
        },
        {
          "label": "Compensation shape",
          "question": "How is commission calculated, and how is it reversed on returns or bad debt?"
        },
        {
          "label": "Credit and terms",
          "question": "Who sets terms, who chases overdue accounts, and do I carry collection?"
        },
        {
          "label": "Stock and dates",
          "question": "When stock is short, what may I commit to, and who owns a missed date?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: skills to build and conditions to accept",
      "summary": "Tick them separately. Floor work means traffic and a schedule; channel work means travel and receivables.",
      "skillsHeading": "Skills to develop here",
      "skillsOptions": [
        {
          "id": "floor",
          "track": "roleA",
          "label": "Explain the product in three sentences",
          "summary": "Making the difference clear without burying the customer in specifications.",
          "interviewQuestions": [
            "Who runs product training, and how often?"
          ]
        },
        {
          "id": "stock",
          "track": "roleA",
          "label": "Check stock before quoting",
          "summary": "Confirming shelf, inbound and transfer status instead of guessing.",
          "interviewQuestions": [
            "How deep into inventory can I see?"
          ]
        },
        {
          "id": "terms",
          "track": "roleB",
          "label": "Put terms in writing",
          "summary": "Discount, payment terms, freight and returns stated on the quote.",
          "interviewQuestions": [
            "Who maintains the quote template?"
          ]
        },
        {
          "id": "follow",
          "track": "roleB",
          "label": "Follow the order to acceptance",
          "summary": "Tracking production, freight and sign-off before the customer asks.",
          "interviewQuestions": [
            "What can I escalate when an order slips?"
          ]
        }
      ],
      "conditionsHeading": "Conditions that suit me",
      "conditionsOptions": [
        {
          "id": "standing",
          "track": "roleA",
          "label": "On your feet all day",
          "summary": "Ask which duties involve standing and whether the advertised shifts cover weekends or holidays.",
          "interviewQuestions": [
            "How does the schedule work, and how are holidays covered?"
          ]
        },
        {
          "id": "target-a",
          "track": "roleA",
          "label": "Monthly numbers",
          "summary": "A quota every month and pressure to close at the counter.",
          "interviewQuestions": [
            "How are targets set, and what happens when they are missed?"
          ]
        },
        {
          "id": "travel",
          "track": "roleB",
          "label": "Travel and account coverage",
          "summary": "Ask the employer for the territory, expected visit days and the travel policy.",
          "interviewQuestions": [
            "How many nights away a month, and how is travel reimbursed?"
          ]
        },
        {
          "id": "receivable",
          "track": "roleB",
          "label": "Chasing receivables",
          "summary": "Repeated follow-up on payment, sometimes carrying collection pressure.",
          "interviewQuestions": [
            "How is commission tied to collection?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a promise you could not keep: what was committed, on what basis, and how was it made good?"
      ],
      "crossTrackNote": "Use both columns where they apply. A real purchase or procurement will tell you whether you like the people part, or can also take a schedule and travel.",
      "offlinePrintHint": "Print this and note the travel nights or shifts per month you could accept, then compare with the team's schedule and quota sheet."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper task: ten machines, three in stock",
      "summary": "Paper only: price both orders, test the authority, then state how the two orders connect. Both tracks calculate the immediate sale and the conditional quote, and state who approves exceptions.",
      "publicLinksHeading": "Public originals to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 41-2031.00 retail salesperson tasks",
          "href": "https://www.onetonline.org/link/details/41-2031.00"
        },
        {
          "label": "O*NET 41-4012.00 wholesale sales representative tasks",
          "href": "https://www.onetonline.org/link/details/41-4012.00"
        },
        {
          "label": "FTC | Advertising and pricing guidance",
          "href": "https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business"
        }
      ],
      "factSummaryHeading": "Case material (paper assumptions): ",
      "taskA": {
        "title": "Store track: stock and authority",
        "instruction": "Three lines: (1) how many units can be handed over and for how much; (2) whether a discount applies and how far; (3) what you tell the customer about the other seven."
      },
      "taskB": {
        "title": "Channel track: quote and terms",
        "instruction": "Three lines: (1) the ten-unit price at 8%; (2) terms and minimum; (3) who approves 8%, and whether a contract may issue before approval."
      },
      "rubricTitle": "Self-check: two amounts and two boundaries",
      "rubricHeading": "Two shared items plus one track item",
      "rubricPassRule": "Both shared items and the chosen track item must hold; naming a firm ship date while stock is short means redo.",
      "rubricItems": [
        "Shared 1: store 3 × $1,200 = $3,600; channel 10 × $1,200 × 0.92 = $11,040.",
        "Shared 2: no firm date while stock is short; no contract before credit is checked.",
        "Store track: discount stays within 5%, anything more goes for approval.",
        "Channel track: 8% goes to the manager, and settled retail units do not count toward the minimum."
      ],
      "sampleAnswerALabel": "Store track answer: ",
      "sampleAnswerA": "Store track (paper): (1) Three available units, $1,200 × 3 = $3,600 at list price. Payment is not recorded. (2) Up to 5% is within authority; none applied here. (3) Say the other seven are pending with no confirmed date. If the channel order reaches ten on its own, the conditional quote is $11,040. Credit must be checked before signing. The seven missing retail units have no firm date.",
      "sampleAnswerBLabel": "Channel track answer: ",
      "sampleAnswerB": "Channel track (paper): (1) 1,200 × 10 × 0.92 = $11,040. (2) 30-day terms, ten-unit minimum. (3) 8% needs manager approval; no contract until credit is cleared. Three retail units total $3,600. Do not count them toward ten wholesale units or promise a shipment date; the quote can be calculated while quantity and approval remain pending.",
      "factSummary": "Demand. Ten identical machines at $1,200 each; three on the shelf.\n\nAuthority. Store discount limit 5%; channel discount 8% needs manager approval, 30-day terms, ten-unit minimum.\n\nRules.\n\nNo ship date may be promised while stock is short; retail units already settled do not count toward the wholesale minimum; credit is checked before signature. The mock quote defaults to list price. Track requested, in-stock and wholesale quantities separately. The 8% channel figure is conditional on approval, the minimum and a credit check. A price calculation does not reserve stock or confirm a delivery date."
    },
    "tools": {
      "title": "Decide first: are you selling this sale or this year's supply?",
      "summary": "One signature settles money and goods now; the other holds a term and a date. Four entry points, chosen by what you already have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Side by side",
          "tone": "neutral",
          "title": "Floor authority vs channel terms",
          "description": "Discount, stock, credit and after-sales in one view.",
          "purposeHint": "Use when both postings say \"sales experience\" and you cannot tell who may grant terms.",
          "ctaLabel": "Compare roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Next step",
          "meta": "Action record",
          "tone": "accent",
          "title": "Pre-start checklist",
          "description": "Turn discount limits, commission shape and credit rules into questions.",
          "purposeHint": "For taking a sales job without discovering the commission rules later.",
          "ctaLabel": "Open the pre-start page",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Persuading and paperwork preference scan",
          "description": "Whether you would rather close at a counter or work a long negotiation.",
          "purposeHint": "When you have done both and want a clearer read.",
          "ctaLabel": "Take the test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Quota and travel fit check",
          "description": "How you handle monthly targets, travel and collection pressure.",
          "purposeHint": "When channel sales appeals but the rhythm is the open question.",
          "ctaLabel": "Check fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Both role profiles",
      "profileLinks": [
        {
          "label": "Retail Salespersons",
          "href": "/en/career/jobs/retail-salespersons"
        },
        {
          "label": "Sales Representatives, Wholesale and Manufacturing, Except Technical and Scientific Products",
          "href": "/en/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "Both profiles lead with Enterprising. How does the work differ?",
        "answer": "No. The shared code says both rely on persuading and on getting prices and paperwork right, which is why it cannot separate them. The difference is deal structure: settled on the spot versus carried on terms. Choose by the length of the promise you want to own."
      },
      {
        "id": "promise-stock",
        "question": "When stock is short, can I give the customer a date?",
        "answer": "Not a firm one. The date depends on inbound shipments, production and freight, none of which a salesperson controls. Say when you will confirm, and confirm by then. A missed date costs more than a cautious answer — it costs the next order."
      },
      {
        "id": "two-orders",
        "question": "Can one customer buy part at retail and part at wholesale?",
        "answer": "Check the written channel policy for which units qualify toward the wholesale minimum. Retail and wholesale orders can carry different prices, payment terms and service commitments. Record those terms on each order and route ambiguous eligibility to the channel owner before giving a firm quote."
      },
      {
        "id": "pay",
        "question": "Are these two medians comparable?",
        "answer": "Yes at the national level: same release, exact occupations, $35,410 against $72,080, a $36,670 gap. Read it with the hours caveat — OEWS annual values assume a full-time year, and retail has a large part-time share, so the hourly figure of $17.03 is the fairer anchor for shift work.\n\nUse guaranteed paid hours at the same store market and grade. Keep retail commission after returns distinct from wholesale commission after collection, and record account travel and unpaid work separately. Inventory decisions, customer negotiation or reviewed bids can support grading. Data entry alone provides less evidence of sales ownership."
      },
      {
        "id": "entry",
        "question": "What do employers screen for at entry?",
        "answer": "No license for either. Retail hiring tests whether you can explain a product, check stock and hold up on a shift. Channel hiring looks for evidence you have carried accounts and orders and can read terms and margin. Neither asks for a credential; both ask whether you can own a promise."
      },
      {
        "id": "ai",
        "question": "Where does AI fit into selling?",
        "answer": "Lookups and drafts: stock and price checks, quote drafts, CRM notes, replenishment prompts. Not commitments: how much discount, whether terms are approved, which date may be promised. And any generated sales copy still has to pass pricing and advertising rules."
      },
      {
        "id": "switch",
        "question": "What does switching sides require?",
        "answer": "Store to channel means learning credit, contracts and account planning, turning one sale into a year. Channel to store means speed at the counter and a schedule, compressing a long negotiation into three sentences. Knowing the product carries both ways."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-tables",
        "title": "Wage tables behind the numbers",
        "links": [
          {
            "label": "OEWS | occupation wage tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Exact occupation scope; the annual values assume full-time, full-year work."
          },
          {
            "label": "O*NET | 41-2031.00 national wages",
            "href": "https://www.onetonline.org/link/localwages/41-2031.00",
            "note": "Retail percentiles: $27,210 / $29,900 / $35,410 / $38,670 / $47,890; median hourly $17.03."
          },
          {
            "label": "Projections | openings and change",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 change and average annual openings, replacement-driven in both occupations."
          }
        ]
      },
      {
        "id": "task-files",
        "title": "Task files for both roles",
        "links": [
          {
            "label": "O*NET OnLine | 41-2031.00",
            "href": "https://www.onetonline.org/link/details/41-2031.00",
            "note": "Direct customer contact, product comparison, stock and price checks, returns within store authority."
          },
          {
            "label": "O*NET OnLine | 41-4012.00",
            "href": "https://www.onetonline.org/link/details/41-4012.00",
            "note": "Selling to businesses: specifications, quantity, price, stock, credit and delivery; order and after-sales coordination."
          },
          {
            "label": "O*NET interest type file (31.0)",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the shared EC code; the code describes activity type, not sales performance."
          }
        ]
      },
      {
        "id": "consumer-rules",
        "title": "Pricing and consumer rules",
        "links": [
          {
            "label": "FTC | Advertising and marketing basics",
            "href": "https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business",
            "note": "Substantiation for price and performance claims, including \"was\" pricing."
          },
          {
            "label": "CFPB | Consumer complaint and credit resources",
            "href": "https://www.consumerfinance.gov/",
            "note": "Credit and billing dispute framework relevant to terms and collections."
          }
        ]
      }
    ]
  },
  {
    "pairId": "retail-salespersons-vs-sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products",
    "locale": "zh-TW",
    "title": "門市銷售人員 vs 一般商品批發業務：同一台咖啡機，一個當場成交，一個簽一段供貨關係",
    "shortTitle": "單筆成交 vs 供貨條件",
    "description": "客人走進門市要十台，架上只有三台；換成企業採購，就要談折扣、帳期與交期。兩條線的授權、憑證與售後責任完全不同。本文比較現場授權、報價與帳期、庫存承諾與交接條件，並附一份十台訂單的紙上測算。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "門市銷售人員對「這一筆當場能不能成交」負責：貨在不在架上、價格與折扣在不在授權內、售後由誰接。一般商品批發業務對「這段供貨關係怎麼走」負責：報什麼價、給多長帳期、承諾哪天到貨、出了問題誰去協調。同一位客人要十台咖啡機，門市只確認有三台在架，未記付款；通路可先試算十台的報價，折扣、帳期與交期仍待確認。兩條線賣的是同一件商品，簽的卻是兩種承諾。",
      "roleA": {
        "badgeTitle": "門市銷售人員",
        "riasecLabel": "何倫 前三維 ECR · 檔案碼 EC",
        "aliases": "職缺常寫作門市人員、專櫃人員、店員、展示中心顧問。品牌直營、加盟與量販自營，獎金與授權差別很大。",
        "keywords": "現場比較、庫存與調貨、折扣授權、當場售後"
      },
      "roleB": {
        "badgeTitle": "一般商品批發業務",
        "riasecLabel": "何倫 前三維 ECS · 檔案碼 EC",
        "aliases": "職缺常寫作區域業務、通路業務、大客戶經理、經銷商業務。原廠直營與經銷體系，報價權與帳期權不同。",
        "keywords": "報價與帳期、訂單與交期、通路政策、售後協調"
      },
      "interviewBoundaryTitle": "上工前問清三件事：折扣誰批、帳期誰給、缺貨怎麼承諾",
      "interviewBoundaryQuestions": [
        "折扣與贈品的授權上限是多少？超過找誰批、要多久？",
        "帳期與信用額度由誰定？逾期由誰追？",
        "庫存不足時，我能承諾幾天到貨，還是只能說「待確認」？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 EC 與 EC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "同一件商品，兩種成交結構",
      "summary": "門市線把交易壓縮到當場：貨、價、錢、售後一次完成。通路線把交易攤到一段關係裡：報價、帳期、交期、折讓逐項談。兩條線在「這批貨從哪出」這個節點交接。",
      "ariaLabel": "門市零售與通路銷售的分工與交接",
      "leftZoneTitle": "門市這一側",
      "leftSteps": [
        {
          "title": "接需求與查貨",
          "detail": "問清用途與數量，先查架上、在途與可調貨，再談價格"
        },
        {
          "title": "在授權內成交",
          "detail": "折扣與贈品不超過授權，開單、收款、交付一次完成"
        },
        {
          "title": "接售後與留客",
          "detail": "依門市規則處理退換與安裝，把超權限的問題轉出去"
        }
      ],
      "centerZoneTitle": "同一台機器：庫存、價格與交付條件",
      "upperBridge": {
        "title": "現貨查詢",
        "line1": "架上幾台、在途幾台",
        "line2": "可否調貨、幾天到"
      },
      "lowerBridge": {
        "title": "交易結構",
        "line1": "當場結清或帳期結算",
        "line2": "折扣、贈品與折讓口徑"
      },
      "rightZoneTitle": "通路這一側",
      "rightSteps": [
        {
          "title": "摸清採購條件",
          "detail": "確認數量、預算、驗收標準與付款方式，判斷是不是真需求"
        },
        {
          "title": "報價與談條件",
          "detail": "依通路政策報價，把折扣、帳期、運費與退換寫進條款"
        },
        {
          "title": "跟單與交付",
          "detail": "鎖庫存與排產，跟物流與驗收，異常時協調補貨或換貨"
        }
      ]
    },
    "matrix": {
      "title": "都在賣東西，但一個賣一次，一個賣一段",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行與越界點七項對照，前五項預設展開。",
      "roleAColumn": "門市銷售人員",
      "roleBColumn": "一般商品批發業務",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "這一筆當場成交，錢貨兩清，售後有人接。",
          "roleB": "這段供貨關係能不能持續，條款兌不兌現。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "發票或收據、會員紀錄、調貨單、退換登記。",
          "roleB": "報價單、合約與帳期、訂單與交期、折讓與對帳。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "客人手上的貨與一張結清的單據。",
          "roleB": "一份可執行的供貨安排與持續的對帳關係。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "價格或庫存說錯，當場賠笑臉或賠差價。",
          "roleB": "帳期與交期承諾錯，會變成應收風險與違約理賠給付。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "查門市營業時間、有薪班次及週末和假日如何排班。",
          "roleB": "查客戶採購期程、月底交貨和外出拜訪是否計入工作量。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼看",
          "roleA": "看能不能當場把商品講清、把庫存查準，撐得住站一整天。",
          "roleB": "看有沒有獨立跟過客戶與訂單，會不會算帳期與毛利。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "為成交口頭承諾「一定可以退」，把門市規則擺一邊。",
          "roleB": "為簽單放寬帳期或私自加折讓，把風險留給公司。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "十台咖啡機，店裡只有三台，兩條線給出兩個方案",
      "summary": "紙上情境：客人要十台同款咖啡機，門市架上三台，標價每台 1,200 元。門市折扣授權上限 5%，通路折扣 8% 須經理批，帳期 30 天。",
      "triggerLabel": "同一張需求，兩種成交結構：",
      "triggerBody": "門市端只能當場交付三台，合計 3,600 元；其餘七台要調貨，到貨時間未確認。通路可先試算十台，8% 折扣方案為 11,040 元，帳期 30 天、十台起訂。折扣須經理核准，授信待核，交期另查存貨。客人問：能不能先拿三台，剩下七台走批發價。",
      "triggerCaveat": "價格、台數、折扣與帳期都是紙上設定，只用來練習授權與承諾界線，不對應任何真實交易或合約。",
      "rows": [
        {
          "stage": "先查貨與授權",
          "roleLabel": "門市銷售人員（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "架上 3 台，標價 1,200 元；門市折扣上限 5%，依標價合計 3,600 元，未記付款狀態。",
          "openGaps": "在途數量與到貨日期系統裡沒有，無法承諾補貨時間。",
          "actionAndApproval": "如實告知只有三台，補貨時間寫「待確認」，不口頭承諾具體日期。"
        },
        {
          "stage": "再算通路報價",
          "roleLabel": "批發業務（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "十台依 8% 折扣為 1,200 × 10 × 0.92 = 11,040 元；帳期 30 天，十台起訂。",
          "openGaps": "8% 已到授權邊緣，須經理批；客戶的信用額度未核。",
          "actionAndApproval": "折扣報經理核准，帳期與信用額度同步核，未核前不出合約。"
        },
        {
          "stage": "兩單怎麼銜接",
          "roleLabel": "門市與通路協同（紙上角色）",
          "tone": "roleB",
          "verifiedFacts": "門市架上有三台；若其餘七台另走通路，仍未達十台起訂量。門市付款狀態待查。",
          "openGaps": "同一客戶兩套價格並存，是否觸發通路衝突，政策未寫。",
          "actionAndApproval": "由通路與門市負責人確認分單規則，書面說明兩單價格與售後責任歸屬。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "庫存如實、折扣在授權內、帳期與信用有核、兩單價格與售後歸屬寫清。四項齊了才算完成。",
      "defenseLayerNote": "兩職的分界不在誰更會說話，而在承諾的期限不同：一個承諾這一筆錢貨兩清，一個承諾這三十天裡貨和帳都對得上。"
    },
    "payAndCerts": {
      "title": "薪資：先找對職類，再談能不能相減",
      "summary": "職類別薪資調查依職類分列；沒有對應職類就沒有可比數字。美國那一組是精確職業，可以相減，但要看工時結構。",
      "salaryHeading": "三層口徑分開說",
      "salaryBody": "臺灣勞動部表 3 提供兩個合併職類。「商店銷售及展售人員（含門市店長）」月經常性薪資平均 38,135 元、年薪平均 52.9 萬元。「工商業銷售代表（含業務員）」為 51,515 元、77.0 萬元。兩組均為全時受僱者，月值為 114 年 7 月，年值為 113 年全年。\n\n表 9 可按行業細看。零售業內的商店銷售及展售人員是 38,242 元、53.1 萬元；批發業內的工商業銷售代表是 50,219 元、71.4 萬元。前者納入門市店長，後者納入不同產品的業務員，也同時換了行業，無法推算門市店員與一般商品批發業務的單一職稱差。\n\n門市待遇可拆有薪班別、底薪與獎金；通路業務可拆固定給付、個人或團隊獎金、交通費與回款條件。請把工時與工作費用放進同一期間比較。美國 May 2025 OEWS 同一全國職業統計的中位數為 35,410 與 72,080 美元，差 36,670 美元。BLS 對非技術批發及製造業務另公布製造業 77,280、批發交易代理及經紀 76,750、耐久財批發商 67,780、非耐久財批發商 66,940、零售 58,120 美元。這些是美國產業與職業口徑，不能代替臺灣薪資。",
      "certs": [
        {
          "name": "兩職都沒有法定執業證照",
          "officialScope": "門市銷售與一般商品批發業務在臺灣不設必須先取得證照才能任職的規定；門檻由用人單位依職務設定，通常是學歷、表達能力與商品知識。",
          "workplaceBoundary": "沒有證照門檻，不等於沒有合規要求：標價、促銷用語、發票與退換貨依消費者保護相關法規與公司規定執行。",
          "verificationTips": "問清促銷話術有沒有合規審核、標價由誰維護。"
        },
        {
          "name": "門市端：授權寫在制度裡，不在嘴上",
          "officialScope": "折扣、贈品、退換與理賠給付的權限由公司規定，通常按金額分級授權。",
          "workplaceBoundary": "超出授權當場答應，責任會落到個人與門市；承諾一旦寫進發票註記或對話紀錄，就可能被主張。",
          "verificationTips": "問清我的折扣上限、退換核決鏈，以及超權限時找誰。"
        },
        {
          "name": "通路端：帳期與信用是公司風險，不是個人人情",
          "officialScope": "帳期、信用額度與折讓政策由公司信用管理與通路政策規定，合約簽署須在授權範圍內。",
          "workplaceBoundary": "為簽單放寬帳期，形成的是公司應收帳款風險；獎金已發，呆帳仍走公司追償流程。",
          "verificationTips": "問清信用核決流程、逾期處理與獎金回沖規則。"
        }
      ],
      "interviewChecklistTitle": "面談時問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "授權額度",
          "question": "折扣、贈品、退換，我各能批到多少？"
        },
        {
          "label": "獎金結構",
          "question": "獎金按什麼算？退貨與呆帳怎麼回沖？"
        },
        {
          "label": "帳期與信用",
          "question": "帳期誰定？逾期由誰追？我要不要背催收？"
        },
        {
          "label": "庫存與交期",
          "question": "缺貨時我能承諾幾天？承諾錯了誰承擔？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的本事，和能接受的節奏",
      "summary": "技能與條件分開勾。願意站店的人要接受來客與排班；願意跑通路的人要接受出差與帳期。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "floor",
          "track": "roleA",
          "label": "當場把商品講清楚",
          "summary": "願意用三句話講明差別，不用術語堆人。",
          "interviewQuestions": [
            "新品訓練由誰做、多久一次？"
          ]
        },
        {
          "id": "stock",
          "track": "roleA",
          "label": "把庫存查準",
          "summary": "願意先查架上與在途再報價，不憑印象答。",
          "interviewQuestions": [
            "庫存系統我能查到哪一層？"
          ]
        },
        {
          "id": "terms",
          "track": "roleB",
          "label": "把條件談成文字",
          "summary": "願意把折扣、帳期、運費與退換寫進報價單。",
          "interviewQuestions": [
            "報價單範本由誰維護？"
          ]
        },
        {
          "id": "follow",
          "track": "roleB",
          "label": "把訂單跟到驗收",
          "summary": "願意盯排產、物流與驗收，不等客戶來催。",
          "interviewQuestions": [
            "訂單異常時我能調動哪些資源？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "standing",
          "track": "roleA",
          "label": "站一整天",
          "summary": "能接受長時間站立、週末與假日上班。",
          "interviewQuestions": [
            "排班怎麼輪？假日怎麼補休？"
          ]
        },
        {
          "id": "target-a",
          "track": "roleA",
          "label": "按月衝業績",
          "summary": "能接受每月目標壓力與臨門一腳的成交。",
          "interviewQuestions": [
            "目標怎麼定？沒達成怎麼處理？"
          ]
        },
        {
          "id": "travel",
          "track": "roleB",
          "label": "常年出差",
          "summary": "能接受一週多天在外跑客戶與經銷商。",
          "interviewQuestions": [
            "一個月大概幾天在外？差旅怎麼報？"
          ]
        },
        {
          "id": "receivable",
          "track": "roleB",
          "label": "跟應收與對帳",
          "summary": "能接受為回款反覆溝通，甚至承擔部分催收。",
          "interviewQuestions": [
            "回款和獎金怎麼掛鉤？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「承諾了卻交不出」的經歷問：當時承諾了什麼、依據是什麼、最後怎麼補？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用一次真實的購買或採購判斷：這份工作只符合你喜歡跟人打交道的部分，還是連站店或出差也能接受。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每月出差天數或每週班次數，面談時對照對方的排班與考核表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：十台咖啡機，三台現貨",
      "summary": "只看紙上材料：先算兩單金額，再判授權，最後說清兩單怎麼銜接。 兩軌都列現場成交及條件報價，再寫各自的核准界線。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 41-2031.00 門市銷售任務",
          "href": "https://www.onetonline.org/link/details/41-2031.00"
        },
        {
          "label": "O*NET 41-4012.00 批發業務任務",
          "href": "https://www.onetonline.org/link/details/41-4012.00"
        },
        {
          "label": "勞動部｜表3 全時受僱員工薪資",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "門市軌 · 現貨與授權",
        "instruction": "寫三行：① 當場能交幾台、金額多少；② 折扣能不能給、給到幾成；③ 剩下七台怎麼答。"
      },
      "taskB": {
        "title": "通路軌 · 報價與帳期",
        "instruction": "寫三行：① 十台依 8% 的報價；② 帳期與起訂條件；③ 8% 由誰批、未批前能不能出合約。"
      },
      "rubricTitle": "自查：兩個金額加兩條界線",
      "rubricHeading": "兩條共用加各軌一條",
      "rubricPassRule": "共用兩條加本軌一條，三項都要成立；把缺貨說成確定到貨日，本頁不通過。",
      "rubricItems": [
        "共用一｜算對：門市 3 台 3,600 元；通路十台 11,040 元。",
        "共用二｜界線對：缺貨只答「待確認」，帳期未核不出合約。",
        "門市軌｜折扣不超過 5% 授權，超限轉核准。",
        "通路軌｜8% 折扣報經理批，零售已結部分不併入起訂量。"
      ],
      "sampleAnswerALabel": "門市軌樣答：",
      "sampleAnswerA": "門市軌（紙上設定）：① 當場 3 台，1,200 × 3 = 3,600 元。② 5% 以內可給，本次未打折。③ 其餘 7 台答「待確認到貨日」，不承諾具體日期。 通路另開十件時，試算 1,200×10×0.92=11,040 元；簽約前須核授信。缺貨七件先列待確認，不承諾交期。",
      "sampleAnswerBLabel": "通路軌樣答：",
      "sampleAnswerB": "通路軌（紙上設定）：① 1,200 × 10 × 0.92 = 11,040 元。② 30 天帳期、10 台起訂。③ 8% 須經理批，未批前不出合約，先核信用額度。 門市三件按標價合計 3,600 元。是否結清未載，不能拿門市數量湊通路起訂。仍有缺貨，先留試算價及狀態；核准與交期另等書面確認。",
      "factSummary": "需求。 同款咖啡機 10 台，標價每台 1,200 元；門市架上 3 台。\n\n授權。 門市折扣上限 5%；通路折扣 8% 須經理批，帳期 30 天，10 台起訂。\n\n規則。\n\n缺貨不得承諾具體到貨日；零售已結部分不計入十台起訂量；帳期與信用須先核後簽。 本題預設按標價，除非主管核准通路折扣。已結清零售數量不得併入通路門檻。需求、可交付數量、授信及交期承諾分欄寫，存貨未確認不填日期。通路報價須註明核准及可否出合約的條件。"
    },
    "tools": {
      "title": "先分清你賣的是這一筆，還是一段供貨",
      "summary": "一個簽字保的是錢貨兩清，一個簽字保的是帳期與交期兌現。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "現場授權與通路條件",
          "description": "把折扣、庫存、帳期與售後並排看。",
          "purposeHint": "兩份職缺都寫「有銷售經驗」，看不出誰能簽帳期時用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "上工前的核對頁",
          "description": "把折扣上限、獎金結構與帳期規則寫成面談問題。",
          "purposeHint": "準備做銷售，怕問不清獎金怎麼算時使用。",
          "ctaLabel": "開啟核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "說服與事務偏好自評",
          "description": "看你更願意在門市現場成交，還是更願意做長週期談判。",
          "purposeHint": "兩個方向都做過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "目標壓力與出差適應測驗",
          "description": "梳理你對月度目標、出差與回款壓力的接受度。",
          "purposeHint": "想轉通路業務，但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職檔案",
      "profileLinks": [
        {
          "label": "門市銷售人員",
          "href": "/zh-TW/career/jobs/retail-salespersons"
        },
        {
          "label": "一般商品批發業務",
          "href": "/zh-TW/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-code",
        "question": "兩職都偏企業型，平常工作有什麼差別？",
        "answer": "不是。同碼只說明兩者都靠說服與事務準確吃飯，代碼本身分不出差別。真正的差別在交易結構：一個當場結清，一個簽帳期與交期。選方向看你願意承擔的承諾期限，不看代碼。"
      },
      {
        "id": "promise-stock",
        "question": "缺貨時能不能先答應客人一個到貨日？",
        "answer": "不能給確定日期。到貨日取決於在途、排產與物流，門市或業務個人無法保證。可以說「預計幾天內確認」，並把確認時間寫清楚。承諾了卻交不出，賠的是信任和後面的單子。"
      },
      {
        "id": "two-orders",
        "question": "同一客戶能不能一部分走零售價、一部分走批發價？",
        "answer": "先看書面通路政策如何計入起訂量，再確認能否分單。按每張單寫清數量、售價、帳期與售後窗口。跨通路數量能否合計若未明定，先交權責人確認，再給正式報價。"
      },
      {
        "id": "pay",
        "question": "兩職薪資能比較嗎？",
        "answer": "在臺灣要先找對職類。職類別薪資調查依職類分列，本頁未取得對應這兩個職稱的職類數值，沒有兩筆可減的數字。美國那組是精確職業，中位 35,410 與 72,080 美元，全美職業中位數相差 36,670 美元；年化統計不能代替個別職缺的計薪時數及收入。\n\n同縣市同等級，先把保證有薪班數換算底薪。零售獎金查退貨，批發查入帳、折讓及帳期。定級看能否處理存貨、報價或續約的責任；單純輸入訂單或轉接，不等於獨立接單。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "兩職都沒有法定證照門檻。門市端看能不能當場講清商品、查準庫存、撐得住站店與排班；通路端看有沒有獨立跟過客戶與訂單，會不會算帳期與毛利。學歷不是決定項，能不能獨立負責一段客戶關係才是。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手什麼？",
        "answer": "能接手的是查詢與整理：查庫存與價格、產生報價草稿、整理客戶追蹤紀錄、提示補貨。不能接手的是承諾：折扣給多少、帳期批不批、到貨日能不能定，都要有授權的人決定。生成的話術還要依標價與廣告合規要求核過。"
      },
      {
        "id": "switch",
        "question": "兩職之間轉，要補什麼？",
        "answer": "從門市轉通路，要補帳期、合約與客戶經營，學會把「這一單」換成「這一年」；從通路轉門市，要補現場成交速度與排班節奏，學會把長談判壓縮成三句話。共通的是把商品講清楚。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "職類薪資原始表",
        "links": [
          {
            "label": "勞動部｜表3 全時受僱員工人數、薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "置於各行業合計、依職類分列；經常性薪資取民國 114 年 7 月，全年薪資所得取民國 113 年。"
          },
          {
            "label": "勞動部｜114 年職類別薪資調查說明",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/",
            "note": "調查範圍、全時受僱人員、經常性薪資與全年薪資所得定義。"
          }
        ]
      },
      {
        "id": "task-files",
        "title": "工作內容與興趣原始檔",
        "links": [
          {
            "label": "O*NET OnLine｜41-2031.00",
            "href": "https://www.onetonline.org/link/details/41-2031.00",
            "note": "直接面對顧客、比較商品、核庫存與價格、依門市授權處理售後。"
          },
          {
            "label": "O*NET OnLine｜41-4012.00",
            "href": "https://www.onetonline.org/link/details/41-4012.00",
            "note": "向企業客戶說明商品、數量與價格，協調供貨、訂單與售後。"
          },
          {
            "label": "O*NET 興趣類型原始檔（31.0）",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "兩職代碼同為 EC 的出處；同碼不作錄用標準。"
          }
        ]
      },
      {
        "id": "consumer-rules",
        "title": "標價與消費者保護依據",
        "links": [
          {
            "label": "全國法規資料庫｜消費者保護法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0170001",
            "note": "定型化契約、退換與廣告真實義務；門市承諾不得低於法定標準。"
          },
          {
            "label": "行政院消費者保護會",
            "href": "https://cpc.ey.gov.tw/",
            "note": "消費爭議處理與相關規範的查詢入口。"
          }
        ]
      },
      {
        "id": "us-wholesale-industry-row",
        "title": "美國非技術批發業務行業統計",
        "links": [
          {
            "label": "BLS｜批發與製造業銷售薪資",
            "href": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm#tab-5",
            "note": "Pay 的五個產業列；非技術與非科學產品職類。"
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
            "note": "表 3 全行業及表 9 批發／零售的「商店銷售及展售人員」及「工商業銷售代表」列。"
          }
        ]
      }
    ]
  }
];
