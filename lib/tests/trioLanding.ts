import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { SCALE_CANONICAL_SLUG_MAP as slugs } from "@/lib/assessmentSlugMap";
import { getPublicIqEntry } from "@/lib/iq/publicEntry";
import { loadFixedSample } from "@/lib/reports/fixedSamples";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { extendedProfiles, loadExtendedSamples, type ExtendedKind } from "./extendedAssessmentLanding";

export type TrioKind = "big5" | "iq" | "enneagram" | ExtendedKind;
type Detail = [title: string, body: string, href?: string, anchor?: string];
type Card = [code: string, ...Detail];
type PercentileRow = {key: string; percentile: number | null};
type Fact = [label: string, value: string];
type Scenario = [label: string, ...Detail];
export type Sample = { label: string; caption: string; note: string; rows: { key: string; name: string; value: number; limit?: number }[]; artwork?: string; url?: string; count?: [number, number] };
export type Profile = {
  name: string; subheading: string; facts: Fact[];
  h1?: string; seoTitle?: string; seoDescription?: string; startLabel?: string; entryNote?: string;
  hero: string; intro: string; benefits: Detail[]; insight: Detail;
  explorer: [string, string, string][]; matrix: [string, string]; cards: Card[];
  scenarios: Scenario[]; faq: [string, string][]; science: Detail[]; link: [string, string];
};

export function findTrioKind(slug: string): TrioKind | null {
  switch (slug) {
    case slugs.BIG5_OCEAN: return "big5";
    case slugs.IQ_RAVEN: return "iq";
    case slugs.ENNEAGRAM: return "enneagram";
    case slugs.EQ_60: return "eq";
    default: return null;
  }
}

export const trioRoutes = {big5: "/zh/tests/" + slugs.BIG5_OCEAN, iq: "/zh/tests/" + slugs.IQ_RAVEN, enneagram: "/zh/tests/" + slugs.ENNEAGRAM,
  jung: "/zh/tests/jung-test", disc: `/zh${DISC_LANDING_PATH}`, eq: "/zh/tests/" + slugs.EQ_60};
const big5Hub = "/zh/personality/big-five";
const enneagramHub = "/zh/personality/enneagram";

export const trioProfiles: Record<TrioKind, Profile> = {
  ...extendedProfiles,
  big5: {
    name: "大五人格", subheading: "看懂性格中的五种倾向",
    startLabel: "免费开始 90 题大五人格测试",
    entryNote: "无需注册或填写邮箱。交卷免费查看 OCEAN 五维分数。",
    facts: [["现役题本", "90 题"], ["预计用时", "约 11 分钟"], ["免费结果", "OCEAN 五维分数"]],
    hero: "喜欢聊天，也可能不爱热闹。分别看看开放性、尽责性、外向性、宜人性和神经质五项倾向。",
    intro: "费马测试（FermatMind）大五人格按 OCEAN 模型自评 90 题，约 11 分钟。免注册、免填邮箱，免费查看五维分数。计分方式公开，完整报告可按次购买。",
    benefits: [["先看五维的位置","五个维度各自有程度。比较整体轮廓，找出最想了解的一两个维度。"],["同一维度，可以有不同表现","外向性涉及合群、表达、活力等不同面向。把一个总分拆开看，往往更容易理解自己。"],["把结果放回生活里","同一人在熟人聚会和陌生会议里的表现可以不同。选一个场景回想，核对分数是否说得通。",big5Hub, "浏览 OCEAN 五维与 30 个侧面"]],
    insight: ["喜欢聊天，却不爱热闹？","有人愿意组织小组讨论，却不喜欢嘈杂的聚会。把你在熟悉小组、公开发言和大型活动里的表现分开，外向性的几个面向就更容易读懂。"],
    explorer: [["合群","你更喜欢独处，还是和熟人一起做事？","回想同一周里一次主动邀约和一次想独处的时刻，看看差别来自谁在场。"],["表达","你会主动说出意见，即使别人看法不同吗？","比较熟悉话题和陌生话题里的表现，分开考虑熟悉程度与开口意愿。"],["刺激偏好","你更愿意去热闹的现场，还是找安静的地方聊天？","两个人都爱聊天，也可能对人群密度、声音和活动节奏有不同偏好。"]],
    matrix: ["OCEAN 五维人格图鉴","每个维度都是连续谱。左右两端都可以有适用的场合。"],
    cards: [
      ["O","开放性","面对陌生事物，你更常主动尝试，还是先用熟悉的方法把事情做稳？",big5Hub+"/openness"],
      ["C","尽责性","任务很多时，你会先排计划，还是做到关键处再决定下一步？",big5Hub+"/conscientiousness"],
      ["E","外向性","在表达、社交和活动节奏上，你更常在哪些场合主动靠近人群？",big5Hub+"/extraversion"],
      ["A","宜人性","出现分歧时，你会优先维护关系，还是先把不同意见放到桌面上？",big5Hub+"/agreeableness"],
      ["N","神经质","碰到不确定的消息，你的情绪反应有多快？多长时间能回到原有节奏？",big5Hub+"/neuroticism"],
    ],
    scenarios: [["01","了解自己的反差","选一个你认同的表现，再找一次例外。比较两次的场景、人物和任务。",big5Hub, "对照五维人格的日常行为"],["02","调整做事习惯","如果你不容易启动任务，试着把第一步缩到十分钟。一周后比较在哪些任务上有帮助。",big5Hub+"/conscientiousness", "查看尽责性与计划习惯"],["03","说清相处偏好","用一句具体请求替代性格标签，例如「讨论前给我十分钟整理思路」。",big5Hub+"/extraversion", "查看外向性与沟通偏好"]],
    faq: [
      ["大五人格测试测什么？", "它用 OCEAN 五个连续维度描述日常倾向，适合比较你在探索、做事、互动、协作和应对压力时的常见表现。"],
      ["90 题要多久，哪些结果免费？", "约 11 分钟，无需注册或填写邮箱。开放性、尽责性、外向性、宜人性和神经质的基础分数免费。想细看五维、侧面与行动建议，可按次购买完整报告。"],
      ["分数越高越好吗？", "每个维度的两个方向都有适用情境。比如喜欢结构可以帮助安排多项任务，喜欢临场调整则可能在不确定环境里更自在。"],
      ["百分位和百分制有什么区别？", "量尺分描述题本内的位置。百分位表示在指定比较样本中的相对位置，只有报告明确有适用参照时才能按百分位读。"],
      ["大五和 MBTI 有什么区别？", "大五展示五组连续倾向。MBTI 从四组偏好帮助理解类型。结果可以各自帮助观察经历，不能互相换算。"],
      ["能用大五决定适合什么职业吗？", "可以用结果提出问题，例如自己偏好怎样的协作或计划节奏。岗位能力、兴趣、条件和实际经历需要分别验证。"],
      ["大五人格测试适合用于专业评估吗？", "这份自评适合回顾日常习惯。临床评估和招聘决策需要使用有相应证据的专业流程，并结合其他资料。"],
    ],
    science: [["从作答到五维","正向题按原值计入，反向题按 6 − x 换算。先算面向均分，再平均该维度的六个面向。缺可用参照时，默认量尺换算为 25 × (维度均分 − 1)。例如均分 4.2 对应 80/100。"],["如何读面向","现行 90 题覆盖 30 个侧面，每个维度包含六个。侧面帮助比较同一维度下不同的具体习惯。"],["比较样本与边界","分数反映本次自评。参考样本、版本和可比较性要对应报告声明。页面不按总分给出人格好坏、临床判断或职业能力。",big5Hub+"/methodology", "阅读大五计分与常模说明"],
      ["信度、效度与用途", "了解重复测量的一致性，以及证据如何支持结果的具体用途。", "/zh/reliability-validity", "了解人格测评的信度与效度"],
    ],
    link: ["浏览大五人格百科",big5Hub],
  },
  iq: {
    name: "智商测试", subheading: "挑战图形、数字、逻辑与语言推理",
    startLabel: "免费开始 52 题",
    entryNote: "免注册、免填邮箱。交卷后立即免费看答对题数和正确率。",
    facts: [["综合推理", "52 题"], ["预计用时", getPublicIqEntry("zh").durationLabel], ["免费结果", "答对题数和正确率"]],
    hero: "从图形规律、空间和数字题，到逻辑与语言推理，也包含工作记忆、规划和注意辨别任务。",
    intro: "这份在线智力测试包含 42 道核心推理题和 10 道补充任务，预计约 30 分钟。答对题数和正确率免费查看，完整报告可按次购买。",
    benefits: [
      ["先读懂这次成绩", "答对 34 道就是 34/52，正确率约 65.4%。这个比例说明你做对了多少题，无法告诉你有多少人排在你后面。"],
      ["分题型看，先看各组题量", "例如视觉空间题答对 4/8，工作记忆题答对 2/4，都是 50%。两组题量和任务不同，适合用来找复盘线索，单次百分比不足以判断哪项能力更强。"],
      ["把结果变成一次具体练习", "比如图形题总在旋转和镜像之间犹豫，下次就先盯住一个角，检查它向哪边移动，再用另一行验证。可以先读公开报告，看看分项怎样展示。", "/zh/reports/samples/iq52", "查看 52 题公开报告样张"],
    ],
    insight: ["图形矩阵推理示例","先试做一道不计分的图形推理题。观察同一行的形状，再从左到右数一数每格有几个，找出空格该填的图形。"],
    explorer: [],
    matrix: ["图形推理常用的四种观察","把复杂画面分成可以检查的变化。下列是解题思路，不代表报告额外测量四项能力。"],
    cards: [["01","数量","先数元素个数或黑白数量，看它们是否按行或按列递增。"],["02","位置","试着只看一个元素，跟踪它横移、纵移或绕中心转动的轨迹。"],["03","方向","将图形与前一格叠在脑中，检查是旋转、镜像，还是改变了图形本身。"],["04","组合","比较两格共有和各自独有的元素，检查第三格是相加、合并还是消去。"]],
    scenarios: [["01","第一次做矩阵题","先做上面的教学题，确认自己能复述规则，再进入完整题本。","#trio-insight", "先练一道原创图形矩阵题"],["02","想试多种题型","同一份题本包含数值与语言推理，可以和图形题一起体验。","#choose-version", "开始 52 题"],["03","看懂自己的成绩","先看答对题数和正确率，再看本次各题型表现。", "/zh/articles/iq-test-score-and-limits-explained", "了解智商测试成绩的读法"]],
    faq: [
      ["智商测试免费吗？交卷后能马上看结果吗？", "作答免费，无需注册或填写邮箱。交卷后立即免费看答对题数和正确率，完整报告可按次购买。"],
      ["智商测试题有哪些类型？", "42 道核心题覆盖模式、空间、数值、逻辑和语言推理，另有 10 道工作记忆、规划与注意辨别任务。"],
      ["这份在线智商测试要做多久？", "52 题预计约 30 分钟，全卷不限时。记忆题会短暂显示需要记住的内容，随后作答。"],
      ["开始前需要准备什么？", "用能清楚显示题目的设备，留出一段少受打扰的时间。可先做本页不计分的矩阵示例，熟悉操作。"],
      ["可以重做这份智商测试吗？", "可以。重复同一份题本时，你可能记得题目或规律，比较两次正确率时要考虑练习效应。"],
      ["语言会影响结果吗？", "会。文字题需要理解指令和题意。尽量使用自己熟悉的语言，并留意不同语言的解读条件。"],
      ["可以用来判断儿童的智力水平吗？", "这份题本没有儿童年龄常模。如果需要教育安排或正式评估，请查看适龄工具和专业施测要求。"],
      ["智商测试结果怎么算？", "每题答对得 1 分。答对题数除以 52 就是正确率，例如答对 34 题约为 65.4%。这个比例只描述本次作答，无法换算成常模 IQ 或人群百分位。"],
      ["练熟这种题就表示智力提高了吗？", "熟悉规律后，重新做同类题更顺手很常见。题型熟练度、练习记忆和一般能力变化是不同的判断。"],
      ["能用结果作筛选或专业评估吗？", "这是一份线上推理练习，适合了解本次题组表现。临床、学校安置或职业选拔应采用有合适标准和规范流程的专业评估。"],
    ],
    science: [["正确率","正确率 = 答对题数 ÷ 题目总数 × 100%。例如 39 ÷ 52 × 100% = 75%。题数不同要用各自分母。"],["统一计分","每题答对计 1 分，答错计 0 分。年龄、性别和目前的主要状态均为选填。题本中有 8 道题获 AREALME 授权使用。"],["结果怎么用","先回看本次观察规则和作答过程。正式智力测评需要适用的常模与标准化施测，不能从单题或网页结果推断。","/zh/method-boundaries", "了解线上推理练习与专业测评的区别"]],
    link: ["查看 52 题报告样张","/zh/reports/samples/iq52"],
  },
  enneagram: {
    name: "九型人格", subheading: "理解行为背后的不同动机",
    startLabel: "免费开始 105 题九型人格测试",
    entryNote: "无需注册或填写邮箱。交卷免费查看九项分数和领先候选。",
    facts: [["现役题本", "105 题"], ["预计用时", "约 12 分钟"], ["免费结果", "九项分数与候选"]],
    hero: "同样是反复检查，有人想把细节做好，有人想确认风险。用九个分数比较你的常见动机。",
    intro: "费马测试（FermatMind）九型人格用 105 题自评九类动机，约 12 分钟。免注册、免填邮箱，免费看九项分数与候选。计分方式公开，完整报告可按次购买。",
    benefits: [["看全九型如何分布","从九项同时看起，找出值得对照的候选。分数反映本次作答与描述的相符程度。"],["再比较接近的候选","看前两项各自最在意什么。分数贴得近，可以暂时保留两种理解。"],["用事例分辨动机","回想自己在哪些情境反复这样做，也留意不符合的一次，再到百科读更具体的区分。",enneagramHub, "浏览九型人格动机百科"]],
    insight: ["同样反复检查，是在追求什么？","出发前，有人反复检查标准，有人想确认备用方案，还有人想让同行的人安心。相同的外在动作可以来自不同考虑。"],
    explorer: [["把事情做好","我想确认事情符合自己认可的标准。","如果没人在意，自己还会检查到同样细吗？"],["先确认风险","我担心有没预料到的状况，想知道出了问题怎么办。","准备好备用方案后，是否更容易安心停止检查？"],["照顾同行的人","我想确保同伴有需要时能得到帮助。","如果这次自己独行，还会检查这些细节吗？"]],
    matrix: ["九型人格动机图鉴","每张卡给的是一个观察方向。先读最有共鸣和最难区分的两项。"],
    cards: [
      ["1","一号 · 改进","留意标准和错误，想把事情做得更妥当。"],
      ["2","二号 · 支持","容易留意别人需要什么，愿意投入关系。"],
      ["3","三号 · 达成","看重进展和成效，经常围绕目标安排精力。"],
      ["4","四号 · 真实","重视感受的独特性，想让选择符合自己。"],
      ["5","五号 · 理解","倾向先独立观察并理清，保留思考空间。"],
      ["6","六号 · 确认","关注风险、承诺和可以依靠的支持。"],
      ["7","七号 · 选择","喜欢打开新的选项，给生活留出活动空间。"],
      ["8","八号 · 自主","重视边界与决断，愿意直接面对冲突。"],
      ["9","九号 · 和谐","留意彼此能否相处舒服，愿意缓和紧张。"],
    ],
    scenarios: [["01","候选只差一点","各找一个支持案例和一个不符合的例子，比较做同一件事时你的顾虑是什么。",enneagramHub, "对照九类动机与接近的候选"],["02","和人产生误会","先问对方想保护什么，再说清自己的在意之处。别只用候选类型替人作答。",enneagramHub, "比较九型在关系中的反应"],["03","隔一段时间再比较","先记下今天依据的经历。换了情境或近期状态变化时，再看看哪些动机仍然经常出现。","#trio-method", "阅读九型候选分数的计分方式"]],
    faq: [
      ["九型人格测试测什么？", "它用九类动机描述帮助你比较本次自我观察。重点是行为背后反复出现的考虑，而非用单个行为决定类型。"],
      ["105 题要多久，哪些结果免费？", "约 12 分钟，无需注册或填写邮箱。九类动机分数和领先候选免费查看。想进一步了解候选动机、关系模式与成长建议，可按次购买完整报告。"],
      ["九型人格测试适合用于专业评估吗？", "这份自评适合回顾行为背后的动机。临床评估或人员筛选应由合格人员结合访谈及适用的专业工具完成。"],
      ["最高两项接近怎么读？", "先把两项当候选。分别回想最近几次做同一类决定时的顾虑，并保留无法区分的情况。图表上的显示值可能经过舍入。"],
      ["侧翼能靠第二名直接确定吗？", "不能直接把第二名当侧翼。传统解释里侧翼是主型相邻类型，仍需结合报告条件和具体经历。"],
      ["能用九型判断他人的人格吗？", "可以用框架提出更好的问题。别人做同一件事可能有与你不同的动机，宜让对方自己描述当时的考虑。"],
    ],
    science: [["105 题怎样计分","定向五点作答为 −2 到 2。示意原量尺 R = Σ(x × w) ÷ Σ|w|，展示值 P = round[25 × (R + 2)]。例如 R = 0.8 → P = 70。"],["分差在说什么","比较同一次答卷中候选描述的相对突出程度。整数显示接近不代表底层同分，也不等于两种动机的固定比例。"],["使用边界","候选用于回顾动机和情境。九型相关研究的信效度证据并不一致，页面不据此作人格障碍、临床或人员筛选判断。",enneagramHub, "查看九型理论与类型目录"]],
    link: ["浏览九型人格百科",enneagramHub],
  },
};

const bigNames: Record<string,string> = {O:"开放性", C:"尽责性", E:"外向性", A:"宜人性", N:"神经质", E2:"合群", E3:"自信主张", E5:"刺激追求", C2:"条理性", C3:"责任感", C5:"自律"};
const enneaNames = ["一号","二号","三号","四号","五号","六号","七号","八号","九号"];
const makeRows = (keys: readonly string[], names: Record<string,string>, values: number[]) =>
  keys.map((key, i) => ({key, name:names[key] ?? key, value:values[i]}));

export async function loadTrioSamples(kind: TrioKind, locale: DisplayLocale = "zh"): Promise<Sample[]> {
  if (kind === "jung" || kind === "disc" || kind === "eq") return loadExtendedSamples(kind, locale);
  const reportLocale = locale === "en" ? "en" : "zh";
  if (kind === "big5") {
    const report = await loadFixedSample("big5", reportLocale);
    const projection = report?.big5_public_projection_v1 as {
      trait_vector?: PercentileRow[];
      facet_vector?: PercentileRow[];
    } | undefined;
    const rows = (source: PercentileRow[] | undefined, keys: string[]) => keys.flatMap(key => {
      const value = source?.find(row => row.key === key)?.percentile;
      return typeof value === "number" && Number.isFinite(value) ? [{key, name:bigNames[key] ?? key, value}] : [];
    });
    const views: [string,string,PercentileRow[] | undefined,string[]][] = [
      ["五维概览","五个连续维度（参考百分位）",projection?.trait_vector,["O","C","E","A","N"]],
      ["细看外向性","同一维度的不同面向",projection?.facet_vector,["E2","E3","E5"]],
      ["细看尽责性","条理性与自律可以不同",projection?.facet_vector,["C2","C3","C5"]],
    ];
    return views.map(([label, caption, source, keys]) => ({
      label, caption, rows:rows(source,keys), url:"/zh/reports/samples/big5", note:"固定公开样张。数值为该样张的参考百分位，详见样张中的比较口径。",
    }));
  }
  if (kind === "enneagram") {
    const report = await loadFixedSample("enneagram", reportLocale);
    const vector = (report?.enneagram_public_projection_v2 as {scores?:{all9_profile?:{type:string;score_norm:number}[]}} | undefined)?.scores?.all9_profile;
    const keys = enneaNames.map((_,i)=>String(i+1));
    const names = Object.fromEntries(keys.map((key,i)=>[key,enneaNames[i]]));
    const sampleRows = (vector ?? []).map(({type,score_norm})=>({key:type,name:names[type],value:score_norm}));
    const candidates = [...sampleRows].sort((a,b)=>b.value-a.value).slice(0,3);
    return [
      {label:"固定公开样张", caption:"先对照领先候选", note:candidates.length === 3
        ? `样张候选依次为${candidates.map(row=>row.name).join("、")}，前两项相差 ${(candidates[0].value-candidates[1].value).toFixed(2)} 分。`
        : "打开公开报告查看候选说明。",url:"/zh/reports/samples/enneagram",rows:sampleRows},
      {label:"单项突出", caption:"二号明显高于其他项", note:"教学演示数据。可先探索二号描述，再找一次不符合的经历。",rows:makeRows(keys,names,[54,85,48,39,56,50,42,46,58])},
      {label:"多项接近", caption:"几个候选差别很小", note:"教学演示数据。保留几条线索，别用细微分差急着定型。",rows:makeRows(keys,names,[63,62,60,62,61,59,60,61,60])},
    ];
  }
  return [{
    label: "成绩怎么读",
    caption: "虚构示例 · 52 题",
    note: "34 ÷ 52 ≈ 65.4%。这个示例用来说明正确率的计算方式。",
    rows: [],
    count: [34, 52],
  }];
}
