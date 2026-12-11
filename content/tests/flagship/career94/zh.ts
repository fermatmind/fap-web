import type { Career94FlagshipContent, FlagshipCard } from "../schema";

export const career94ZhTitle = "免费职业测试 94 题｜职业规划与工作方式｜费马测试";
export const career94ZhDescription = "约 12–15 分钟，免注册开答。交卷免费查看完整兴趣报告与初步职业候选，可用真实岗位的工作任务、工时和收入条件核对方向。";
const unlock = "有解锁报价时，中国大陆人民币标价为 ¥2.99，以结果页实时标价为准。自愿按次购买，无自动续费。";

const link = (label: string, href: string) => ({ label, href });
const field = (label: string, text: string) => ({ label, text });
const sample = link("查看完整公开样张", "/zh/reports/samples/career94");
const start = link("免费开始 94 题测试", "/zh/career/assessment/take");
const worksheet = link("打开职业探索工作表", "/zh/career/interest-worksheet");
const guide = link("职业探索指南", "/zh/articles/career-confusion-test-map");
const science = link("测评科学", "/zh/science");
const validity = link("信度与效度", "/zh/reliability-validity");
const itemDesign = link("题目设计说明", "/zh/item-design-notes");
const onet = link("O*NET 兴趣量表手册", "https://www.onetcenter.org/reports/IP_Manual.html");
const hoff = link("兴趣契合与工作满意度元分析", "https://www.sciencedirect.com/science/article/pii/S0001879120301287");
const nye = link("职业兴趣、表现与持续投入研究", "https://pubmed.ncbi.nlm.nih.gov/26168474/");
const fit = link("多层次工作契合研究", "https://doi.org/10.1111/j.1744-6570.2005.00672.x");
const tools = link("职业测评选型", "/zh/career/tests");
const holland = link("霍兰德 60 题", "/zh/tests/holland-career-interest-test-riasec");
const mbti = link("MBTI 16 型人格测试", "/zh/tests/mbti-personality-test-16-personality-types");
const bigFive = link("大五人格测试", "/zh/tests/big-five-personality-test-ocean-model");

function job(title: string, slug: string, interestCode: NonNullable<FlagshipCard["interestCode"]>, task: string, artifact: string, question: string) {
  return { title, interestCode, fields: [field("日常任务", task), field("试做产物", artifact), field("问从业者", question)], link: link("查看职业档案", `/zh/career/jobs/${slug}`) };
}

const jobs = [
  job("工业工程师", "industrial-engineers", ["C", "I", "R"], "画流程、找堵点，并看变更对产能和现场的影响。", "一张泳道图，圈一处瓶颈并写两条待验证假设。", "这岗位改善流程需要哪些班次跟线？"),
  job("运筹分析师", "operations-research-analysts", ["I", "C"], "明确人手、工时与排班限制后比较方案。", "一页 A/B 约束表，写清哪个方案在什么约束下失效。", "模型需要解释给哪些团队？谁作最后决定？"),
  job("物流专员", "logisticians", ["C", "E", "I"], "从到货与出库记录解释积压。", "用虚构三日数据写一张积压原因记录表。", "旺季日常工作和临时调度各占多少？"),
  job("数据科学家", "data-scientists", ["I", "C"], "定义验证指标、解释一个模型偏差。", "用公开小数据写一条指标定义、一种可能坏掉的情形。", "新人更多做验证、数据整理，还是报告汇报？"),
  job("技术写作者", "technical-writers", ["C", "A", "I"], "按公开接口行为核对一段操作流程。", "一段可复现的说明，包含前提、错误情形和回退写法。", "谁审核技术事实？怎样收集实际用户的失败反馈？"),
  job("人力资源专员", "human-resources-specialists", ["E", "C", "S"], "整理招聘交接，区分可访问记录和合规事项。", "一张虚构招聘流程清单，标出权限与交接人。", "实际岗位多少时间做协调、面试记录与日程安排？"),
  job("职业治疗师", "occupational-therapists", ["S", "I"], "读职业档案，观察日常活动与环境障碍。", "仅以虚构案例列三条活动观察项及环境待核项。", "常见记录和沟通分别花多少时间？当地入门要求在哪查？"),
  job("物理治疗师", "physical-therapists", ["S", "I", "R"], "读职业档案，整理动作、活动能力与目标观察维度。", "仅以虚构案例做一页观察字段表，不做治疗方案。", "该工作如何安排接诊、记录和团队交接？"),
];

const faq = [
  { question: "免费职业测试要注册吗？交卷能看什么？", answer: "可以免注册开答。免费查看六维兴趣分、三字代码或并列／分化提示、兴趣解读及初步职业候选。工作方式和条件的完整分项、约束核对及行动计划属于可选深度；有报价时，简中标准报价为 ¥2.99，实价以结果页为准，自愿按次、无自动续费。" },
  { question: "怎么测试自己适合什么工作？职业倾向分能代表工作能力吗？", answer: "先从结果挑两个愿意试的方向，再对照任务、班次与入门要求，做一次可留结果的小试。分数描述本次表达的活动与工作偏好。真实技能看课程、作品与任务表现，录用还要对照招聘方的具体门槛。" },
  { question: "选专业、校招或工作几年想转行，怎样用职业规划测试？", answer: "选专业比课程实作，校招比实际职责、交接与带教，转行先比可迁移的两项任务和现实底线。中学生可和老师或顾问一起核对课程与实践。测评帮你提出下一步问题，最终选择使用实际证据。" },
  { question: "Career94、霍兰德、MBTI 和大五人格怎么选？", answer: "只想先看活动兴趣，霍兰德 60 更直接。需要把兴趣、工作方式和现实条件带进具体决策时用 Career94。想讨论人格偏好和合作方式看 MBTI，想看连续人格维度与侧面拿大五对照。" },
  { question: "兴趣代码出现并列，或者六项都很接近怎么办？", answer: "把并列的两项各安排一次小试，别凭排序先删一个。六维总体标准差低于 10 时，简中报告给参考试做方向，暂缓个性化排序。两者都可用任务经历补证。" },
  { question: "工时、收入和工作方式会影响初步推荐岗位吗？", answer: "初步候选依据活动兴趣。工作方式、工作条件和当前处境用于后续对照岗位。排班和收入结构从具体岗位公告、招聘方及实际供职环境核对。" },
  { question: "职业测试准吗？结果会随时间变化吗？", answer: "结果适用于整理本次自述的偏好与条件。分差是题本内偏好差异，同一组题的相近分不能单独当作测量误差、常模或录用概率。实习、工作或生活条件有实质变化后，可以先核对旧结果再决定是否复测。" },
  { question: "中途退出能续答吗？免费报告怎么保存，作答会公开吗？", answer: "作答进度暂存当前标签页，同一标签页返回或刷新通常可续答，关闭标签页或换设备请勿依赖草稿。交卷后的免费结果在当前页显示，可截图或用浏览器打印。已解锁报告沿实际结果页的恢复方式查看。免注册交卷仍会把作答发往服务端计分；个人答案不会公开展示。" },
];

export const career94ZhFlagship = {
  locale: "zh",
  language: "zh-CN",
  brand: "费马职业测试",
  publisher: { name: "FermatMind / 费马测试", description: "提供用于自我理解、能力观察、职业方向与协作判断的结构化测评。" },
  breadcrumb: { home: link("首页", "/"), tests: link("测试", "/zh/tests") },
  title: career94ZhTitle,
  description: career94ZhDescription,
  hero: {
    breadcrumb: { home: link("首页", "/"), tests: link("测试", "/zh/tests"), label: "费马职业测试" },
    eyebrow: null,
    title: "免费职业测试：",
    subtitle: "测职业兴趣、工作方式和现实条件",
    subtitlePlacement: "inside",
    intro: "喜欢分析，却总被临时打断。该换职业，还是换一种工作安排？先找愿意反复做的任务，再核对工时、收入和工作方式。交卷免费看兴趣报告。",
    secondaryCta: sample,
    trustBadges: ["约 12–15 分钟", "无需注册", "完整兴趣报告免费"],
  },
  start,
  resume: "继续上次作答",
  sample,
  sampleLabels: ["现实型", "研究型", "艺术型", "社会型", "企业型", "常规型"],
  sampleCaption: "质量与流程分析约四年",
  samplePreview: { example: "虚构示例", tie: "并列", candidates: "初步候选方向" },
  toc: "本页导览",
  sections: "个章节",
  first: { progress: "第 1 题 / 共 94 题", hint: "凭直觉选择你有多喜欢这项活动，选完接着答下一题。" },
  swipe: "左右滑动查看全部列",
  closing: {
    title: "从一道题开始，挑一个值得核实的方向",
    subtitle: "94 道题，约 12–15 分钟。交卷后可免费查看六维兴趣分、三字代码、兴趣解读和初步职业候选。",
    trustBadges: ["无需注册", "完整兴趣报告免费", "深度报告可选按次购买"],
  },
  faq,
  chapters: [
    { variant: "resultShowcase", id: "career-results-title", title: "做完免费职业测试，能看到什么报告？", label: "报告内容",
      lead: "交卷即可看六维兴趣分、三字代码、并列或低分化提示、兴趣解读及初步候选。下面两栏用同一份虚构作答说明免费报告和可选深度各能帮你核对什么。",
      blocks: [
        { type: "sample", free: { title: "免费完整兴趣报告", text: "A 与 C 同为 50。可以分别做一张说明图和一份可复查的表，再看哪项更想接着做。" },
          deep: {
            title: "可选深度报告示例",
            style: { title: "工作方式 · 0–100", axes: [
              { axis: "method_discretion", label: "方法自主", ends: ["按既定方法", "自行决定方法"] },
              { axis: "task_switching", label: "任务切换", ends: ["长时间专注", "频繁切换"] },
            ] },
            conditions: { title: "工作条件与个人底线", axes: [
              { axis: "predictable_hours", label: "工时可预期" },
              { axis: "stable_income", label: "收入稳定" },
            ], constraint: "避开固定夜班" },
            plan: field("行动计划预览 · 第 5 天", "向招聘方核对班次及固定收入，记下答案再决定是否试做。"),
          } },
        { type: "links", items: [sample, link("七天验证计划", "#career-seven-days")] },
        { type: "note", title: "深度报告如何解锁", text: unlock },
      ],
    },
    { variant: "structure", id: "career-definition", title: "职业规划测试测什么？选专业、找工作和转行都能用吗？", label: "测评定义",
      lead: "以流程分析为例，愿不愿意查数据异常、做分析时是否需要整段专注、能不能接受临时改班，是三个不同的问题。94 道自评题把这些问题拆成四部分。",
      blocks: [
        { type: "modules", label: "94 道题的题量结构", items: [
          { count: 42, countLabel: "42 题", title: "活动兴趣", text: "愿反复查差异、找原因吗？答完可看到职业候选。" },
          { count: 20, countLabel: "20 题", title: "工作方式", text: "喜欢同时推进几件事，还是整段做完一件？用于核对任务安排。" },
          { count: 24, countLabel: "24 题", title: "工作条件", text: "排班能提前确定有多重要？用于列出优先向雇主查证的条件。" },
          { count: 8, countLabel: "8 题", title: "当前处境", badge: "背景题 · 不计分", text: "目前能否值固定夜班？记录阶段、经验与现实底线。" },
        ] },
        { type: "cards", columns: 2, items: [
          { title: "能用来做什么", text: "选出可试做的方向，把排班、协作和交付方式写成可问的问题。" },
          { title: "还需要核对什么", text: "用课程与作品核对技能，用招生、招聘或当地执业资料核对门槛。活动兴趣的理论依据见下方。" },
        ] },
        { type: "links", items: [link("看工作方式", "#career-matrix-title"), link("看框架来源", "#career-theory"), link("看真实计分", "#career-scoring")] },
      ],
    },
    { variant: "dimensionSpectrum", id: "career-matrix-title", title: "工作方式测试看哪 5 个维度？", label: "工作方式",
      lead: "同样是查流程异常，有人愿意边做边对齐，有人需要一段完整时间。想一想你做过的任务，再读下面五条工作模式光谱。",
      blocks: [
        { type: "spectra", scale: "虚构样张 · 0–100 题本量尺",
          items: [
            { title: "协作频率", axis: "coordination", ends: ["独立分段交付", "高频实时对齐"], text: "问团队：每周几次跨部门同步？" },
            { title: "方法自主", axis: "method_discretion", ends: ["按明确流程做", "自主选择做法"], text: "问团队：交付要求固定时，能否自选排查顺序？" },
            { title: "任务切换", axis: "task_switching", ends: ["整段专注", "多任务穿插"], text: "问团队：临时请求多常进入工作队列？" },
            { title: "对外沟通", axis: "external_contact", ends: ["对内后台支持", "频繁直面客户"], text: "问团队：外部会议与后台整理各占多少时间？" },
            { title: "身体活动", axis: "physical_activity", ends: ["固定工位", "多点现场活动"], text: "问团队：现场巡查与案头整理各占多少时间？" },
          ],
        },
        { type: "note", title: "50 怎么读", text: "50 是题本量尺的中点。回想两端各一次真实经历，看看哪种安排下更愿意重复这类任务。" },
        { type: "links", items: [link("先看具体任务", "#career-jobs"), link("核对同一职位的不同安排", "#sample-comparison")] },
      ],
    },
    { variant: "framework", id: "career-theory", title: "职业测评怎样把兴趣、工作方式和工作条件分开看？", label: "框架与来源", tone: "warm",
      lead: "RIASEC 用六类活动组织兴趣。费马题本进一步询问平时怎样做事、看重哪些条件、现在有哪些限制。只有兴趣参与初始候选。",
      blocks: [
        { type: "funnel", items: [
          { title: "兴趣", badge: "生成初步候选", text: "愿意查异常、找原因，先从经常出现这类任务的职业查起。" },
          { title: "工作方式", badge: "读者核对", text: "问是否频繁被打断、能否自主选择排查方式。" },
          { title: "工作条件和当前处境", badge: "读者核对", text: "向招聘方确认排班和收入结构，再判断有什么硬底线。" },
        ], sources: [
          { title: "兴趣框架", text: "O*NET 手册说明职业兴趣量表的来源与使用范围，其测量证据对应自身工具。", link: onet },
          { title: "费马题本", text: "工作方式、工作条件和当前处境独立解释，三者不与兴趣合为总分。", link: science },
          { title: "职业资料", text: "档案查任务和入门背景，公告与访谈核对具体团队的职责和条件。" },
        ] },
        { type: "links", items: [link("候选依据", "#career-scoring"), link("信效度和使用边界", "#career-evidence")] },
      ],
    },
    { variant: "comparisonCards", id: "career-tradeoffs", title: "职业测试结果怎么看？分数并列、工时和收入怎么取舍？", label: "结果解读",
      lead: "同一个 IRA 样张会遇到三类不同的决定。遇到并列可以各试一次，遇到硬限制先向雇主确认，遇到取舍先写自己的底线。",
      blocks: [
        { type: "cards", variant: "tradeoffs", columns: 3, items: [
          { chips: [{ label: "A 50", tone: "preference" }, { label: "C 50", tone: "preference" }], title: "兴趣并列，先保留两项", fields: [field("冲突", "同一份报表既可以画成说明图，也可以整理成复核表。"), field("核实", "两项各做一次，记下最想接着做的一步。"), field("手上产物", "一张说明图、一张可复核的表。")] },
          { chips: [{ label: "硬限制", tone: "constraint" }, { label: "固定夜班待查", tone: "constraint" }], title: "喜欢任务，先查班次", fields: [field("冲突", "愿做流程分析，但无法接受固定夜班。"), field("核实", "对比两则公告或两次招聘方答复，查班次、交接、旺季改班。"), field("手上产物", "三个排班问题，未查到的标为待问。")] },
          { chips: [{ label: "学习支持", tone: "preference" }, { label: "最低税后收入待算", tone: "constraint" }], title: "想学新技能，先算代价", fields: [field("冲突", "想要学习支持，也要守收入底线。"), field("核实", "填最低可接受税后收入和复核日，问带教以及固定与浮动收入。"), field("手上产物", "一张自己的底线卡和可支撑月数。")] },
        ] },
        { type: "links", items: [sample, worksheet, link("把问题带入岗位比较", "#sample-comparison")] },
      ],
    },
    { variant: "showcaseGrid", id: "career-jobs", title: "职业测试推荐方向怎么验证？先试做这 8 类岗位任务", label: "真实职业任务",
      lead: "把职业名称换成每天要交付的东西。本周挑两张卡，用公开或虚构材料做小样，记下做顺了什么，再问从业者工作中真实发生的情形。徽章是对应职业档案的 RIASEC 活动线索。",
      blocks: [
        { type: "cards", variant: "jobs", columns: 4, items: jobs },
        { type: "links", items: [worksheet, link("比较岗位的工作日常", "#sample-comparison"), link("工业工程师兴趣代码来源 · O*NET", "https://www.onetonline.org/link/summary/17-2112.00#Interests")] },
      ],
    },
    { variant: "scoring", id: "career-scoring", title: "94 题职业测试怎么计分，岗位候选怎么排序？", label: "计分方法", tone: "warm",
      lead: "42 道活动兴趣题生成初步候选。20 道工作方式、24 道工作条件和 8 道当前处境题用于后续核对，均不参与初始岗位排序。",
      blocks: [
        { type: "formula", title: "算一次「选择工作方法的自由度」", formula: "轴分 = 25 ×（有效均值 − 1）", direct: "正向题", reverse: "反向题", mean: "有效均值", unit: "轴分" },
        { type: "cards", columns: 2, items: [
          { title: "多少答案才够计分？", text: "活动兴趣每轴 7 题至少 6 题有效。工作方式和条件每轴 4 题至少 3 题有效。选 3 计入，跳过或不确定不计。当前处境原样保留，轴分依未舍入均值计算并保留 4 位小数。" },
          { title: "怎样生成初步候选？", text: "简中首轮按六维活动兴趣的顺位与分值结合岗位资料排序，并兼顾场景差异。缺少有效轴分时走数据保护；六维总体标准差低于 10 时，先给参考试做方向。深度报告有单独的画像规则。" },
        ] },
        { type: "cards", columns: 3, items: [
          { badge: "339", title: "简中精选岗位", text: "用于本地候选。" },
          { badge: "743", title: "兴趣资料库向量", text: "用于职业兴趣资料库。" },
          { badge: "1,046", title: "公开职业档案", text: "用于查日常任务与入门资料。" },
        ] },
        { type: "links", items: [link("看并列案例", "#career-tradeoffs"), link("看分差边界", "#career-evidence")] },
      ],
    },
    { variant: "stageComparison", id: "career-scenario-title", title: "选专业、校招选岗、工作几年想转行，怎么用职业规划测试？", label: "使用场景",
      lead: "同一套 IRA 兴趣（A/C 并列）都指向查异常、改流程。校招和在职转行时，兴趣分保持相同，选择机会时的现实权重会变。",
      blocks: [
        { type: "cards", variant: "darkAccent", columns: 2, title: "同一套 IRA 兴趣，不同职业阶段的优先项",
          items: [
            { title: "校招 / 初入职场", badge: "优先积累技能",
              fields: [field("看重什么", "学习支持、带教频率、能反复练习的任务。"), field("实际怎么选", "对照两份岗位任务，问清前 90 天独立交付什么、谁会给反馈。"), field("拿一份证据", "找一段有明确反馈的实习或课程项目，核对自己确实愿意接着练。")] },
            { title: "工作 3–5 年转行", badge: "先守收入和工时底线",
              fields: [field("看重什么", "固定收入能覆盖基本支出，工时和排班可预期。"), field("实际怎么选", "先写最低税后收入和能接受的排班，再比较哪些机会用得上已有经验。"), field("拿一份证据", "列出两项可迁移技能，用一次短期试做核对新岗位的真实要求。")] },
          ],
        },
        { type: "note", title: "选专业时先试课程任务", text: "比较两份课程实作，找出最想重复的任务，再向学校核对先修课和入学条件。已有实习或工作经历后，可以带着新证据重看原先的选择。" },
        { type: "links", items: [guide, worksheet, link("继续比较岗位", "#sample-comparison")] },
      ],
    },
    { variant: "toolsCompare", id: "sample-comparison", title: "推荐的职业真的适合我吗？怎么核对岗位、怎么选测评？", label: "职业与工具对照",
      lead: "想试以前先查任务，卡在排班就问雇主，涉及准入去查当地资料。把这三件事分别问清，才能看出同名职位和相近职业的实际差异。",
      blocks: [
        { type: "cards", variant: "compare", columns: 2, title: "同叫流程分析专员，两份工作怎么核对？", caption: "以下均为模拟职缺。",
          items: [
            { title: "靠线持续改善", fields: [field("交付", "记录停线原因，跟踪一次改善前后的现场变化。"), field("协作", "和班组交接异常，与工程同事确认试行。"), field("问实际工时", "跟线要覆盖哪些班次？停线后谁要及时到场？")] },
            { title: "团队内汇总分析", fields: [field("交付", "校对运营指标，写一份周度差异报告。"), field("协作", "向各组追数据，由主管审核口径和结论。"), field("问实际工时", "周报截止前多久锁数？临时改口径怎么排期？")] },
          ],
        },
        { type: "cards", variant: "compare", columns: 2, title: "职业治疗师与物理治疗师，重点任务哪里不同？",
          caption: "课程、培训和资格按当地法规与招聘要求核对。",
          items: [
            { title: "职业治疗师", fields: [field("主要关注", "日常活动参与和环境障碍。"), field("常见任务", "了解在穿衣、课堂或工作等活动中遇到的困难，记录环境因素。"), field("向岗位核对", "常见服务场景是什么？观察记录与家属沟通各占多少时间？")], link: jobs[6].link },
            { title: "物理治疗师", fields: [field("主要关注", "动作、身体功能与活动能力。"), field("常见任务", "记录行走或移动能力的变化，沟通活动目标。"), field("向岗位核对", "接诊、功能记录和团队交接怎样分配？")], link: jobs[7].link },
          ],
        },
        { type: "links", items: [link("阅读职业治疗师和物理治疗师的完整对照", "/zh/career-compare/occupational-therapists-vs-physical-therapists")] },
        { type: "table", title: "四种测评分别回答什么", columns: ["工具", "能回答的问题", "下一步"], rows: [
          ["费马职业测试（94 题）", "怎样把兴趣、方式与现实条件带进当前选择？", link("看四部分各测什么", "#career-definition")],
          [holland, "我愿意投入哪些活动？", "先挑两种任务各试一次"],
          [mbti, "怎样描述沟通、决策和合作偏好？", "回想一次团队合作"],
          [bigFive, "人格五个连续特质有哪些倾向？", "结合具体经历看不同维度"],
        ] },
        { type: "links", items: [tools] },
      ],
    },
    { variant: "steps", id: "career-start", title: "免费职业测试怎么开始？需要注册吗？", label: "作答流程", tone: "dark",
      lead: "无需注册，约 12–15 分钟。按你平时的偏好作答，遇到确实没把握的问题可以跳过。",
      blocks: [
        { type: "cards", variant: "steps", columns: 4, items: [
          { title: "开始", text: "点首题，或进入完整作答页。" },
          { title: "继续", text: "同一标签页返回或刷新可续答。" },
          { title: "交卷", text: "不确定可跳过，提交后进入结果。" },
          { title: "查看", text: "打开免费兴趣报告，按需查看深度入口。" },
        ] },
        { type: "start" },
      ],
    },
    { variant: "evidenceBoundary", id: "career-evidence", title: "在线职业性格测试准吗？工作方式分数能说明什么？", label: "证据与边界",
      lead: "信度看结果的一致性，效度看证据能否支持特定用途。题本和计分可复核。外部 RIASEC 文献用于理解兴趣框架，Career94 目前没有公开的人群常模。这里的分数用于整理本次作答的偏好。",
      blocks: [
        { type: "cards", variant: "evidence", columns: 2, items: [
          { title: "能帮助判断什么", badge: "IRA 虚构样张 · I 100 / R 75",
            fields: [field("读分数", "同一次虚构作答中，两种兴趣的分差为 25，说明这次自述的偏好强度不同。"), field("列问题", "更愿意分析原因，还是多做一次实际验证？做事方式和工作条件哪一项最值得核对？"), field("拿证据", "查一则岗位公告，做一份小样，向从业者问实际班次和交付。")] },
          { title: "不能代替什么", badge: "岗位门槛另查",
            fields: [field("能力与准入", "课程、作品、技能考核、招聘要求、学校或执业规则各有自己的判断依据。"), field("精度", "分差无法单独估计测量误差，也不代表常模百分位、录用概率或医学诊断。"), field("找人核对", "涉及选专业或高成本转行时，可带真实材料请老师或职业顾问讨论。")] },
        ] },
        { type: "links", items: [science, validity, itemDesign, onet, hoff, link("复算一个轴分", "#career-scoring"), link("做一次七天验证", "#career-seven-days")] },
      ],
    },
    { variant: "actionPlan", id: "career-seven-days", title: "职业匹配能预测工作满意度吗？测后七天怎么验证方向？", label: "七天验证",
      lead: "工作满意度还取决于团队、管理与实际条件。拿测评结果提出一个问题，再用公告、试做和访谈核实，比只看一个匹配分更接近真实工作。",
      blocks: [
        { type: "cards", columns: 2, items: [
          { title: "兴趣契合与满意度", badge: "105 项研究 · 39,602 人", text: "Hoff 等发现兴趣契合与整体工作满意度有小幅群体关联（ρ 约 0.19）。", link: hoff },
          { title: "任务兴趣与工作表现", text: "另有研究讨论兴趣与表现、持续投入的关联。群体关联无法单独预测个人满意度、业绩或倦怠。", link: nye },
        ] },
        { type: "cards", variant: "days", columns: 4, title: "七天试做，以运筹分析和工业工程为例",
          items: [
            { badge: "第 1–2 天", title: "找岗位", fields: [field("任务", "各找一份岗位公告。"), field("交付", "摘两项重复任务和一项工时。"), field("通过条件", "能回到公告核对。")] },
            { badge: "第 3–4 天", title: "做小样", fields: [field("任务", "用虚构交接数据做 20 分钟排班瓶颈题。"), field("交付", "一张约束表和一条改进建议。"), field("通过条件", "别人能按表复核。")] },
            { badge: "第 5 天", title: "问从业者", fields: [field("任务", "用 15 分钟问交付、入门、夜班与新人评价。"), field("交付", "记录答复和出处。"), field("通过条件", "能分清岗位事实和个人感受。")] },
            { badge: "第 6–7 天", title: "作决定", fields: [field("任务", "记下愿不愿再做、是否踩线、还缺什么。"), field("交付", "保留一个方向再试、换团队或暂停。"), field("通过条件", "至少有公告和访谈各一条可核事实。")] },
          ],
        },
        { type: "cards", variant: "workshop", columns: 1, items: [
          { title: "带一页材料去和老师或顾问讨论", fields: [field("我愿意重复的任务与做事方式", "把一次试做的产物和你偏好的安排放在一起。"), field("岗位证据与现实底线", "抄一条公告与一条访谈答复，标出已确认的班次或收入条件。"), field("还悬着的一个问题", "写下下一次访谈要核对的具体安排。")] },
        ] },
        { type: "links", items: [worksheet, sample, guide, fit] },
      ],
    },
    { variant: "faq", id: "assessment-faq", title: "免费职业测试常见问题", label: "常见问题",
      lead: "开答前可以先确认报告权益、分数用法和保存方式。",
      blocks: [],
    },
  ],
} satisfies Career94FlagshipContent;
