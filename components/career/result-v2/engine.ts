import { last } from "@/lib/browser/compat";
import type { Career94Candidate, Career94Occupation, Career94Recommendation, RiasecCode } from "@/content/career94/schema";
import registry from "@/content/career94/archetypes-registry.json";
import { RIASEC_DIMENSIONS, band, conditions, contextLabel, displayScore, hardLimits, interests, rankInterests, styles,
  type Answers94, type ConditionId, type Context, type Direction, type ScoreMap, type Shape, type Track, type Trial } from "./model";

export type CareerAssets = {
  entries: readonly Career94Candidate[];
};

export function bindCareer94Catalog(
  catalog: readonly Career94Occupation[],
  profiles: Readonly<Record<string, Career94Recommendation>>,
): CareerAssets {
  const seen = new Set<string>();
  const entries = catalog.map(row => {
    const slug = row.canonical_slug;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) throw new Error(`Invalid or duplicate Career94 slug: ${slug}`);
    seen.add(slug);
    const recommendation = Object.prototype.hasOwnProperty.call(profiles, slug) ? profiles[slug] : undefined;
    if (recommendation && (
      !recommendation.basis.trim() || recommendation.activities.length < 1 || recommendation.activities.length > 3 ||
      new Set(recommendation.activities).size !== recommendation.activities.length ||
      !recommendation.activities.every(code => RIASEC_DIMENSIONS.includes(code))
    )) throw new Error(`Invalid Career94 activity evidence: ${slug}`);
    if (recommendation && !["open", "major_bound", "advanced"].includes(recommendation.entry)) {
      throw new Error(`Invalid Career94 entry tier: ${slug}`);
    }
    return { ...row, slug, scene_cluster: row.scene_cluster ?? slug, recommendation };
  });
  const aliases = new Set(entries.filter(job => job.recommend_alias_of).map(job => job.slug));
  for (const job of entries) {
    const target = job.recommend_alias_of;
    if (target && (!seen.has(target) || aliases.has(target))) throw new Error(`Invalid Career94 recommendation alias: ${job.slug}`);
  }
  for (const slug of Object.keys(profiles)) if (!seen.has(slug)) throw new Error(`Unknown Career94 profile slug: ${slug}`);
  return { entries };
}

export function hasTaskExperience(job: Career94Candidate, experience: Context["experience_areas"]): boolean {
  return experience != null && experience !== "none" && (job.recommendation?.experience.includes(experience) ?? false);
}

export function classifyInterest(interest: ScoreMap<RiasecCode>): Shape {
  const ordered = rankInterests(interest);
  const k = ordered.length;
  // Scale the scorer's four-decimal output to integers before checking equality at the thresholds.
  const scaled = ordered.map(axis => Math.round(axis.score * 10000));
  const total = scaled.reduce((sum, score) => sum + score, 0);
  const dispersion = k * scaled.reduce((sum, score) => sum + score ** 2, 0) - total ** 2;
  const mean = k ? total / (k * 10000) : null;
  const sd = k ? Math.sqrt(dispersion) / (k * 10000) : null;
  const missing = k !== RIASEC_DIMENSIONS.length;
  const flat = !missing && dispersion < (100000 * k) ** 2;
  const base = { missing, protected: missing, mean, sd, flat, purchase_eligible: !missing };
  if (missing) return { ...base, label: "有效作答不足",
    headline: "完成全部兴趣题后再看结果",
    note: "至少一个兴趣维度缺少有效作答。" };
  if (flat) return { ...base, label: total >= 650000 * k ? "平缓 · 整体偏高" : "平缓 · 整体居中",
    headline: "多类活动都值得一试，先用两种任务比较真实感受", note: "分布接近，先保留并列入口，后续再用真实工作安排与现实条件做减法。" };
  const [first, second, third] = ordered;
  const text = (axis: typeof first) => `「${interests[axis.code][1]}（${displayScore(axis.score)}）」`;
  if (Math.round(first.score * 10000) - Math.round(second.score * 10000) <= 50000) return { ...base, label: "首位近分并列", headline: `${text(first)}与${text(second)}并列领先`, note: "两类活动都值得先看，用实际任务区分偏好。" };
  if (Math.round(second.score * 10000) - Math.round(third.score * 10000) <= 50000) return { ...base, label: "主轴突出 · 次位近分", headline: `${text(first)}是主轴，${text(second)}与${text(third)}都值得对照`, note: "次位分差 ≤ 5。先看看同样的主轴在不同交付里会怎么用。" };
  return { ...base, label: "清晰分化", headline: `你更愿意把精力投向${text(first)}`, note: `可以先试着${interests[first.code][2]}，再看愿不愿继续。` };
}

export function career94Archetype(answers: Answers94, shape = classifyInterest(answers.interest)) {
  const { rules, entries } = registry;
  const scored = rules.work_mode.axes.map(axis => answers.style[axis as keyof Answers94["style"]])
    .filter((value): value is number => value !== null);
  const mean = scored.length ? scored.reduce((sum, n) => sum + n, 0) / scored.length : null;
  const mode = mean === null ? rules.work_mode.when_all_missing :
    mean < rules.work_mode.focus_max_exclusive ? "focus" : "collab";
  const [first, second] = rankInterests(answers.interest);
  const core = first && second && Math.round((first.score - second.score) * 10000) > rules.core.single_lead_gap_exclusive * 10000
    ? first.code : `${first?.code ?? ""}${second?.code ?? ""}`;
  const id = shape.protected ? "protected" : shape.flat ? (shape.mean! >= rules.flat.high_mean_min_inclusive ? "flat_high" : "flat_mid") : `${core}_${mode}`;
  const entry = entries.find(item => item.id === id);
  if (!entry) throw new Error(`Missing Career94 archetype ${id}`);
  return entry as import("@/content/career94/schema").Career94Archetype;
}

// Keep the ordinal relevance score primary. Use the original four-decimal scores for ties.
const ranking = (scores: ScoreMap<RiasecCode>, assets: CareerAssets, answers?: Answers94, useExperience = false) => {
  const ordered = rankInterests(scores).map(({ code }) => code);
  return assets.entries.flatMap(job => {
    const profile = job.recommendation;
    if (!profile || job.recommend_alias_of) return [];
    let relevance = 0;
    let strength = 0;
    profile.activities.forEach((code, index) => {
      const weight = [4, 2, 1][index];
      const position = ordered.indexOf(code);
      if (position >= 0) relevance += weight * Math.max(0, 3 - position);
      strength += weight * Math.round((scores[code] ?? 0) * 10000);
    });
    const experience = Number(Boolean(answers && useExperience && hasTaskExperience(job, answers.context.experience_areas)));
    const conflict = Number(Boolean(answers && conflictsFor(answers.style, profile.work).length));
    return [{ job, relevance, strength, experience, conflict, complete: profile.microProfileCompleteness ?? 0 }];
  }).sort((a, b) => b.relevance - a.relevance || b.strength - a.strength || b.experience - a.experience ||
    a.conflict - b.conflict || b.complete - a.complete || bySlug(a.job, b.job)).map(({ job }) => job);
};
function distinctScene(entries: readonly Career94Candidate[]) {
  const seen = new Set<string>();
  return entries.filter(job => {
    if (seen.has(job.scene_cluster)) return false;
    seen.add(job.scene_cluster);
    return true;
  });
}
const bySlug = (a: Career94Candidate, b: Career94Candidate) => a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;

function flatSeeds(assets: CareerAssets) {
  const choices = assets.entries.filter(job => !job.recommend_alias_of && job.recommendation?.tier === "broad_mainstream" && job.recommendation.entry !== "advanced")
    .sort((a, b) => Number(Boolean(b.recommendation?.hasLocalEntrySample)) -
      Number(Boolean(a.recommendation?.hasLocalEntrySample)) || bySlug(a, b));
  const [first] = choices;
  if (!first) return [];
  const others = choices.filter(job => job.scene_cluster !== first.scene_cluster);
  const next = others.find(job => job.recommendation?.activities[0] !== first.recommendation?.activities[0]) ?? others[0];
  return next ? [first, next] : [first];
}
export function freeSelection(interest: ScoreMap<RiasecCode>, assets: CareerAssets) {
  const shape = classifyInterest(interest);
  if (shape.protected) return [];
  if (shape.flat) return flatSeeds(assets);
  const ordered = ranking(interest, assets);
  const first = ordered.find(job => job.recommendation?.tier === "broad_mainstream" && job.recommendation.entry !== "advanced")
    ?? ordered[0];
  const second = first && ordered.find(job => job.scene_cluster !== first.scene_cluster);
  return [first, second].filter((job): job is Career94Candidate => Boolean(job));
}

export const taskText = (text: string) => last(text.split("｜"))?.trim() ?? text;
export const certifiedTasks = (job: Career94Candidate) => job.comparison_facets.tasks.filter(item => item.status === "已证实").map(item => taskText(item.text));
export function jobTrial(job: Career94Candidate): Trial {
  if (job.card_depth === "deep") return { title: job.micro_trial.title, instruction: job.micro_trial.instruction, reflection: job.micro_trial.reflection_prompt };
  const task = certifiedTasks(job)[0];
  return { title: `${job.display_name_zh} · 纸面交付小样`,
    instruction: task ? `以「${task.replace(/[。！？]$/, "")}」为线索。从公开或虚拟材料中挑出一个输入，写清要交付什么，再做一页说明给别人复核。` : "在公开档案中找一项任务，写下一项可观察的交付。",
    reflection: "做完记录一个工具卡点，并判断是否愿意再次完成同类任务。" };
}
export function signalsFor(answers: Answers94) {
  return { styles: styles.filter(({ id }) => answers.style[id] != null && band(answers.style[id]) !== "neutral").length,
    priorities: conditions.filter(({ id }) => (answers.value[id] ?? -1) >= 75).length, limits: hardLimits(answers.context).length };
}
export function highConditions(answers: Answers94, count = 2): ConditionId[] {
  return conditions.flatMap(({ id }) => (answers.value[id] ?? -1) >= 75 ? [{ id, score: answers.value[id] ?? 0 }] : [])
    .sort((a, b) => b.score - a.score).slice(0, count).map(({ id }) => id);
}
export const trackFor = ({ career_stage }: Context): Track => career_stage === "employed" ? "G" : career_stage === "transition" ? "T" : "S";
export function diagnosisFor(answers: Answers94, track: Track) {
  const [first, second] = rankInterests(answers.interest);
  const selected = styles.flatMap(axis => {
    const score = answers.style[axis.id];
    return score == null || band(score) === "neutral" ? [] : [{ label: band(score) === "low" ? axis.low : axis.high, distance: Math.abs(score - 50) }];
  }).sort((a, b) => b.distance - a.distance).slice(0, 2).map(axis => axis.label);
  const values = highConditions(answers).map(id => conditions.find(item => item.id === id)?.name).filter(Boolean);
  const shape = classifyInterest(answers.interest);
  const opening = shape.flat ? "这次没有单一领先的兴趣，先比较不同任务" : first && second && Math.round(first.score * 10000) - Math.round(second.score * 10000) <= 50000
    ? `你同时愿意投入${interests[first.code][1]}和${interests[second.code][1]}` : first ? `你更愿意先试${interests[first.code][1]}相关任务` : "先从熟悉的任务观察";
  const scene = track === "T" ? `转型先核补学投入（${contextLabel("training_budget", answers.context.training_budget)}）`
    : track === "G" ? "先比较现领域内的交付分工与专业晋升通道" : "先从课程、实习和真实任务找入口";
  return `${opening}；${selected.length ? `安排上优先找「${selected.join("、")}」` : "安排上暂未形成鲜明倾向"}，${values.length ? `守住「${values.join("、")}」` : "现实条件先向目标团队核实"}，${scene}。`;
}

export function conflictsFor(style: Answers94["style"], work: Career94Recommendation["work"]): string[] {
  const physical = style.physical_activity;
  const external = style.external_contact;
  const notices = [];
  if (physical != null && physical <= 35 && (work.includes("equipment") || work.includes("field"))) notices.push(`你偏向案头处理（${displayScore(physical)}）。档案涉及设备或现场任务，核实一周中这类工作占多少。`);
  if (physical != null && physical >= 65 && work.includes("desk")) notices.push(`你更愿意多点走动（${displayScore(physical)}）。这类交付多在案头完成，核实是否长期在固定工位。`);
  if (external != null && external <= 35 && work.includes("external")) notices.push(`你更偏向后台交付（${displayScore(external)}）。先核对客户、公众或外部伙伴沟通占比与分工。`);
  return notices;
}

export function deepSelection(answers: Answers94, assets: CareerAssets, track: Track = trackFor(answers.context)) {
  const shape = classifyInterest(answers.interest);
  if (shape.protected) return [];
  const short = track !== "S" && (answers.context.training_budget === "none" || answers.context.training_budget === "up_to_3m");
  const restricted = (job: Career94Candidate) => short &&
    (job.recommendation?.entry === "major_bound" || job.recommendation?.entry === "advanced");
  const byConflict = (a: Career94Candidate, b: Career94Candidate) =>
    Number(conflictsFor(answers.style, a.recommendation?.work ?? []).length > 0) -
    Number(conflictsFor(answers.style, b.recommendation?.work ?? []).length > 0);
  const signed = freeSelection(answers.interest, assets);
  const { exploration_goal: goal, experience_areas: experience } = answers.context;
  const useExperience = goal === "adjacent_move" || (track === "G" && goal !== "new_field");
  if (shape.flat) {
    const reference = assets.entries.filter(job => !job.recommend_alias_of && job.recommendation?.tier === "broad_mainstream" &&
      job.recommendation.entry !== "advanced" && !restricted(job)).sort((a, b) => byConflict(a, b) || bySlug(a, b));
    const preferredSamples = signed.filter(job => reference.includes(job));
    const categories = new Set(preferredSamples.flatMap(job => job.major_categories));
    const represented = new Set(preferredSamples.map(job => job.scene_cluster));
    const list = [...preferredSamples];
    const sceneMix = ["本科·艺术学", "高职·交通运输大类", "高职·教育与体育大类", "高职·新闻传播大类"];
    for (const category of sceneMix) {
      if (list.length >= 6) break;
      const next = reference.find(job => job.card_depth === "deep" && job.major_categories.includes(category) && !represented.has(job.scene_cluster));
      if (!next) continue;
      list.push(next);
      represented.add(next.scene_cluster);
      next.major_categories.forEach(item => categories.add(item));
    }
    while (list.length < 6) {
      const available = reference.filter(job => !represented.has(job.scene_cluster));
      const next = available.find(job => job.major_categories.some(category => !categories.has(category)))
        ?? available[0];
      if (!next) break;
      list.push(next);
      represented.add(next.scene_cluster);
      next.major_categories.forEach(category => categories.add(category));
    }
    return [
      ...list.sort(byConflict).map(job => ({ job, lane: "sample" as const })),
      ...signed.filter(restricted).map(job => ({ job, lane: "B" as const })),
    ];
  }
  const ordered = ranking(answers.interest, assets, answers, useExperience);
  const scores = rankInterests(answers.interest).slice(0, 3);
  const signedIds = new Set(signed.map(job => job.slug));
  const broad = ordered.filter(job => job.recommendation?.tier === "broad_mainstream"
    && job.recommendation.entry !== "advanced" && !restricted(job));
  const aligned = broad.filter(job => useExperience && hasTaskExperience(job, experience) && job.recommendation?.activities.some(axis => scores.some(score => score.code === axis)));
  const main = distinctScene([...aligned, ...broad].sort(byConflict)).slice(0, 3);
  const mainIds = new Set(main.map(job => job.slug));
  const remainingSamples = signed.filter(job => !mainIds.has(job.slug));
  const represented = new Set(remainingSamples.map(job => job.scene_cluster));
  const available = ordered.filter(job => !mainIds.has(job.slug) && !signedIds.has(job.slug) && !represented.has(job.scene_cluster));
  const more = distinctScene([...available.filter(job => job.recommendation?.tier === "specialized_track"), ...available])
    .slice(0, Math.max(0, 8 - remainingSamples.length));
  const moved = distinctScene(ordered.filter(job => restricted(job) && !represented.has(job.scene_cluster) &&
    job.recommendation?.tier === "broad_mainstream" && job.recommendation.activities[0] === scores[0]?.code)).slice(0, 2);
  const bSet = new Set([...remainingSamples, ...more].map(job => job.slug));
  const reference = [...moved, ...ordered.filter(job => bSet.has(job.slug)).sort(
    (a, b) => Number(b.recommendation?.tier === "specialized_track") - Number(a.recommendation?.tier === "specialized_track"))];
  // Keep the signed free samples when new restricted directions share their scene or fill the section.
  let otherSlots = 8 - remainingSamples.length;
  const depth = distinctScene(reference).filter(job => signedIds.has(job.slug) || otherSlots-- > 0);
  return [...main.map(job => ({ job, lane: "A" as const })), ...depth.map(job => ({ job, lane: "B" as const }))];
}

export function sameScene(job: Career94Candidate, entries: readonly Career94Candidate[]): Pick<Direction, "siblings" | "distinction"> {
  const siblings = entries.filter(item => item.slug !== job.slug && !item.recommend_alias_of && item.scene_cluster === job.scene_cluster)
    .slice(0, 2).flatMap(item => {
      const task = certifiedTasks(item)[0];
      return task ? [{ slug: item.slug, name: item.display_name_zh, task }] : [];
    });
  const distinction = siblings.length ? undefined : job.card_depth === "deep"
    ? job.free_task_card.first_verification_question || job.jd_check_questions[0]
    : job.comparison_facets.work_style[0]?.text ?? job.comparison_facets.work_conditions[0]?.text;
  return { siblings, distinction };
}
export function interviewQuestions(priorities: readonly ConditionId[], context: Context, job?: Direction) {
  const required = [...priorities.flatMap(id => conditions.find(axis => axis.id === id)?.question ?? []),
    ...hardLimits(context).map(item => item.question)];
  const supporting = [...(job?.questions ?? []), ...(job?.workStyle.map(item => item.text) ?? []),
    "普通一周最费时的两项交付是什么？", "成果由谁验收，先看什么标准？", "团队如何反馈新人首月的工作？", "面试作业与实际业务有何区别？"];
  const ai = "在这个岗位最核心的交付物里，哪些环节已由 AI 协助，哪部分必须由人复核和署责？";
  // Reserve the fifth question for AI-assisted work and human accountability.
  const selected = [...new Set([...required, ...supporting].map(line => line.trim()).filter(Boolean))].slice(0, 4);
  return [...selected, ai];
}
