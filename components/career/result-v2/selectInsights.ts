import { career94Insights, type Career94Insight, type InsightSignal } from "@/content/career94/insights.zh-CN";
import { hardLimits, readingRoles, type DeepReportData } from "./model";

type InsightReport = Pick<DeepReportData, "shape" | "answers" | "directions" | "actualTrack">;
const defaultStage = { S: "student", G: "employed", T: "transition" } as const;

export function selectInsights({ shape, answers, directions, actualTrack }: InsightReport): Career94Insight[] {
  if (shape.protected) return [];
  const { context, interest, style, value } = answers;
  const stage = context.career_stage ?? defaultStage[actualTrack];
  const { primary, secondary } = readingRoles(directions);
  const highCount = Object.values(value).filter(score => score != null && score >= 75).length;
  const low = (score: number | null) => score != null && score <= 35;
  const signals: Record<InsightSignal, boolean> = {
    interruptions: low(style.task_switching) || low(style.coordination),
    workConflict: [...primary, ...secondary].some(job => job.warnings.length > 0),
    lowInterest: Object.values(interest).some(low),
    conditionsMatter: highCount >= 2,
    openGoal: context.exploration_goal === "open" || context.exploration_goal == null,
    unknownExperience: context.experience == null || context.experience === "none",
    trialBudget: context.training_budget === "none" || context.training_budget === "up_to_3m",
    adjacentGoal: context.exploration_goal === "adjacent_move",
    flat: shape.flat,
    hardLimit: hardLimits(context).length > 0,
    firstDirection: context.exploration_goal === "first_direction",
    newField: context.exploration_goal === "new_field",
    backstage: low(style.external_contact),
    incomePriority: value.stable_income != null && value.stable_income >= 75,
    allHigh: highCount >= 5,
    changedDirection: context.exploration_goal === "adjacent_move" || context.exploration_goal === "new_field",
  };
  const ranked = career94Insights
    .filter(card => !card.match_rules.stages || card.match_rules.stages.includes(stage))
    .map(card => ({ card, score: card.match_rules.signals.filter(signal => signals[signal]).length }))
    .sort((a, b) => b.score - a.score); // Equal scores preserve editorial order.

  const selected = new Map<Career94Insight["group"], Career94Insight>();
  const stageCard = ranked.find(({ card }) => card.group === "D");
  if (stageCard) selected.set("D", stageCard.card);

  const theme = signals.flat ? "flat" : signals.allHigh ? "allHigh" : null;
  const special = theme && ranked.find(({ card }) => card.group === "E" && card.match_rules.signals.includes(theme));
  if (special) selected.set("E", special.card);

  for (const { card, score } of ranked) {
    if (selected.size === 4) break;
    if (card.group === "D" || selected.has(card.group) || (card.group === "E" && !score)) continue;
    selected.set(card.group, card);
  }
  return [...selected.values()];
}
