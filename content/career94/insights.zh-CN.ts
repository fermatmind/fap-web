import profileCards from "./insight-profile-cards.zh-CN.json";
import type { Context } from "@/components/career/result-v2/model";

export type InsightSignal =
  | "interruptions" | "workConflict" | "lowInterest" | "conditionsMatter"
  | "openGoal" | "unknownExperience" | "trialBudget" | "adjacentGoal"
  | "flat" | "hardLimit" | "firstDirection" | "newField" | "backstage"
  | "incomePriority" | "allHigh" | "changedDirection";

export type Career94Insight = {
  id: string;
  group: "A" | "B" | "C" | "D" | "E";
  title: string;
  body: readonly [string, string];
  evidence_label: string;
  match_rules: {
    stages?: readonly NonNullable<Context["career_stage"]>[];
    signals: readonly InsightSignal[];
  };
};

// The sources inform the interpretation. Work and study scenes are illustrative.
export const career94Insights: readonly Career94Insight[] = [
  {
    id: "interest-and-interruptions", group: "A",
    title: "糟糕的一周容易盖住你对任务的兴趣",
    body: [
      "同样是找报表里的异常，有一天你很想顺着线索查下去，另一天却只盼着赶紧交差。两次做的事相同，能不能做到底、结论有没有人用，可能完全不同。",
      "找一次有整段时间的同类任务再做一遍，分别记下中断次数和自己想不想继续查。两项放在一起看，更容易知道费力的是任务还是安排。",
    ],
    evidence_label: "Hoff 等 2020 · 兴趣匹配与工作满意度元分析",
    match_rules: { signals: ["interruptions"] },
  },
  {
    id: "same-title-different-team", group: "A",
    title: "对一个团队失望，容易让你错判整个职业",
    body: [
      "在一家公司做项目，看见问题却没有渠道改流程，久了可能连打开项目表都觉得烦。换支团队后，还是跟同一类项目，但你负责的改动能真正落地，原先厌烦的事情也许又变得有意思。",
      "各找一位现组和目标团队的人，问同类问题要经过谁才能改、最近改成过什么。具体分工比岗位名称更能说明两边日常差在哪。",
    ],
    evidence_label: "Kristof-Brown 等 2005 · 人与工作环境的适配",
    match_rules: { signals: ["workConflict"] },
  },
  {
    id: "low-score-filter", group: "A",
    title: "偶尔喜欢一件事，和愿意天天做相隔很远",
    body: [
      "你可能喜欢帮同事解决一次难题，却觉得整天做培训、反复回答入门问题很辛苦。偶尔做带来的是新鲜感和即时反馈，成为日常之后，重复的部分会占掉更多时间。",
      "请对方用上一周的日历估算此类任务占了几段，再用一次短任务试一下会不会还想继续做第二轮。",
    ],
    evidence_label: "Holland 1997 · RIASEC 的活动兴趣框架",
    match_rules: { signals: ["lowInterest"] },
  },
  {
    id: "needs-and-supplies", group: "A",
    title: "喜欢提建议，也可能更在意建议有去处",
    body: [
      "两份工作都让你找问题、写改进方案。一份能看到方案怎样被采用、用户哪里受益；另一份交完就结束，没有机会知道后续。前一种更有吸引力，有时是因为你很看重成果有回音。",
      "问一个最近完成的项目，谁采用了建议、多久给回音。如果一直拿不到回音，记下你是否还想继续做分析本身。",
    ],
    evidence_label: "Dawis 与 Lofquist 1984 · 工作适应理论",
    match_rules: { signals: ["conditionsMatter", "allHigh"] },
  },
  {
    id: "reversible-choice", group: "B",
    title: "想离开当下，和想去某个方向是两回事",
    body: [
      "现在的工作很累时，另一条路最吸引人的地方，可能只是它没有眼前这几个问题。比如做久了临时响应，很容易把一个更独立的岗位想得处处理想，却很少注意它每天要重复哪些任务。",
      "写下现在想停止的一项安排，再写下新岗位每周仍要重复的一项任务。对第二项单独做一个短样，看看离开原环境后它还有没有吸引力。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["transition"], signals: ["openGoal"] },
  },
  {
    id: "tool-or-task", group: "B",
    title: "第一回做得吃力，可能只是工具还陌生",
    body: [
      "第一次做数据图，光找按钮和整理格式就花了很久。等基本操作熟悉以后，最有意思的部分可能才露出来，比如为什么两组数据差这么多、换一个画法会不会改变读者的理解。",
      "换成你熟悉的工具再试同一类任务，或请人领着过一遍操作。再记下最想继续解决的那一步，以及只能靠补技能解决的卡点。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["student", "entry"], signals: ["unknownExperience"] },
  },
  {
    id: "thirty-minute-sample", group: "B",
    title: "最让人兴奋的那一步，未必是工作的主体",
    body: [
      "比如做产品原型时，你可能特别喜欢想出第一种交互，却对后面补错误状态、读反馈和反复修订提不起兴趣。看别人展示成果时，最容易记住的恰好是前面那一小段。",
      "选一项展示出来的成果，倒问它之前哪两步花时间最多。短体验里把最想展示和最常重复的部分各做一轮再比较。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["transition"], signals: ["trialBudget", "adjacentGoal"] },
  },
  {
    id: "calibrate-imagined-answers", group: "B",
    title: "做过和只听说过，打分的依据很不一样",
    body: [
      "如果你常写文案，很容易想起喜欢或讨厌的具体环节。没接触过实验的人，却可能只凭课本印象来评价「做实验」。两个分数看起来一样清楚，背后的体验并不一样多。",
      "挑一道主要靠想象作答的题，在课程、工作或练习里找一个相近的真实任务。记下完成后还想不想再做，以及哪里和原先想的不一样。",
    ],
    evidence_label: "Brown、Ryan Krane 等 2003 · 职业干预关键成分",
    match_rules: { stages: ["student", "entry"], signals: ["unknownExperience", "flat"] },
  },
  {
    id: "hard-limits-first", group: "B",
    title: "让你犹豫的，可能是机会还没说清楚",
    body: [
      "一个岗位任务挺有吸引力，但招聘信息只写「需配合团队安排」。在具体频率未知时，有人会开始怀疑整份工作，有人则会默认都能接受。这两种反应都可能把未知信息提前变成了结论。",
      "拿一条明确不能接受的安排去问最近一次真实轮值或出差。对方能给出频率和时长后再作判断，招聘页省略的项目先留待核实。",
    ],
    evidence_label: "Gati 与 Asher 2001 · 预筛、深入探索和选择",
    match_rules: { signals: ["hardLimit", "conditionsMatter"] },
  },
  {
    id: "major-to-evidence", group: "C",
    title: "一个专业里，最吸引你的可能只是某一段",
    body: [
      "同一门课，有人喜欢读完材料后解释现象，有人最享受把想法画成图示，还有人更期待带着同伴把项目做完。都说自己喜欢这门课，真正愿意花时间的环节可以很不一样。",
      "找一份该专业后段课程的作业说明，把步骤拆成资料、实践、沟通和检查。看哪一段最想参加，再问清它在一学期出现多少次。",
    ],
    evidence_label: "冯沁雪、岳昌君 2025 · 专业兴趣与就业匹配",
    match_rules: { stages: ["student", "entry"], signals: ["firstDirection"] },
  },
  {
    id: "popular-major", group: "C",
    title: "向往一个领域，仍要看你喜欢它的哪部分",
    body: [
      "喜欢看建筑作品的人，可能最被空间的使用方式吸引；也可能更喜欢比较材料、节点和受力条件。看同一栋楼，两个人欣赏的部分不同，愿意长期做的工作也可能不同。",
      "选两个对同一领域都相关的课程或实习，分别找一份平时要交的作品。比较自己最想做的步骤是否在两个机会里都能接触到。",
    ],
    evidence_label: "冯沁雪、岳昌君 2025 · 专业兴趣与就业匹配",
    match_rules: { stages: ["student", "entry"], signals: ["openGoal"] },
  },
  {
    id: "interest-is-not-ceiling", group: "C",
    title: "熟练和想继续做，可以分开看",
    body: [
      "你可能很快就能把一张表整理得整齐，却更愿意花时间查一条没解释清楚的异常。也可能对某个任务很感兴趣，但做起来还需要别人示范。这几种状态在同一个人身上都能出现。",
      "交一版小样后，分别记下哪里做熟了、哪一步还愿意继续。两条记录过几次再看，可以分清进步和投入意愿是否同步。",
    ],
    evidence_label: "Nye 等 2012 · 职业兴趣、绩效与坚持",
    match_rules: { signals: ["lowInterest"] },
  },
  {
    id: "ai-task-ownership", group: "C",
    title: "工具接过初稿之后，工作真正费劲的地方会变",
    body: [
      "例如初稿很快就出来了，团队仍要核对来源、处理例外，最后由人决定能不能交。原本吸引你的如果是收集素材，变化会很明显；如果你更享受判断哪些说法成立，留下来的工作可能更重要。",
      "问团队最近一次用了什么工具、谁核对输出、谁确认责任。把仍需自己判断的部分做一遍，再看这项变化怎样影响你想做的工作。",
    ],
    evidence_label: "ILO 2025 · 生成式 AI 的任务暴露口径",
    match_rules: { stages: ["employed"], signals: ["workConflict"] },
  },
  {
    id: "adjacent-task-directory", group: "C",
    title: "有些相近的职业，名字其实隔得很远",
    body: [
      "在服务岗追查退款为什么卡住、在运营岗找出数据为什么异常，看起来是两份不同的工作。两者都可能要求你比较记录、排除解释，再把结果讲给能决定下一步的人。",
      "从已有成果里抄下你实际负责的一个动作和交付物，用这两个词去找不同名称的岗位。找到后先比较任务和入门条件。",
    ],
    evidence_label: "Brown、Ryan Krane 等 2003 · 职业干预关键成分",
    match_rules: { stages: ["transition"], signals: ["newField"] },
  },
  {
    id: "two-daily-tasks", group: "D",
    title: "想拥有一份工作的成果，和想做它的过程不同",
    body: [
      "有人喜欢看成品界面的效果，却对检查每一种点击、输入和报错状态没那么有兴趣。也有人对成品外观没有强烈偏好，反而会一直想把一个难复现的问题查清。",
      "各找一份公开作业或岗位样张，亲手做一段最常见的步骤。做完分别记下想重复的部分和仅仅喜欢看成果的部分。",
    ],
    evidence_label: "OECD 2025 · 全球青少年职业准备",
    match_rules: { stages: ["student", "entry"], signals: ["firstDirection"] },
  },
  {
    id: "fifteen-minute-peer", group: "D",
    title: "同一个岗位，头几周和做熟以后像两份工作",
    body: [
      "刚开始做项目时，可能每天都在熟悉资料、跟着别人交付。到了能独立负责以后，时间才逐渐转到判断和修订。只看到其中一个阶段，很容易以为那就是全部日常。",
      "约一位在做的人，围绕最近一次交付问两件事。头几周第一份成果是谁复核的，以及做熟之后每周仍要重复什么。",
    ],
    evidence_label: "OECD 2025 · 全球青少年职业准备",
    match_rules: { stages: ["student", "entry"], signals: ["unknownExperience", "openGoal"] },
  },
  {
    id: "reshape-current-role", group: "D",
    title: "做到更资深，不一定是换到更高的职级",
    body: [
      "同一类交付，初级时按清单执行，熟练以后可以判断哪些例外值得处理、哪些风险需要让团队知道。虽然职责名称可能一样，两段工作的难度和自主程度已经不同。",
      "找一项能清楚界定范围和验收人的职责，先接完整一轮。拿交付记录回去谈，说明哪些部分已经能承担、还需要什么权限。",
    ],
    evidence_label: "Dawis 与 Lofquist 1984 · 工作适应理论",
    match_rules: { stages: ["employed"], signals: ["workConflict"] },
  },
  {
    id: "make-backstage-work-visible", group: "D",
    title: "做得越稳的工作，有时越容易被当成没事发生",
    body: [
      "比如你提前发现数据异常，改了一处校验，最后大家只看到报表正常发出。对团队来说问题没有出现，对你来说真正有价值的判断恰好发生在看不见的地方。",
      "每周留一件能看出你避免了什么返工的记录，写清当时的异常、你的判断和结果。复盘时用一件实例替代泛泛汇报。",
    ],
    evidence_label: "Dawis 与 Lofquist 1984 · 工作适应理论",
    match_rules: { stages: ["employed"], signals: ["backstage"] },
  },
  {
    id: "transfer-by-deliverable", group: "D",
    title: "换个行业，你反复在做的可能还是同一件事",
    body: [
      "比如你以前在运营里查优惠规则为什么失效，现在看需求分析，见到的却是预约为什么失败。换了题目，两份工作仍会用到相近的判断过程。你都要从记录里找出触发条件，划清例外，再说明怎样才算改对。",
      "把旧成果和目标岗位的一项交付并排，圈出能直接复用的步骤和仍要补的一步。用一份新领域公开材料试补空缺。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["transition"], signals: ["adjacentGoal"] },
  },
  {
    id: "keep-income-while-testing", group: "D",
    title: "对新方向感兴趣，也可以对现在的时机犹豫",
    body: [
      "一个方向也许会让你更愿意投入，眼下却要求用很长的准备时间，或者暂时失去稳定收入。此时对时机的犹豫和对工作的兴趣可以同时存在。",
      "先把准备时间、阶段性开支和最早可能获得反馈的日期列出来。用这段时间做一次可撤回的试做，再判断何时值得增加投入。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["transition"], signals: ["incomePriority", "newField"] },
  },
  {
    id: "flat-use-rhythm", group: "E",
    title: "兴趣分数接近，可能是你喜欢任务的组合",
    body: [
      "例如你既愿意查资料、搞清误差，也喜欢把解释变成别人能看懂的图示。单独给这两类活动评分时可能差不多，一项能连着做完这两步的工作，却比只做其中一步更有意思。",
      "选两个都愿意试的任务，各做大致相同的时间，比较需要怎样的协作、多久看到反馈，以及做完还有没有余力。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { signals: ["flat"] },
  },
  {
    id: "many-priorities", group: "E",
    title: "几项条件都重要，可能在解决不同的问题",
    body: [
      "工时稳定能让人安排生活，及时反馈能让人放心接陌生任务。两个条件可能都很重要，但它们影响的是工作里不同的时刻。入职初期缺反馈，更熟悉业务之后，可能更容易被临时变动拖累。",
      "给最重视的两项条件写一个最低可接受例子。看到真实机会时用例子对应答复，再决定其余条件愿意让多少。",
    ],
    evidence_label: "Gati 与 Asher 2001 · 预筛、深入探索和选择",
    match_rules: { signals: ["allHigh"] },
  },
  {
    id: "whose-priority", group: "E",
    title: "被别人认可的选择，也可能缺少你想过的日常",
    body: [
      "一个方向头衔清楚，身边的人容易理解它为什么值得选。你真正期待的却可能是每天有一段时间独立解决问题，或者亲眼看见产品怎样被使用。这些细节往往很少出现在别人评价职业时的话里。",
      "先写清身边人看重这个机会的什么，再写出你愿意长期重复的工作。拿一份实际岗位任务核对第二条，保留这两种理由。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { signals: ["openGoal"] },
  },
  {
    id: "review-with-new-evidence", group: "E",
    title: "兴趣变了，有时是你第一次看清整份工作",
    body: [
      "刚进一个领域时，能够接触到的往往只有分配给新人的步骤。后来自己对接使用者、做独立判断，才发现原先以为枯燥的工作有另一面。也可能在看见完整流程后，才发现喜欢的是其中很小的一段。",
      "把当前的判断写成一条可回看的记录，注明根据哪次任务得出。下一次拿到作品反馈或接触真实分工时，再看是哪一条发生变化。",
    ],
    evidence_label: "Sampson 等 2023 · 职业决策的认知信息加工理论",
    match_rules: { stages: ["employed"], signals: ["changedDirection"] },
  },
];


export function getProfileInsights(id: string) {
  if (!Object.prototype.hasOwnProperty.call(profileCards, id)) throw new Error(`Missing Career94 insight profile: ${id}`);
  return profileCards[id as keyof typeof profileCards];
}
