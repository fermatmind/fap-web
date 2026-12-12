import { zhHeroSample } from "./zh-sample-presets";
import type { Career94FlagshipContent, FlagshipCard, FlagshipPortrait } from "../schema";

export const career94ZhTitle = "免费职业测试 94 题｜职业规划与工作方式｜费马测试";
export const career94ZhDescription = "我适合什么工作？94 题职业测试可免注册开答，约 12–15 分钟。交卷免费查看六维兴趣报告和初步职业候选，再去核对真实岗位的工作方式、工时与收入。";
const unlock = "免注册，交卷免费查看完整兴趣报告。需要工作方式、6 项工作条件对照和七天验证计划，可按次解锁。简中标准报价 ¥2.99，以结果页为准，无自动续费。";

const link = (label: string, href: string) => ({ label, href });
const field = (label: string, text: string) => ({ label, text });
const sample = { ...link("查看完整公开样张", "/zh/reports/samples/career94"), purpose: "careerSample" } as const;
const start = { ...link("免费开始 94 题测试", "/zh/career/assessment/take"), purpose: "careerStart" } as const;
const worksheet = link("打开职业探索工作表", "/zh/career/interest-worksheet");
const guide = link("职业探索指南", "/zh/articles/career-confusion-test-map");
const validity = link("信度与效度", "/zh/reliability-validity");
const onet = link("O*NET 兴趣量表手册", "https://www.onetcenter.org/reports/IP_Manual.html");
const hoff = link("兴趣契合与工作满意度元分析", "https://www.sciencedirect.com/science/article/pii/S0001879120301287");
const nye = link("职业兴趣、表现与持续投入研究", "https://pubmed.ncbi.nlm.nih.gov/26168474/");
const twa = link("明尼苏达大学 · 工作适应理论（TWA）", "https://vpr.psych.umn.edu/theory-work-adjustment");
const context = link("O*NET Work Context · 工作环境资料", "https://www.onetonline.org/find/descriptor/browse/4.C");
const low = link("Low 等（2005）· 职业兴趣纵向元分析", "https://pubmed.ncbi.nlm.nih.gov/16187855/");
const fit = link("多层次工作契合研究", "https://doi.org/10.1111/j.1744-6570.2005.00672.x");
const tools = link("职业测评选型", "/zh/career/tests#career-tests-comparison");
const holland = link("霍兰德 60 题", "/zh/tests/holland-career-interest-test-riasec");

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

const portraits = [
  { personId: "leonardo-da-vinci", evidenceId: "e2", interest: "创作自主 × 委托要求", activity: "为教堂画祭坛画，题材、尺寸和安放位置都有要求。达·芬奇能自己安排人物和视线，却得在这块特定的画板上完成构思。" },
  { personId: "marie-curie", evidenceId: "e1", interest: "反复测量 × 现有解释失效", activity: "矿石的放射性比已知铀含量所能解释的更强。居里夫妇把矿料分开处理，逐份测量，追查异常究竟来自哪一部分。" },
  { personId: "florence-nightingale", evidenceId: "e1", interest: "数据表达 × 跨年比较", activity: "要让人看清英军在不同月份因何死亡，南丁格尔把连续两年的资料画成两张图，按月分区，用颜色区分死因。" },
  { personId: "benjamin-franklin", evidenceId: "e1", interest: "协调分歧 × 共同交付", activity: "制宪会议到了最后一次会议。富兰克林请人代读讲稿，说明自己仍有疑虑，同时建议代表们签署共同拟定的文本。" },
  { personId: "ada-lovelace", evidenceId: "e2", interest: "书信协作 × 异地学习", activity: "洛夫莱斯与德摩根通过书信讨论数学。两人没在同一间教室里，她得把推导过程和卡住的地方写清楚，才方便对方逐步回应。" },
  { personId: "charles-darwin", evidenceId: "e2", interest: "同行协作 × 独立成果相遇", activity: "收到华莱士的论文后，达尔文把它转给莱尔，又与胡克沟通。两位同行随后安排，让两人的研究材料在同一场会议上宣读。" },
  { personId: "cai-lun", evidenceId: "e1", interest: "动手试制 × 材料与验收", activity: "据《后汉书》记载，蔡伦用树皮、麻头、旧布和鱼网造纸。除了把手头的材料做成纸，他还要把成果呈给朝廷查验。" },
  { personId: "james-watt", evidenceId: "e1", interest: "改造设备 × 冷热要求冲突", activity: "蒸汽要冷却才能凝结，做功的汽缸却需要保温。瓦特把冷凝这一步移到单独的装置里，让汽缸不必跟着降温。" },
] satisfies readonly FlagshipPortrait[];

const activityCards = [
  { badge: "R · 现实型", title: "实操与实体构建", text: "喜欢动手调试设备、制作样品，到现场看改动是否奏效。硬件测试、工业工程和实验研发中都有这样的任务。" },
  { badge: "I · 研究型", title: "深度分析与规律探究", text: "喜欢把复杂问题拆开，提出几种解释，再用数据逐一检验。数据分析、运筹优化和科研都常用到这种思路。" },
  { badge: "A · 艺术型", title: "原创构思与审美表达", text: "喜欢在没有标准答案时构思故事、尝试不同风格，让想法有独特的表达。交互设计、品牌设计和影视创作都是例子。" },
  { badge: "S · 社会型", title: "助人支持与协作", text: "喜欢倾听、讲解和陪人练习，看到对方从无从下手到能独立完成。教育培训、职业辅导和康复治疗中常有这类工作。" },
  { badge: "E · 企业型", title: "推动决策与整合资源", text: "喜欢说服不同的人支持一个目标，争取资源、分配任务并推进交付。业务拓展、项目管理和创业经营中常有这类任务。" },
  { badge: "C · 常规型", title: "建立秩序与精准执行", text: "喜欢把杂乱的资料整理成可复查的记录，按规则查出差错。财务审计、供应链运营和质量管理常需要这类工作。" },
];

const faq = [
  { question: "职业测试免费吗？要注册吗？交卷能看到什么？", answer: "免注册，交卷免费看完整兴趣报告，含六维分数、兴趣代码或分化提示、解读和初步方向。工作方式、六项条件与七天计划按需解锁，简中标准报价 ¥2.99，以结果页为准，按次购买，无自动续费。" },
  { question: "怎么测试自己适合什么工作？分数高就能胜任吗？", answer: "这里的职业倾向测试，先帮你找出愿意反复做的活动。兴趣高分说明你喜欢这类活动，能否胜任还要看实际表现。先挑两个方向试做，再拿作品、课程或项目经历对照招聘要求，逐项查清还缺哪些技能、学历或执业资格。" },
  { question: "选专业、校招选岗和工作几年想转行，都能用吗？", answer: "都能用，区别在于你手里有什么材料可以核对。选专业看必修课和大作业，校招问新人每天做什么、谁来带，转行先找能复用旧经验的岗位，再核对工时和固定收入。" },
  { question: "Career94、霍兰德 60 题、MBTI 和大五人格怎么选？", answer: "选岗或转行时要一起看兴趣、方式和条件，选 Career94，只想了解活动兴趣，选霍兰德 60 题。想复盘沟通与协作偏好可看 MBTI，想了解五个连续人格维度可看大五。" },
  { question: "兴趣代码出现并列，或六项分数都很接近怎么办？", answer: "并列时先保留两条路线，各试做一次再比较。六维总体标准差低于 10 时，简中报告暂缓个性化排序，先给参考试做方向，你可以按工时、收入和工作节奏排除明显不合适的岗位。" },
  { question: "工时、收入和工作方式会影响免费版的初步推荐吗？", answer: "不会，简中初筛按六维活动兴趣轮廓匹配岗位，并兼顾不同工作场景。工时、收入和工作方式留到下一步单独核对，这样你能分清自己想换的是日常任务，还是团队安排。" },
  { question: "这款职业测试准吗？结果会随时间变化吗？", answer: "结果能帮你梳理当下的偏好，兴趣和条件都可能随经历变化。实习或转岗后，可隔 6–12 个月再测，把新旧报告放在一起，看看变的是想做的任务，还是能接受的工时和收入。" },
  { question: "中途退出能续答吗？作答会公开吗？怎样保存报告？", answer: "同一标签页刷新通常可续答，关页或换设备别依赖草稿，个人答案不会公开展示。交卷会发送至服务端计分，离开前请截图或打印免费报告，已解锁的报告按结果页提示恢复。" },
];

export const career94ZhFlagship = {
  heroSample: zhHeroSample,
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
    intro: "喜欢分析，却总被临时打断。该换职业，还是换一种工作安排？参考霍兰德 RIASEC 与工作适应理论，先找你愿意反复做的任务，再核对节奏、工时与收入底线。交卷免费看完整兴趣报告。",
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
  first: { progress: "第 1 题 / 共 94 题", hint: "先凭直觉选你有多喜欢动手修东西。后面还会问到分析、协作和工作条件。想跳过这题，可从上方按钮进入正式作答页。" },
  swipe: "左右滑动查看全部列",
  closing: {
    title: "从一道题开始，挑一个值得核实的方向",
    subtitle: "94 道题，约 12–15 分钟。交卷后可免费查看六维兴趣分、三字代码、兴趣解读和初步职业候选。",
    trustBadges: ["无需注册", "完整兴趣报告免费", "深度报告可选按次购买"],
  },
  faq,
  chapters: [
    { variant: "resultShowcase", id: "career-results-title", title: "做完免费职业测试，能看到什么报告？", label: "报告内容",
      lead: "首屏三份速览展示不同方向。下面用同一份虚构答卷，看看同一个人怎样选岗位。免费报告里，研究型 I 得 100 分，现实型 R 得 75 分。可选深度报告再帮你核对工作方式和底线。同样做分析，能专心做完和随时要救急，感受可能完全不同。",
      blocks: [
        { type: "sample", free: { title: "免费完整兴趣报告", text: "A 与 C 同为 50 分，并列第三。这里先选两个偏 C 的岗位试做。第 05 章再看怎样保留偏 A 的路线。" },
          trials: { title: "两条试做路线 · 第 09、12 章继续核对", items: [
            { title: "运筹分析师", text: "比较两套排班方案，标出各自失效的约束。", link: link("运筹分析师", "#career-trial-jobs") },
            { title: "工业工程师", text: "画一段流程，找出瓶颈并提出验证方法。", link: link("工业工程师", "#career-seven-days") },
          ] },
          deep: {
            title: "可选深度报告示例：把兴趣放进真实节奏与底线",
            style: { title: "工作方式 · 0–100", axes: [
              { axis: "method_discretion", label: "方法自主", ends: ["按既定方法", "自行决定方法"] },
              { axis: "task_switching", label: "任务切换", ends: ["长时间专注", "频繁切换"] },
              { axis: "coordination", label: "协作频率", ends: ["独立推进", "实时协同"] },
              { axis: "external_contact", label: "对外沟通", ends: ["内部支持", "直面客户"] },
              { axis: "physical_activity", label: "身体活动", ends: ["固定工位", "现场走动"] },
            ] },
            conditions: { title: "工作条件与个人底线", axes: [
              { axis: "predictable_hours", label: "工时可预期" },
              { axis: "stable_income", label: "收入稳定" },
              { axis: "learning_support", label: "学习支持" },
              { axis: "visible_benefit", label: "可见成效" },
              { axis: "advancement_path", label: "晋升空间" },
              { axis: "flexible_location", label: "地点灵活" },
            ], constraint: "避开固定夜班" },
            plan: field("行动计划预览 · 第 5 天", "向招聘方核对班次及固定收入，记下答案再决定是否试做。"),
          } },
        { type: "links", items: [sample, link("七天验证计划", "#career-seven-days")] },
        { type: "note", title: "深度报告如何解锁", text: unlock },
      ],
    },
    { variant: "structure", id: "career-definition", title: "职业规划测试测什么？94 道题为什么拆成四部分？", label: "测评定义",
      lead: "测完觉得“挺准，还是不知道该怎么选”？你可能已经知道自己喜欢做什么，却拿不准能否接受一份工作的日常安排。94 道题把活动兴趣、工作方式、工作条件和当前处境分开问，帮你找出真正想换的那一部分。",
      blocks: [
        { type: "modules", groups: [{ size: 3, label: "86 题 · 计分（0–100）" }, { size: 1, label: "8 题 · 处境（不计分）", patterned: true }], label: "94 道题的题量结构", items: [
          { count: 42, countLabel: "42 题", title: "活动兴趣", text: "从动手、研究、创作、助人、推进和整理六类任务里，找出你愿意反复做的事。" },
          { count: 20, countLabel: "20 题", title: "工作方式", text: "看你喜欢独立还是协作，如何选择做事方法、切换任务、对外沟通和走动。" },
          { count: 24, countLabel: "24 题", title: "工作条件", text: "分别看你多重视工时可预期、收入稳定、学习支持、可见成效、晋升空间和地点灵活。" },
          { count: 8, countLabel: "8 题", title: "当前处境", badge: "背景题 · 不计特质分", text: "记录当前阶段、工作经验、能投入的学习时间，以及能否接受固定夜班和频繁出差过夜。" },
        ] },
        { type: "cards", columns: 2, items: [
          { title: "为什么把活动兴趣、工作方式和条件分开测？", text: "喜欢写代码，可能受不了天天驻场救急。喜欢与人沟通，也可能接受不了全靠提成的收入。分开看，才知道该换职业，还是先换个团队。" },
          { title: "为什么最后 8 题不计入特质分？", text: "刚毕业时，你也许愿意花半年学一门新技能。有了房贷，可能只挤得出一个月。把眼下的限制单独记下来，能调整求职顺序，又不改变你的兴趣分。" },
        ] },
        { type: "links", items: [link("看工作方式", "#career-matrix-title"), link("看框架来源", "#career-theory"), link("看真实计分", "#career-scoring")] },
      ],
    },
    { variant: "dimensionSpectrum", id: "career-matrix-title", title: "六类兴趣、五种工作方式和六项工作条件怎么看？", label: "三组计分维度",
      lead: "读报告时，先问自己三个问题。哪些事反复做也不烦？怎样安排一天才不容易累？哪些条件决定我愿不愿意留下？六类兴趣、五种工作方式和六项工作条件分别回答这三个问题。",
      blocks: [
        { type: "cards", variant: "activities", columns: 3, title: "42 题 · 六类活动兴趣", caption: "六种活动可以出现在同一个岗位，也可以同时喜欢。", items: activityCards },
        { type: "spectra", scale: "20 题 · 五种工作方式（0–100）｜两端各有偏好，分数没有好坏之分。50 分在中间。以下读数来自 IRA 虚构答卷。",
          items: [
            { title: "协作频率", axis: "coordination", ends: ["独立分段交付", "高频实时对齐"], text: "低分偏爱独立推进，高分偏爱随时讨论。如果你需要整段安静时间，先问清团队每天有几次同步会。" },
            { title: "方法自主", axis: "method_discretion", ends: ["按明确流程做", "自主选择做法"], text: "低分偏爱按明确流程做，高分偏爱自己选方法。若每一步都要审批，你还有多少空间调整做法？" },
            { title: "任务切换", axis: "task_switching", ends: ["整段专注", "多任务穿插"], text: "低分偏爱做完一件再换，高分偏爱几件事穿插推进。若你需要连续思考，先问临时插单有多频繁。" },
            { title: "对外沟通", axis: "external_contact", ends: ["对内后台支持", "频繁直面客户"], text: "低分偏爱对内支持，高分偏爱直接和客户打交道。想专心分析的人，要先查清客户会议占多少时间。" },
            { title: "身体活动", axis: "physical_activity", ends: ["固定工位", "多点现场活动"], text: "低分偏爱固定工位，高分偏爱走动和现场操作。同样是工程师，先问一周有几天在现场、几天在案头。" },
          ],
        },
        { type: "conditions", title: "24 题 · 六项工作条件重视度（0–100）", caption: "沿用 IRA 虚构答卷。分数越高，你越看重这项条件。样例中，工时和收入都得了 100 分，值得优先核实。50 分表示中等关注，是否能让步还要看具体条件。",
          items: [
            { axis: "predictable_hours", label: "工时可预期", text: "看你多在意上下班时间和排班是否稳定。高分可先问排班提前多久公布，临时改班有多频繁。" },
            { axis: "stable_income", label: "收入稳定", text: "看你多在意每月收入有保障。高分可先核对固定底薪，再算提成波动时能否覆盖日常开支。" },
            { axis: "learning_support", label: "学习支持", text: "看你多需要带教、反馈和学习机会。高分可先问入职后谁带你，多久能得到一次具体反馈。" },
            { axis: "visible_benefit", label: "可见成效", text: "看你多在意能否看到工作带来的变化。项目周期长时，问问中途能看到哪些阶段成果。" },
            { axis: "advancement_path", label: "晋升空间", text: "看你多重视职业发展通道。可以问最近一次晋升看哪些成果，专业岗能否不带团队也晋级。" },
            { axis: "flexible_location", label: "地点灵活", text: "看你多在意工作地点和通勤安排。先查每周必须到场几天，再衡量薪资能否弥补通勤成本。" },
          ] },
        { type: "links", items: [link("先看具体任务", "#career-trial-jobs"), link("核对同一职位的不同安排", "#sample-comparison")] },
      ],
    },
    { variant: "framework", id: "career-theory", title: "职业测评怎样把兴趣、工作方式和工作条件分开看？", label: "框架与来源", tone: "warm",
      lead: "你喜欢的任务，放进一家公司的真实排班里，还愿意天天做吗？先用兴趣找方向，再拿工作方式和现实条件筛一遍，最后靠一次试做检验自己的判断。",
      blocks: [
        { type: "funnel", items: [
          { title: "人和任务 · 42 题活动兴趣", badge: "先找方向", text: "从六类活动里找出你愿意反复做的事。比如，看到一条生产线总在同一处停下来，你想不想追查原因？" },
          { title: "人和环境 · 20 题方式、24 题条件、8 题处境", badge: "再查安排", text: "同样查停工原因，有的团队让你集中分析，有的要求夜里随叫随到。把协作节奏、工时和收入逐项对照自己的底线。" },
          { title: "现实验证 · 留下 2–3 个方向", badge: "动手试做", text: "给每个方向安排一次 15 分钟的小任务，再问从业者平时怎么交付、多久会被打断。用实际体验调整顺序。" },
        ], sources: [
          { title: "活动兴趣匹配 · Holland RIASEC", text: "霍兰德用六类兴趣描述人与职业环境。O*NET 兴趣量表手册介绍了如何用兴趣探索职业。看岗位时，可以先把职位名称换成每天要做的几件事，再逐项对照。", link: onet },
          { title: "工作适应与环境匹配 · TWA", text: "兴趣能帮你判断愿不愿意做一件事。要判断能否长期做下去，还得看工作能提供什么。明尼苏达工作适应理论关注个人需要与环境回报是否相符，也关注能力与岗位要求是否匹配。", link: twa },
          { title: "公开职业资料 · O*NET 工作情境", text: "O*NET 工作情境资料描述接触他人的频率、身体活动等工作要求。费马用自编题目询问你的偏好和需要。对照两边的描述，再向具体团队核实排班和协作安排。", link: context },
        ] },
        { type: "links", items: [link("候选依据", "#career-scoring"), link("信效度和使用边界", "#career-evidence")] },
      ],
    },
    { variant: "comparisonCards", id: "career-tradeoffs", title: "职业测试结果怎么看？并列、条件冲突和低分化怎么办？", label: "结果解读",
      lead: "先看六维总体标准差。SD < 10 表示六项比较接近。其余情况下，第一名与第二名相差不超过 12 分，可以两条路线一起试。第三、四名同分也值得保留两种选择，下面用 IRA 样例说明。",
      blocks: [
        { type: "cards", variant: "tradeoffs", columns: 3, items: [
          { visual: { kind: "profile", label: "IRA 样张 · A 与 C 同为 50", tie: { axes: ["A", "C"], label: "并列 50" }, points: [{ axis: "R", value: 75 }, { axis: "I", value: 100 }, { axis: "A", value: 50 }, { axis: "S", value: 25 }, { axis: "E", value: 25 }, { axis: "C", value: 50 }] }, chips: [{ label: "A 50", tone: "preference" }, { label: "C 50", tone: "preference" }], title: "兴趣并列，先把两条路线都留下", fields: [field("怎么看", "IRA 样例里，I 与 R 相差 25 分。真正并列的是 A 和 C，两项都是 50 分，排在第三位。"), field("怎么解", "保留偏流程分析的 I·R·C，也试试偏创意表达的 I·R·A。拿同一组数据，分别做一张复核表和一张说明图。"), field("下一步", "各花 15 分钟试做，记下哪一份你还想继续改。")] },
          { visual: { kind: "status", label: "兴趣和班次分别核对", diagram: { rows: ["任务兴趣 · 偏好 / 岗位", "工作条件 · 底线 / 班次", "定性核对 · 每对节点代表个人与岗位"], states: ["任务方向吻合", "固定夜班冲突"] }, items: [{ text: "愿意做流程分析", tone: "preference" }, { text: "若岗位要求固定夜班，则触及底线", tone: "constraint" }] }, chips: [{ label: "硬限制", tone: "constraint" }, { label: "固定夜班待查", tone: "constraint" }], title: "喜欢任务，该换职业还是换团队？", fields: [field("怎么看", "你愿意做流程分析，但岗位要求固定夜班，或每天都有临时插单。这些安排可能刚好碰到你的底线。"), field("怎么解", "先查同一岗位在别处怎么做。若另一家公司能固定白班、轮流处理急单，就值得先比较团队，再决定要不要转行。"), field("下一步", "对照 3–5 份同岗招聘说明，向从业者核实最近一个月的排班。")] },
          { visual: { kind: "profile", label: "低分化示意 · 六项兴趣接近", flat: "SD < 10 平缓带", points: [{ axis: "R", value: 50 }, { axis: "I", value: 57 }, { axis: "A", value: 54 }, { axis: "S", value: 50 }, { axis: "E", value: 46 }, { axis: "C", value: 43 }] },
            chips: [{ label: "SD < 10", tone: "preference" }, { label: "先做排除法", tone: "constraint" }],
            title: "六项平缓，先看整体高低再排除",
            fields: [field("怎么看", "六项都高，可能有很多事想试。六项都低，先回想最近是否疲惫、是否接触过这些任务。单凭分数无法判断能力或倦怠。"), field("怎么解", "图里六项都在中间附近。先用 5 种工作方式和 6 项工作条件做排除法，划掉你无法接受的安排。"), field("下一步", "列出两条硬底线，留下两个岗位，各做一次小任务再比较。")] },
        ] },
        { type: "links", items: [sample, worksheet, link("看职业兴趣与工作价值观的区别", "/zh/articles/career-interests-vs-work-values"), link("把问题带入岗位比较", "#sample-comparison")] },
      ],
    },
    { variant: "showcaseGrid", id: "career-jobs", title: "八位历史人物怎样在真实条件下做事？", label: "历史人物与工作取舍",
      lead: "有人在委托要求里寻找创作空间，有人靠书信解决异地协作的难题。下面八个案例只谈档案留下的做法与限制，点开肖像可查对应史料。",
      blocks: [
        { type: "portraits", items: portraits },
        { type: "note", title: "30 秒就地对照练习", text: "回看这八个案例，圈出 1 种你向往的工作方式和 1 种你扛不住的现实条件。带着这两条去读报告，再问问目标团队平时怎么做。" },
        { type: "links", items: [link("接着看八类真实岗位的试做办法", "#career-trial-jobs"), worksheet] },
      ],
    },
    { variant: "scoring", id: "career-scoring", title: "94 题职业测试怎么计分，岗位候选怎么排序？", label: "计分方法", tone: "warm",
      lead: "42 题活动兴趣、20 题工作方式和 24 题工作条件都按维度换算为 0–100 分。最后 8 题只记录当前处境。下面用一组工作方式题，看看反向题怎样影响分数。",
      blocks: [
        { type: "formula", title: "算一次「选择工作方法的自由度」 · 独立演算示例", formula: "轴分 = 25 ×（有效均值 − 1）", graphics: { reversal: "第 4 题 · 原始 1 分反向为 5 分", profileTitle: "同尺比较六维轮廓", profileLabels: ["IRA 答卷形状", "工业工程师岗位向量形状"], profileNote: "两组分数各自去均值，再按向量长度缩放，只比较六维形状。工作方式与条件不入初筛排序。", compareSlug: "industrial-engineers" }, direct: "正向题", reverse: "反向题", mean: "有效均值", unit: "轴分" },
        { type: "cards", columns: 2, items: [
          { title: "每个维度至少答几题才出分？", text: "兴趣每维 7 题，无反向题，至少答 6 题。方式和条件每维 4 题，至少答 3 题。不足时需补答。选 3 会计入均值，跳过不计入分母，避免把拿不准误算成居中。" },
          { title: "岗位候选怎么排？为什么不把条件加进总分？", text: "简中初筛比较六维兴趣轮廓的相似度，再兼顾工作场景的多样性。SD < 10 时先给试做方向，暂缓个性化排序。方式和条件单独核对，免得一份收入稳定的工作掩盖了你对任务的反感。" },
        ] },
        { type: "coverage", scaleLabel: "数量使用同一刻度。339 个精选岗位属于 743 个向量岗位库；公开档案单列。", items: [
          { count: 339, title: "简中精选候选池", text: "从向量岗位中选出，用于简中初筛。" },
          { count: 743, title: "向量岗位资料库", text: "每个岗位都有六项兴趣数据，用于比较个人与职业的兴趣轮廓。" },
          { count: 1046, title: "公开职业档案", text: "用于查日常任务、工作环境和入门路径。" },
        ] },
        { type: "links", items: [link("看并列案例", "#career-tradeoffs"), link("看分差边界", "#career-evidence")] },
      ],
    },
    { variant: "stageComparison", id: "career-scenario-title", title: "选专业、校招选岗、工作几年想转行，怎么用职业规划测试？", label: "使用场景",
      lead: "工作几年后还喜欢分析数据，却不愿再随时待命，算不算选错了行？Low 等（2005）汇总纵向研究发现，职业兴趣从青春期后期到成年初期趋于稳定。即使喜欢的任务没变，你能留给学习的时间、能接受的工时和收入也可能变。",
      blocks: [
        { type: "trend", researchTitle: "群体研究 · 兴趣稳定度（ρ）", scenarioTitle: "情境示例 · 每个阶段先看哪两项", title: "兴趣相近，选择也会随处境改变", source: low, range: [0.40, 0.85], ticks: [0.40, 0.55, 0.70, 0.85], highlight: { index: 2, label: "成年初期稳定度上升" },
          points: [{ label: "14–15.9 岁", axisLabel: "14–15.9", value: 0.57 }, { label: "16–17.9 岁", axisLabel: "16–17.9", value: 0.58 }, { label: "18–21.9 岁", axisLabel: "18–21.9", value: 0.67, ci: [0.66, 0.68] }, { label: "22–24.9 岁", axisLabel: "22–24.9", value: 0.70 }],
          scenario: [{ label: "选专业", detail: "能得到哪些学习支持？哪些必修任务一再想避开？" }, { label: "22 岁校招", detail: "谁来带新人？学到的技能能带到下一份工作吗？" }, { label: "28 岁转行", detail: "固定收入能覆盖支出吗？每周的工时能提前确定吗？" }],
          caption: "左图为 Low 等（2005）表 2 的群体稳定性估计。横轴为年龄组（岁），纵轴从 0.40 开始。18–21.9 岁为 0.67（95% CI 0.66–0.68），22–24.9 岁为 0.70。右侧是选择示例，研究没有测量这些条件在个人决策中的权重。" },
        { type: "cards", variant: "darkAccent", columns: 2, title: "同一份 IRA 兴趣答卷，两次不同的选择",
          items: [
            { title: "22 岁 · 校招 / 初入职场", badge: "先学会独立交付",
              fields: [field("兴趣与处境", "IRA，A 与 C 并列。生活开支暂时不高，愿意花时间补足数据分析技能。"), field("这次怎么选", "起薪稍低的团队每周有人带着复盘，还能独立做完一份分析。把这份能积累作品的机会排在前面。"), field("容易看走眼", "太在意第一份工作的头衔，忘了问入职后能不能亲手做分析。")] },
            { title: "28 岁 · 工作 3–5 年转行", badge: "先守住现金流和工时",
              fields: [field("兴趣与处境", "同一份 IRA 兴趣分，已经做过流程分析，现在要靠固定收入支付每月开支。"), field("这次怎么选", "优先看能复用旧经验的相邻岗位。对照固定工资和排班表，先排除降薪过多或固定夜班的机会。"), field("容易看走眼", "把对团队频繁救急的厌倦，当成对整个行业失去兴趣，急着从头学起。")] },
          ],
        },
        { type: "cards", columns: 3, title: "做决定前，把这些材料放在报告旁边", items: [
          { title: "选专业 · 近两年课表与大作业", text: "找出目标院系近两年的必修课、课程大作业和毕业设计题目。挑一道典型题试着开个头，再问自己，愿不愿意花几个学期反复练这类任务？" },
          { title: "校招 · 10 份招聘说明与面试问题", text: "收集同一岗位的 10 份在招职位说明，圈出反复出现的动作。面试时追问，入职前 90 天要独立交什么？谁会看第一版，多久给反馈？" },
          { title: "转行 · 新旧报告与可迁移成果清单", text: "工作 3–5 年想转行，可把旧项目拆成能带走的成果，先看内部转岗机会。若隔 6–12 个月复测，逐项对照工作条件和当前处境，写出变化的原因。" },
        ] },
        { type: "links", items: [guide, worksheet, link("继续比较岗位", "#sample-comparison")] },
      ],
    },
    { variant: "toolsCompare", id: "sample-comparison", title: "推荐的职业真的适合我吗？怎么核对岗位、怎么选测评？", label: "职业与工具对照",
      lead: "从初步候选里挑 1–2 个岗位，先试做一项日常任务。觉得有意思，再问同一个岗位在不同团队怎么过一天。碰到名字相近的职业，还要分别查清入门门槛。最后，看看哪种测评能回答你剩下的问题。",
      blocks: [
        { type: "cards", variant: "jobs", columns: 4, title: "第一步 · 选一项任务试做 15 分钟", caption: "下面 8 个岗位覆盖多类兴趣方向。左右滑动查看全部 8 张卡，挑一个接近你结果的岗位，用公开材料或虚构数据试做。", items: jobs },
        { type: "cards", variant: "compare", columns: 2, title: "第二步 · 同叫流程分析专员，节奏差多远？", caption: "下面模拟两支团队的招聘需求。两边都要分析流程，区别在于谁来安排你的一天、多久要交出结果。",
          items: [
            { title: "驻场快节奏改善岗", fields: [field("真实节奏", "白天多次到现场处理临时问题，一周内就要回看改进数据。"), field("更适合谁", "喜欢快速切换任务、跨部门协调，也想尽快看到结果的人。"), field("面试必问", "上周有多少时间用来临时救急或到现场跟进？")] },
            { title: "中后台长周期分析岗", fields: [field("真实节奏", "留出整段时间独立查数据、拆指标，每月交一份分析报告。"), field("更适合谁", "喜欢少受打断，愿意花几周追查同一个问题的人。"), field("面试必问", "谁根据报告做决定？临时取数的请求通常有多频繁？")] },
          ],
        },
        { type: "cards", variant: "compare", columns: 2, title: "第三步 · 职业治疗师和物理治疗师怎么选？",
          caption: "名字相近，日常任务和执业门槛却可能不同。先看服务对象和交付内容，再分别核对当地教育、培训和注册要求。",
          items: [
            { title: "职业治疗师", fields: [field("工作对象", "日常活动中遇到困难的人及其生活环境。"), field("常见任务", "观察穿衣、课堂或工作活动，记录障碍与环境因素。"), field("现实核对", "按当地规则核对学历、训练和注册要求。"), field("问从业者", "问服务场所、观察记录与家属沟通各占多少时间。")], link: jobs[6].link },
            { title: "物理治疗师", fields: [field("工作对象", "需要改善动作、身体功能或活动能力的人。"), field("常见任务", "记录步行和移动能力变化，与服务对象沟通活动目标。"), field("现实核对", "按当地规则核对专业教育、训练和注册要求。"), field("问从业者", "问每日接诊量、功能记录和团队交接怎样分配。")], link: jobs[7].link },
          ],
        },
        { type: "featureLink", item: link("阅读职业治疗师和物理治疗师的完整对照", "/zh/career-compare/occupational-therapists-vs-physical-therapists"), description: "逐项看工作任务、常见环境和需要向当地机构查证的入门条件。" },
        { type: "table", title: "四种测评怎么选？先看你还想弄清什么", columns: ["工具", "什么时候选它", "题量与用时"], rows: [
          ["Career94 职业测试", "校招或转行，想把兴趣、工作节奏和条件放在一起筛选。", "94 题 · 约 12–15 分钟"],
          [holland, "选专业或初探职业，想快速弄清喜欢哪几类活动。", "60 题 · 约 8 分钟"],
          ["MBTI 16 型人格测试", "想复盘沟通、决策与协作偏好，不用它给岗位排序。", "93 或 144 题 · 约 10 或 15 分钟"],
          ["大五人格测试", "想从五个连续维度了解日常行为倾向和压力反应。", "90 题 · 约 11 分钟"],
        ] },
        { type: "links", items: [tools] },
      ],
    },
    { variant: "steps", id: "career-start", title: "免费职业测试怎么开始？需要注册吗？", label: "作答流程", tone: "dark",
      lead: "免注册开答，全程约 12–15 分钟。正式作答页可以跳过拿不准的题，不必为了继续而勉强选中间分。",
      blocks: [
        { type: "cards", variant: "steps", columns: 4, items: [
          { title: "免注册直接开答", text: "点选首题，答案会带到正式作答页，从第 2 题继续。" },
          { title: "不确定随时跳过", text: "正式作答页可跳过拿不准的题，跳过不计分。" },
          { title: "交卷免费看兴趣", text: "免费看完整兴趣报告，按作答情况查看分数与方向。" },
          { title: "按需核对方式条件", text: "五种工作方式、六项条件与七天计划可在结果页自愿解锁。" },
        ] },
        { type: "start" },
      ],
    },
    { variant: "evidenceBoundary", id: "career-evidence", title: "在线职业性格测试准吗？工作方式分数能说明什么？", label: "证据与边界",
      lead: "在线职业测试最能帮你看清的，是你对哪些任务有兴趣、喜欢怎样做、又看重哪些条件。比如，同样喜欢分析数据，你可能更在意能否自己选方法。样例里方法自主得了 75 分，比题本中点 50 更靠近自主选择这一端。想判断两项兴趣差多少，再看下面的分差尺。",
      blocks: [
        { type: "scoreBands", title: "0–100 分 · 前两项兴趣的分差参考尺", marker: 25, markerLabel: "IRA 样张：I–R 差 25 分", breakLabel: "断轴 · 0–25 区间放大",
          bands: [
            { end: 5, label: "≤5 分 · 先按相近看", text: "先把两个方向都留下。回想最近做过的事，看看哪些回答受当时情境影响。" },
            { end: 12, label: ">5 至 12 分 · 两条路都试", text: "若六项兴趣并不平缓，给前两项各安排一次试做，比较哪一项更想继续。" },
            { end: 100, label: ">12 分 · 先试领先项", text: "可以先验证排在前面的方向，再看第二项能否作为同一岗位里的另一类任务。" },
          ],
          caption: "只比较前两项兴趣，六维平缓时先看条件。分界用于安排试做顺序，无法据此估计测量误差、统计显著性或置信区间，也不适用于工作方式分数。" },
        { type: "cards", variant: "evidence", columns: 2, items: [
          { title: "它能帮你看清什么？", badge: "IRA 虚构样张 · I 100 / R 75",
            fields: [field("理解分数", "信度看结果是否一致，效度看证据能否支持具体用途。外部 RIASEC 研究可帮助理解兴趣结构，Career94 暂无公开自有常模。"), field("找出消耗精力的环节", "假如没有临时插单，你还愿意做分析吗？把任务和安排分开问，才知道下一次面试该问什么。"), field("排出试做顺序", "样例里研究型领先现实型 25 分。先花 15 分钟查一处流程异常，再看自己是否也想动手验证。")] },
          { title: "哪些判断还得靠其他证据？", badge: "岗位门槛另查",
            fields: [field("能力与准入", "兴趣高分不代表胜任或能被录用。拿作品、技能考核和课程记录对照岗位所需的学历和执业资格。"), field("薪资与招聘需求", "报告无法预测招聘热度或工资。查目标城市近期职位说明，再向招聘方核实底薪、排班和晋升条件。"), field("重大选择", "考虑跨行降薪或升学调剂时，先算清成本，再带着材料和行业前辈、导师或职业咨询师讨论。")] },
        ] },
        { type: "links", items: [validity, link("复算一个轴分", "#career-scoring"), link("做一次七天验证", "#career-seven-days")] },
      ],
    },
    { variant: "actionPlan", id: "career-seven-days", title: "职业匹配能预测工作满意度吗？测后七天怎么验证方向？", label: "七天验证",
      lead: "做喜欢的工作，就一定满意吗？研究发现，兴趣契合与满意度有一定关联，但只看兴趣还不够。用接下来七天查清两件事。你愿不愿意反复做这类任务，团队给出的节奏和条件又能否接受？",
      blocks: [
        { type: "cards", columns: 2, items: [
          { title: "兴趣契合与满意度", badge: "105 项研究 · 39,602 人", text: "Hoff 等（2020）汇总 105 项研究，兴趣契合与整体工作满意度的校正相关为 ρ＝0.19（95% CI 0.16–0.21）。喜欢任务只能解释一部分差异。面试时，别忘了问清实际排班、反馈和收入安排。", visual: { kind: "bars", label: "整体工作满意度 · 校正相关 ρ", maximum: 0.5, values: [{ label: "兴趣契合", value: 0.19, ci: [0.16, 0.21] }] }, link: hoff },
          { title: "兴趣契合与工作表现", badge: "60 多年研究的元分析", text: "Nye 等（2012）对在职样本的元回归中，直接兴趣分与工作表现的基线校正相关为 ρ＝0.20，兴趣与职业环境契合指标为 ρ＝0.36。两项估计均校正间接范围限制与结果指标的测量误差。图上 +0.16 为两个相关估计之差。这项研究未检验 Career94 工作方式和条件的额外预测力。", visual: { kind: "bars", label: "工作表现 · 校正相关 ρ", maximum: 0.5, values: [{ label: "直接兴趣量表分", shortLabel: "直接兴趣", value: 0.20, tone: "warm" }, { label: "兴趣与职业环境契合指标", shortLabel: "人–环境契合", value: 0.36 }] }, link: nye },
        ] },
        { type: "cards", variant: "days", columns: 4, title: "七天验证计划 · 从两个方向到一个决定",
          items: [
            { badge: "第 1–2 天", title: "拆解 10 份真实 JD", fields: [field("怎么做", "从两个方向各找 5 份目标城市的在招职位说明，圈出反复出现的任务。"), field("留下什么", "列一张对照表，标红加班、出差和资质限制。"), field("怎么核实", "每条要求都能找到原文，没写的标为待问。")] },
            { badge: "第 3–4 天", title: "用 30 分钟做两份小样", fields: [field("怎么做", "用虚构数据各做 15 分钟。给运筹岗排一份班表，给工业工程岗画一张流程图。"), field("留下什么", "在两份草稿旁写下最投入和最抗拒的一步。"), field("怎么核实", "请人照着草稿找出一处排班冲突或流程瓶颈。")] },
            { badge: "第 5–6 天", title: "问 2 位在岗前辈", fields: [field("怎么做", "每个方向问一位在岗前辈，哪件琐事每周最耗精力？新人常因什么离职？"), field("留下什么", "各记一个最近发生的例子，写清频率和影响。"), field("怎么核实", "追问其他团队是否也这样，区分个人经历与岗位要求。")] },
            { badge: "第 7 天", title: "为每个方向做一次三选一", fields: [field("怎么做", "把报告、试做草稿和访谈记录放在一起，逐项核对两条底线。"), field("留下什么", "选一项写下理由。继续投递、保留方向换团队，或划掉这个候选。"), field("怎么核实", "用一项试做感受和一条岗位事实支持决定，写下下一步。")] },
          ],
        },
        { type: "cards", variant: "workshop", columns: 1, items: [
          { title: "带一份清晰材料，找行业前辈、导师或职业咨询师核对", fields: [field("带上三样材料", "把结果摘要、两条不能让步的条件和一份试做草稿放在同一页，让对方看见你卡在哪里。"), field("请对方指出盲区", "拿出最想投的岗位，问一句“按你的经验，我把哪件日常工作想得太简单了？”"), field("约定下一步", "请对方建议一条入门或转岗路径。写下先补哪份作品、何时完成、再找谁看。")] },
        ] },
        { type: "links", items: [worksheet, sample, link("内部转岗时，先试做哪件事？", "/zh/articles/internal-transfer-try-one-task"), fit] },
      ],
    },
    { variant: "faq", id: "assessment-faq", title: "免费职业测试常见问题", label: "常见问题",
      lead: "先看免费报告能回答什么，再按你的选岗阶段、分数和保存需求展开查看。",
      blocks: [],
    },
  ],
} satisfies Career94FlagshipContent;
