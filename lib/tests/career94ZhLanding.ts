import type { Career94FlagshipContent } from "./career94Flagship";

export const career94ZhTitle = "免费职业测试 94 题｜职业规划与工作方式｜费马测试";
export const career94ZhDescription = "约 12–15 分钟，免注册开答。交卷免费查看完整兴趣报告与初步职业候选，可用真实岗位的工作任务、工时和收入条件核对方向。";

export const career94ZhModules = [
  {
    name: "活动兴趣",
    details: "42 题 · 6 轴 · 每轴 7 题",
    guidance: "凭直觉选你愿不愿意反复做某类日常活动，先不用考虑自己会不会。",
    axes: ["R 现实型", "I 研究型", "A 艺术型", "S 社会型", "E 企业型", "C 常规型"],
  },
  {
    name: "工作方式",
    details: "20 题 · 5 轴 · 每轴 4 题",
    guidance: "两种工作节奏都合理，选长期做下来更顺手的一端。",
    axes: ["过程中的协作频率", "选择工作方法的自由度", "任务切换频率", "对外沟通频率", "工作中的身体活动"],
  },
  {
    name: "看重的工作条件",
    details: "24 题 · 6 轴 · 每轴 4 题",
    guidance: "想想不同回报和工作环境对你现在有多重要。你可以同时看重好几项。",
    axes: ["工时可预期性", "学习支持", "收入稳定性", "看得见的工作成效", "清晰的晋升路径", "地点灵活性"],
  },
  {
    name: "当前处境",
    details: "8 题 · 分类背景 · 不计分",
    guidance: "勾选眼下的阶段、能投入的时间与夜班、出差底线。这部分原样保留，不打分。",
    axes: ["职业阶段", "工作经验时长", "教育程度", "探索目标", "可投入再培训的时间", "想延续的实际经验", "能否接受固定夜班", "能否接受频繁过夜出差"],
  },
] as const;

export const career94ZhUnlockTerms = "有解锁报价时，中国大陆人民币标价为 ¥2.99，以结果页实时标价为准。";

export const career94ZhFaq = [
  {
    question: "怎么测试自己适合什么工作？",
    answer: "如果你在考虑转行测试或职业倾向测试，先找出两种想进一步了解的活动和两个职业候选。再用两岗对比查日常任务、工作方式及现实条件，把档案里查不到的要求记为待核实。最后用职业探索工作表记录一次小试做，写下喜欢的任务、卡住的地方，以及下一步要问招聘方的问题。",
  },
  {
    question: "94 题职业测试免费能看到什么？深度报告包含什么？",
    answer: "免注册交卷可免费查看六维兴趣分、霍兰德三字代码、基础兴趣解读和初步职业候选；近分或兴趣分化度较低时会给相应提示。可选深度报告展开个人工作方式与条件分项、固定夜班与频繁过夜出差的约束核对提示，以及行动计划。具备可比较候选时，还可在报告中核对首推两岗的日常任务、工作方式和现实条件。不强制注册、不绑手机号、不锁核心基础结果。自愿按次解锁，无自动续费。" + career94ZhUnlockTerms,
  },
  {
    question: "94 题职业测试和霍兰德 60 题有什么区别，该怎么选？",
    answer: "霍兰德 60 题约 8 分钟，适合先了解六类职业兴趣。Career94 约 12–15 分钟，适合带着选专业、校招或转行的问题核对工作方式、条件与处境。想理解沟通与决策偏好，可以看 MBTI；想了解人格五个连续维度，可以看大五。选专业时，可请学校老师或职业顾问一起核对课程任务与入门要求。",
  },
  {
    question: "结果里的“工作方式”和“工作条件”会影响推荐岗位排序吗？",
    answer: "不会。候选岗位按六维活动兴趣向量的形状相似度排序。工作方式、看重的工作条件和当前处境用于后续核对，不参与岗位排序，也不与兴趣合成总分。",
  },
  {
    question: "为什么有时系统会提示“兴趣分化度较低”而不直接硬排岗位？",
    answer: "当六维兴趣分的标准差低于 10（SD < 10），各方向在本次作答中比较接近。出现并列时，可以保留并列方向各做一次任务。兴趣分化度较低时，简中推荐会给出两条默认试做路线，方便你先收集实际体验，再决定优先探索哪个方向。",
  },
  {
    question: "测试里的 0–100 分代表我的能力高低或录取概率吗？",
    answer: "不代表。0–100 是本题本的内部换算分，反映你在本次作答中对活动、工作方式或条件的偏好。它不是能力成绩、录取概率或人口常模百分位。",
  },
  {
    question: "职业测试准不准？结果会随时间变化吗？",
    answer: "自评测评反映的是你现阶段的兴趣偏好、工作方式倾向与现实约束，不是一锤定音的算命，也不代表能力诊断或录用预测。随着你的工作经验、技能积累或生活条件发生变化，结果也会随之调整；建议把结果当作当前阶段的筛选假设，用来挑出 2 个方向去职业档案、C1 两岗对比和真实岗位信息中做进一步核实。",
  },
  {
    question: "免注册测试后结果怎么保存？中途退出或隐私怎么处理？",
    answer: "作答进度暂存在当前浏览器标签页。同一标签页切回或刷新通常可以继续，关闭标签页、退出浏览器或换设备后，请勿依赖草稿恢复。免费结果交卷后在当前页显示，不会自动生成账号记录或专属链接，建议当场截图或用浏览器打印留存。已解锁的报告可用原购买浏览器，或登录保存该结果的账户，从专属结果页查看，也可打印或另存 PDF。免注册交卷会把作答发送给服务端计分，但不会创建保存结果。当前处境不计分，用于解释结果与提醒核对岗位底线；选择保存或购买时，报告会保留与本次结果有关的信息，个人作答不会公开展示。",
  },
];

const job = (label: string, slug: string) => ({ label, href: `/zh/career/jobs/${slug}` });
const sample = { label: "查看完整公开样张", href: "/zh/reports/samples/career94" };
const worksheet = { label: "打开职业探索工作表", href: "/zh/career/interest-worksheet" };
const comparison = { label: "查看职业治疗师与物理治疗师对比", href: "/zh/career-compare/occupational-therapists-vs-physical-therapists" };
const starts = { label: "免费开始 94 题测试", href: "/zh/career/assessment/take" };

export const career94ZhFlagship = {
  locale: "zh",
  language: "zh-CN",
  brand: "费马职业测试",
  publisher: { name: "FermatMind / 费马测试", description: "提供用于自我理解、能力观察、职业方向与协作判断的结构化测评。" },
  breadcrumb: { home: { label: "首页", href: "/" }, tests: { label: "测试", href: "/zh/tests" } },
  title: career94ZhTitle,
  description: career94ZhDescription,
  heading: ["免费职业测试：", "测职业兴趣、", "工作方式和现实条件"],
  eyebrow: "94 题 · 约 12–15 分钟",
  intro: "我适合什么工作？先找出愿意反复做的任务，再用工作方式、工时和收入底线筛选机会。适合选专业、校招选岗，或工作几年后重新考虑方向。",
  promises: ["免注册", "完整兴趣报告免费", "深度报告可选按次购买"],
  start: starts,
  resume: "继续上次作答",
  sample,
  sampleLabels: ["现实型", "研究型", "艺术型", "社会型", "企业型", "常规型"],
  sampleCodeNote: "A/C 并列 · 0–100",
  sampleCaption: "虚构案例 · 从事质量与流程分析约四年",
  toc: "本页导览",
  samplePreview: {
    title: "职业兴趣报告", example: "虚构示例", tabs: ["六维兴趣", "并列解读", "岗位试做"],
    code: "前三兴趣代码", tie: "并列提示", score: "六维兴趣分数（0–100）",
    reading: "研究型 I 最高，现实型 R 次之，艺术型 A 与常规型 C 并列。可以先试分析和流程改善，再比较哪类产出更愿意重复。",
    action: "各找一份运筹分析与工业工程的职位说明，记录它们的日常任务与排班条件。",
    tip: "下一步试做",
  },
  tradeoffLabels: { hours: "工时可预期", income: "收入稳定", learning: "学习支持" },
  labels: { sections: "个章节", retakeCaption: "两栏重复显示同一套虚构分数，便于用同一量尺复核。案例没有第二次作答。", scoreGap: "相差 25 分", scoringSteps: [
    { title: "选活动喜欢程度", text: "明确选中间档 3 计入，不确定可跳过。", link: { href: "#career-start", label: "查看作答流程" } },
    { title: "校正反向题并计算均值", text: "反向题按 6 减原答；兴趣每轴至少 6/7，方式与条件每轴至少 3/4。", link: { href: "#career-scoring-1-title", label: "看反向计分算例" } },
    { title: "换算成报告分", text: "兴趣、方式和条件各轴独立换算成 0–100 分。", link: { href: "#career-tradeoffs", label: "看并列分数怎么读" } },
  ] },
  first: { progress: "第 1 题 / 共 94 题", hint: "凭直觉选择你有多喜欢这项活动，选完接着答下一题。" },
  swipe: { cards: "左右滑动查看更多", table: "左右滑动查看全部列" },
  closing: "先答一题，找到值得验证的方向",
  editorial: {
    team: "编制与审校：费马测试测评编辑部（FermatMind）",
    version: "题本 career_v1 · 评分 career_profile_v1",
    reviewed: "2026-12",
    links: [
      { label: "测评科学", href: "/zh/science" },
      { label: "信效度说明", href: "/zh/reliability-validity" },
      { label: "题项设计说明", href: "/zh/item-design-notes" },
    ],
  },
  chapters: [
    { id: "career-results-title", title: "交卷免费能看到哪些结果？", label: "报告内容", lead: "交卷免费查看完整兴趣报告，包括六维分数、三字代码或并列提示、兴趣解读和初步候选。先选一项愿意试做的任务，再用真实岗位信息核对。", blocks: [
      { type: "sample", title: "IRA 兴趣报告样张", checklist: [
        "看六类活动的分数和并列提示，确定先试哪一类任务。",
        "从初步职业候选中挑两个，比较真实日常、工作方式和入门要求。",
        "可选深度报告展开工作方式、工作条件、约束核对、两岗比较及行动计划。自愿按次解锁，无自动续费。" + career94ZhUnlockTerms,
      ] },
    ] },
    { id: "career-definition", title: "职业规划测试测什么？", label: "测评定义", lead: "Career94 用四部分整理同一个决策：我愿意做什么，平时怎样做更顺手，看重哪些回报与环境，以及目前有哪些限制。", blocks: [
      { type: "rail", layout: "timeline", title: "94 题的四部分", items: career94ZhModules.map(module => ({ title: module.name, text: module.guidance, note: module.details })), note: "前三部分分别呈现分数，当前处境用作解释和核对。" },
      { type: "cards", columns: 2, tone: "scope", items: [
        { title: "能梳理的线索", text: "用具体工作活动记录偏好，再把兴趣、工作方式和现实条件分开核对。" },
        { title: "另行核实的事实", text: "技能、专业资格和录用要求，分别看课程和实作、当地规则以及招聘公告。" },
      ] },
    ] },
    { id: "career-matrix-title", title: "你偏好怎样的工作方式？", label: "工作方式", lead: "这里的职业性格指你在工作中的偏好。找一个做过的任务，用下面五个问题回想哪种安排更容易长期维持。", blocks: [
      { type: "cards", columns: 3, tone: "matrix", items: [
        { title: "协作频率", text: "做一项交付时，记录你希望独立完成的环节，以及需要队友共同讨论的环节。" },
        { title: "方法自主", text: "用模板和自选工具分别做一小段相似工作，比较返工与投入感。" },
        { title: "任务切换", text: "比较一段连续分析和一段被多个请求打断的工作，记录哪种节奏更顺手。" },
        { title: "对外接触", text: "分别试着写内部说明和向别人解释同一份结果，观察你愿意重复什么。" },
        { title: "身体活动", text: "比较分析记录和去现场观察流程时的感受，核对岗位中两者各占多少。" },
        { title: "把偏好放回任务", text: "用真实工作任务验证这些线索。同名岗位在不同团队可能安排不同。", link: { label: "看八个岗位的日常任务", href: "#career-jobs" } },
      ] },
    ] },
    { id: "career-theory", title: "这四部分分别依据什么？", label: "框架与来源", tone: "warm", lead: "活动兴趣用 RIASEC 六类组织。工作方式、工作条件与当前处境来自费马题本自己的结构，职业档案用于核对具体岗位事实。", blocks: [
      { type: "theory", title: "用共同的语言理解活动偏好",
        left: { title: "个人愿意做的活动", text: "以实际任务为单位，记录对六类活动的兴趣。" },
        right: { title: "职业环境里的活动", text: "用职业档案理解常见任务，再向用人单位核对具体工作。" } },
      { type: "table", layout: "science", title: "框架、资料与生涯决策", columns: ["来源", "用来回答什么", "如何核对"], rows: [
        ["RIASEC 兴趣模型", "现实 R、研究 I、艺术 A、社会 S、企业 E、常规 C 六类活动兴趣", { label: "O*NET 兴趣量表技术手册", href: "https://www.onetcenter.org/reports/IP_Manual.html" }],
        ["Career94 题本", "六类活动兴趣、五项方式、六项条件和八题处境", "O*NET 的研究证据针对其量表，Career94 用自己的题目和计分规则。"],
        ["职业档案与岗位材料", "行业常见任务、入门方向与实际团队安排", "岗位档案用于查职业，排班与收入要看地区、雇主和合同。"],
      ] },
    ] },
    { id: "career-tradeoffs", title: "怎样读并列分数、看清岗位取舍？", label: "结果解读", lead: "样张的第三位 A 和 C 都是 50。代码按题本固定的同分顺序写 IRA，报告保留 A/C 并列。再用实际任务和条件缩小选项。", blocks: [
      { type: "cards", columns: 3, tone: "tradeoffs", items: [
        { title: "A 50 / C 50 · 都试一次", text: "为同一个分析结果做一张说明图，再做一份可复查表。记录更愿意重复哪种工作，两种都喜欢也可以同时保留。" },
        { title: "喜欢流程改善 · 核实夜班", text: "选两份工业工程岗位公告，划出交接、轮班、旺季措辞，再问招聘方这类班次是否固定、如何轮换。" },
        { title: "想学新技能 · 守住收入", text: "写出自己可接受的最低税后收入、可投入月数和复核日期，问清带教如何落实。" },
      ] },
    ] },
    { id: "career-jobs", title: "哪些职业日常任务值得试做？", label: "真实职业任务", lead: "先从下面八项工作任务中挑两项。每项留一份可复查的小产出，再打开职业档案核对它在真实工作中如何出现。", blocks: [
      { type: "cards", columns: 4, tone: "jobs", items: [
        { title: "工业工程师", text: "画出一个交接流程，圈出瓶颈和一处可能影响产能的改动。", link: job("工业工程师档案", "industrial-engineers") },
        { title: "运筹分析师", text: "列出排班的人手和时段约束，比较两种安排。", link: job("运筹分析师档案", "operations-research-analysts") },
        { title: "物流专员", text: "用一张到货和出库表，解释一个品项为什么积压。", link: job("物流专员档案", "logisticians") },
        { title: "数据科学家", text: "给一份公开样例数据定一个验证指标，解释一种可能的模型偏差。", link: job("数据科学家档案", "data-scientists") },
        { title: "技术写作者", text: "沿一份公开接口说明走一遍流程，记录一处读者可能做错的步骤。", link: job("技术写作者档案", "technical-writers") },
        { title: "人力资源专员", text: "做一页招聘交接清单，标明需要授权访问的记录。", link: job("人力资源专员档案", "human-resources-specialists") },
        { title: "职业治疗师", text: "读档案，列出日常活动和环境障碍的观察清单。", link: job("职业治疗师档案", "occupational-therapists") },
        { title: "物理治疗师", text: "读档案，列出动作、活动能力和康复目标的观察清单。", link: job("物理治疗师档案", "physical-therapists") },
      ] },
    ] },
    { id: "career-scoring", title: "94 题如何计分？", label: "计分方法", tone: "warm", lead: "初步职业候选由 42 道活动兴趣题生成。20 道工作方式、24 道工作条件和 8 道当前处境均不参与初始岗位排序。", blocks: [
      { type: "formula", title: "每一轴独立换算", formula: "轴分 = 25 ×（有效作答平均值 − 1）", scale: { label: "题本内刻度", points: [{ value: 0, label: "均值 1 对应" }, { value: 75, label: "均值 4 对应" }, { value: 100, label: "均值 5 对应" }] }, text: "正向题答 4，计 4。反向题原答 2，按 6 − 2 计 4。四题校正后为 4 / 4 / 3 / 5，平均为 4，轴分为 75。换算保留四位小数。" },
      { type: "table", layout: "scoring", title: "原始作答如何进入计分", columns: ["作答", "计分值", "在轴分中的处理"], rows: [
        ["正向题选 4", "4", "计入有效均值"],
        ["反向题选 2", "4", "先反向换算，随后计入均值"],
        ["明确选中间档 3", "3", "参与均值"],
        ["不确定或跳过", "无", "不计入均值"],
      ] },
      { type: "cards", columns: 2, tone: "pool", items: [
        { title: "最低有效作答", text: "兴趣每轴至少 6/7 题，方式和条件每轴至少 3/4 题。有效作答不足时该轴不出分。处境保留分类答案。" },
        { title: "三个资料口径", text: "简中 339 个精选岗位用于结果筛选，743 个向量职业用于兴趣匹配资料，1,046 份公开职业档案用于查岗位。" },
      ] },
    ] },
    { id: "career-scenario-title", title: "选专业、校招选岗、转行怎么用？", label: "使用场景", lead: "先写下一个实际要做的选择。把测评里最值得追问的信号，变成这周就能收集的材料。", blocks: [
      { type: "cards", columns: 3, items: [
        { title: "选专业", text: "找两个专业的课程表和项目作业，各做一个小任务，再问学长学姐平时交付什么。青少年可结合老师或顾问的意见核对课程和升学要求。" },
        { title: "校招选岗", text: "找两份应届岗位的招聘公告，对照新人前几个月交什么成果、谁带教、怎么考核。把不清楚的职责带进面试。" },
        { title: "工作 3–5 年后转行", text: "列出两项可迁移的任务、能投入的学习时间和收入底线。先判断想换工作内容还是团队环境，再用一个小项目测试方向。" },
      ] },
      { type: "cards", columns: 2, tone: "life", items: [
        { title: "行动前 · 留一份快照", text: "写下当时最想重复的任务、最看重的工作条件和一条现实底线。" },
        { title: "行动后 · 核对实际变化", text: "用新做过的项目、岗位公告和访谈复核同三项。新的经验或工作条件变化时，可以复测看看偏好是否改变。" },
      ] },
      { type: "links", items: [{ label: "职业指南", href: "/zh/career/guides" }, { label: "还不知道适合什么工作？看职业探索决策指南", href: "/zh/articles/career-confusion-test-map" }] },
    ] },
    { id: "sample-comparison", title: "如何比较两种工作、选合适的测评？", label: "职业与工具对照", lead: "先比日常任务，再看从哪里入门，最后问到团队的真实接诊、排班和记录安排。该顺序也适用于比较两个同名职位。", blocks: [
      { type: "rail", title: "岗位比较的三个问题", layout: "decision", items: [
        { title: "01 · 平时交付什么？", text: "从两份公告各摘两种经常出现的任务。" },
        { title: "02 · 怎样入门？", text: "核对当地资格、教育路径和招聘单位的条件。" },
        { title: "03 · 这家怎么排班？", text: "把交接、值班与记录分工拿到面试中核实。" },
      ] },
      { type: "table", layout: "career", title: "同一个职位，两种团队安排示例", columns: ["核对项", "团队甲", "团队乙"], rows: [
        ["工作重点", "集中做分析与定期复盘", "除分析外，经常临时对接现场排程"],
        ["工时", "问高峰期是否延长交付时段", "问现场交接班次与轮值频率"],
      ] },
      { type: "table", layout: "career", title: "职业治疗师与物理治疗师", columns: ["核对项", "职业治疗师", "物理治疗师"], rows: [
        ["常见任务", "围绕日常活动能力，观察任务和环境障碍，考虑活动或环境调整。", "围绕动作和活动能力，观察功能限制并规划训练与康复目标。"],
        ["教育和资格", "查此地职业治疗教育与执业要求。", "查此地物理治疗教育与执业要求。"],
        ["问用人单位", "如何安排活动评估、家属沟通与记录？", "接诊时段、功能评估和治疗记录怎样安排？"],
      ] },
      { type: "links", items: [comparison] },
      { type: "table", layout: "tools", title: "四种测评各适合回答什么？", columns: ["测评", "适合问的问题", "结果的用法"], rows: [
        ["Career94", "我愿意做什么工作，能接受哪些条件？", "先用兴趣挑候选，再核对方式、条件和处境。"],
        [{ label: "霍兰德职业兴趣测试", href: "/zh/tests/holland-career-interest-test-riasec" }, "我更喜欢哪些活动？", "用六类兴趣和三字代码展开探索。"],
        [{ label: "MBTI 16 型人格测试", href: "/zh/tests/mbti-personality-test-16-personality-types" }, "我习惯如何获取信息、决策和沟通？", "观察人格偏好及协作习惯。"],
        [{ label: "大五人格测试", href: "/zh/tests/big-five-personality-test-ocean-model" }, "我的五个人格特质各在什么位置？", "阅读连续的特质维度和侧面。"],
      ] },
      { type: "links", items: [{ label: "职业测评选型：了解职业价值观和职业锚", href: "/zh/career/tests" }] },
    ] },
    { id: "career-start", title: "如何免费开始和完成职业测试？", label: "作答流程", tone: "dark", lead: "可以直接选首题，也可以进完整作答页。约 12–15 分钟，电脑和手机均可答。", blocks: [
      { type: "cards", columns: 4, tone: "steps", items: [
        { title: "开始", text: "凭直觉选择你对真实活动的喜好。" },
        { title: "继续", text: "从同一标签页返回或刷新时，通常会恢复进度。" },
        { title: "交卷", text: "核对漏答；不确定时可以选跳过。" },
        { title: "查看", text: "交卷后直接打开免费完整兴趣报告。" },
      ] },
      { type: "start" },
    ] },
    { id: "career-evidence", title: "结果能用来判断什么？", label: "证据与边界", lead: "把分数当作当前偏好的线索。它可以帮你选出两个值得核实的方向，也可以指出在面试前该询问哪些条件。", blocks: [
      { type: "scale", title: "样张里的分差", label: "0–100 题本内刻度", points: [{ value: 50, label: "A/C 并列" }, { value: 75, label: "现实型 R" }], text: "相差 25 分指向活动偏好强度的差异。现有题本口径未把这个差值用作测量误差、能力差或录取概率。" },
      { type: "cards", columns: 2, tone: "evidence", items: [
        { title: "分差怎么理解", text: "同一次作答中的分差描述题本内偏好差异。能力考试、企业甄选、学校适性与人格量表各有自己的任务和证据。" },
        { title: "何时重看结果", text: "经历过实习、新项目或工作与生活条件变化后，先重读原结果并核对新证据。想重新看自己的偏好时再复测。" },
      ] },
    ] },
    { id: "career-seven-days", title: "用七天验证一个职业方向", label: "下一步实践", lead: "以运筹分析和工业工程为例，找岗位公告、做一份样题、问一个从业者，并把证据和感受写在同一张表上。", blocks: [
      { type: "rail", title: "七天低成本试做清单", layout: "activity", durations: [2, 2, 1, 2], note: "至少记录一则公告和一次访谈支持的两条可核事实。条件踩线时，换团队或换方向。", items: [
        { title: "第 1–2 天 · 找岗位", text: "各找一份运筹和工业工程招聘公告，摘两项重复任务和一条工时条件。" },
        { title: "第 3–4 天 · 做小样", text: "用虚构交接数据做 20 分钟排班题，交一张约束表和一项改善建议。" },
        { title: "第 5 天 · 问从业者", text: "用 15 分钟问交付物、入门要求和夜班频率，请从业者或职业顾问核对。" },
        { title: "第 6–7 天 · 做选择", text: "写下是否愿意重复、哪条条件踩线、还缺哪条事实，再保留一个方向做第二次任务。" },
      ] },
      { type: "links", items: [worksheet, sample] },
    ] },
    { id: "assessment-faq", title: "免费职业测试常见问题", label: "常见问题", lead: "开始前可以先确认免费范围、分数用法，以及如何找回自己的结果。", blocks: [{ type: "faq" }] },
  ],
  faq: career94ZhFaq,
} satisfies Career94FlagshipContent;
