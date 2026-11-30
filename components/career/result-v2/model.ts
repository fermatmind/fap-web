import { RIASEC_DIMENSIONS, type RiasecCode, type ExposureTier, type Career94Entry, type Career94Recommendation } from "@/content/career94/schema";

export const interests = {
  R: ["现实型", "动手实操", "把构想做成可检查的实物或原型", "反复操作、组装或检修设备"],
  I: ["研究型", "研究思考", "拆解异常原因、比较解释并用资料验证", "长时间独立查资料或排查异常"],
  A: ["艺术型", "构思创造", "为同一需求构思不同方案并调整表达", "频繁改稿、反复构思不同表达"],
  S: ["社会型", "辅导助人", "教别人独立完成一件事并根据反馈改进", "持续答疑、辅导或安抚他人情绪"],
  E: ["企业型", "说服推动", "推动不同意见形成明确的行动方案", "频繁外联、推介和说服"],
  C: ["常规型", "流程整理", "给复杂材料建立可复查的清单和流程", "反复录入、归类和检查记录"],
} as const;
export { RIASEC_DIMENSIONS };

export const styles = [
  { id: "coordination", name: "过程中的协作频率", low: "独立分段推进", high: "高频实时协同" },
  { id: "method_discretion", name: "选择工作方法的自由度", low: "明确规范流程", high: "自主定义做法" },
  { id: "task_switching", name: "任务切换频率", low: "单线程深度专注", high: "多线程穿插" },
  { id: "external_contact", name: "对外沟通频率", low: "对内后台交付", high: "直面客户沟通" },
  { id: "physical_activity", name: "工作中的身体活动", low: "固定工位案头", high: "多点走动现场" },
] as const;
export const conditions = [
  { id: "predictable_hours", name: "工时可预期性", question: "排班提前多久确认？最近一次临时改班如何处理？" },
  { id: "learning_support", name: "学习支持", question: "入职前半年实际有哪些导师时间、培训或学习预算？" },
  { id: "visible_benefit", name: "看得见的工作成效", question: "你们怎么知道一次交付解决了问题？能举例吗？" },
  { id: "stable_income", name: "收入稳定性", question: "固定和浮动薪资各占多少，如何结算？" },
  { id: "advancement_path", name: "清晰的晋升路径", question: "不带团队的专业岗位如何晋升？最近有哪些实际例子？" },
  { id: "flexible_location", name: "地点灵活性", question: "常态在哪里办公？哪些工作必须到场？" },
] as const;

export const contextOptions = {
  career_stage: { student: "在读或准备选专业", entry: "准备进入职场", employed: "已工作，考虑在原领域发展", transition: "在找工作或考虑转行" },
  experience: { none: "没有", under_2: "不到两年", two_to_five: "两到五年", over_5: "五年以上" },
  education: { secondary_or_less: "中学或更早阶段", vocational: "职业教育、学徒制或其他专科训练", degree: "本科或同等学位", postgraduate: "研究生或同等学位" },
  exploration_goal: { first_direction: "第一个专业或工作方向", adjacent_move: "能用上已有经验的方向", new_field: "不同领域的新方向", open: "先看看有哪些方向" },
  training_budget: { none: "暂时不安排额外学习", up_to_3m: "最多三个月", up_to_12m: "最多一年", over_12m: "可以超过一年" },
  experience_areas: { analysis: "研究或分析", making: "制作、设计或现场操作", support: "教学、服务或支持他人", business: "商务、推广或组织协调", operations: "记录、流程或运营", none: "没有特别想保留的一类" },
  night_shifts: { accept: "可以考虑", cannot: "目前不能" },
  travel: { accept: "可以考虑", cannot: "目前不能" },
} as const;
export const contextNames = {
  career_stage: "当前阶段", experience: "全职经验", education: "最高已完成教育", exploration_goal: "这次比较目标",
  training_budget: "补学预算", experience_areas: "想延续的经验", night_shifts: "定期夜班", travel: "频繁过夜出差",
} as const;
export type Context = { [K in keyof typeof contextOptions]: keyof (typeof contextOptions)[K] | null };
export const contextKeys = Object.keys(contextOptions) as (keyof Context)[];
export function contextLabel<K extends keyof Context>(field: K, value: Context[K]) {
  return value == null ? "未作答 · 尚不确定" : (contextOptions[field] as Record<string, string>)[String(value)];
}
export type StyleId = typeof styles[number]["id"];
export type ConditionId = typeof conditions[number]["id"];
export type Score = number | null;
export type ScoreMap<K extends string> = Readonly<Record<K, Score>>;
export type Track = "T" | "G" | "S";
export type Answers94 = { interest: ScoreMap<RiasecCode>; style: ScoreMap<StyleId>; value: ScoreMap<ConditionId>; context: Context };
// Read the server's scored result without scoring the questionnaire again.
export type CareerProfilePayload = {
  form_version: "career_v1";
  model_version: "career_profile_v1";
  axes: {
    interest: Record<RiasecCode, { score: Score }>;
    style: Record<StyleId, { score: Score }>;
    value: Record<ConditionId, { score: Score }>;
  };
  context: Context;
};
export function fromCareerProfile(result: CareerProfilePayload): Answers94 {
  function scores<K extends string>(keys: readonly K[], source: Record<K, { score: Score }>): ScoreMap<K> {
    return Object.fromEntries(keys.map(key => [key, source[key].score])) as ScoreMap<K>;
  }
  return {
    interest: scores(RIASEC_DIMENSIONS, result.axes.interest),
    style: scores(styles.map(axis => axis.id), result.axes.style),
    value: scores(conditions.map(axis => axis.id), result.axes.value),
    context: result.context,
  };
}
export type Trial = { title: string; instruction: string; reflection: string };
export type SourceFacet = { text: string; status: "已证实" | "待确认" | "冲突待查" };
export type Job = {
  slug: string; name: string; recommendation?: Career94Recommendation; scene: string; sceneLabel?: string; categories: readonly string[];
  tier: ExposureTier; tasks: string[]; trial: Trial; preparation?: { raw: string[]; gate: Career94Entry | "verified-route" | "unknown"; reasons: string[] };
  pay?: string; outlook?: string;
};
export const isSpecialized = (job: Pick<Job, "tier" | "preparation">) =>
  job.tier === "specialized_track" || job.preparation?.gate === "advanced";
export const specializedLabel = "高专业壁垒 · 需核实对口学科或长周期训练";
export type RoleNotes = {
  positioning?: string;
  skills?: readonly string[];
  chinaEntry?: { text: string; source?: string };
  search: string;
  source: string;
  rewarding?: string;
  repetitive?: string;
  skill?: string;
  sample?: string;
  check?: string;
  tradeoff?: string;
  trialInstruction?: string;
};
export type Direction = Job & {
  reading?: { daily: string; skills: string[]; notes?: RoleNotes; comparisons: { href: string; title: string }[] };
  lane: "A" | "B" | "sample"; freeSample: boolean; warnings: string[]; adjacent: boolean;
  siblings: { slug: string; name: string; task: string }[]; distinction?: string;
  workStyle: SourceFacet[]; workConditions: SourceFacet[]; questions: string[];
};
export function readingRoles(directions: readonly Direction[]) {
  const primary = [
    ...directions.filter(job => job.lane === "A").slice(0, 3),
    ...directions.filter(job => job.lane === "sample" && !isSpecialized(job)),
  ];
  const secondary = directions.filter(job => job.lane === "B" || (job.lane === "sample" && isSpecialized(job))).slice(0, 4);
  return { primary, secondary };
}
export type Shape = {
  protected: boolean; flat: boolean; missing: boolean; mean: number | null; sd: number | null; purchase_eligible: boolean;
  label: string; headline: string; note: string;
};
export type BaseReport = { id: string; interest: ScoreMap<RiasecCode>; shape: Shape };
export type ProtectedReport = BaseReport & { kind: "protected"; boundaries: string[] };
export type FreeReportData = BaseReport & { kind: "free"; directions: Job[]; signals: { styles: number; priorities: number; limits: number } };
export type HistoryCase = { id: string; name: string; field: string; href: string; work: string; context: string; trial: string;
};
export type DeepReportData = BaseReport & {
  historyCase: HistoryCase;
  archetype: import("@/content/career94/schema").Career94Archetype;
  kind: "deep"; track: Track; actualTrack: Track; answers: Answers94; directions: Direction[]; diagnosis: string;
  defaultConditions: ConditionId[];
};
export type Report = ProtectedReport | FreeReportData | DeepReportData;
export const band = (score: number) => score <= 35 ? "low" : score >= 65 ? "high" : "neutral";
export const hardLimits = (context: Context) => [
  { key: "night_shifts", label: "定期夜班", question: "这个岗位是否要求定期夜班？最近一次轮班如何安排？" },
  { key: "travel", label: "频繁过夜出差", question: "过去一个月实际需要过夜出差几次？通常多久？" },
].filter(item => context[item.key as "night_shifts" | "travel"] === "cannot");
export const rankInterests = (values: ScoreMap<RiasecCode>) => RIASEC_DIMENSIONS.flatMap(code => {
  const score = values[code];
  return score == null ? [] : [{ code, score }];
}).sort((a, b) => b.score - a.score);
export function interestCodeSummary(values: ScoreMap<RiasecCode>, shape: Shape) {
  const ranked = rankInterests(values);
  const complete = ranked.length === RIASEC_DIMENSIONS.length && !shape.missing;
  const tied = complete && ranked.slice(1, 4).some(({ score }, index) => score === ranked[index].score);
  return { ranked, complete, codes: complete && !shape.flat && !tied ? ranked.slice(0, 3).map(({ code }) => code) : [] };
}
export const displayScore = (score: number | null) => score == null ? "未计分" : String(Math.round(score));
export const previewPath = "/zh/career/assessment/preview-v2";
export const previewLink = (index: number, deep: boolean, lens?: Track) =>
  `${previewPath}?preset=${index + 1}&view=${deep ? "deep" : "free"}${lens ? `&lens=${lens}` : ""}`;
export const presetLabels = ["T · 跨行转型", "G · 原领域深耕", "S · 在校与初入职场", "R · 免单保护"] as const;
export const trackNames = { T: "跨行转型", G: "原领域深耕", S: "在校与初入职场" } as const;
export const interestRules = "费马呈现规则 · 完整六轴 SD < 10 时并列试做；近分差 ≤ 5 保留并列。个人分数只在题本内比较。";
export const flatDisclosure = "本次六维兴趣分布较接近。深度报告不提供唯一兴趣排名，按六条真实场景用你的工作偏好和底线核查，并给出一周试做办法。";
