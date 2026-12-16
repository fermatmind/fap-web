import type { JobAssessmentResult, JobQuestion } from "../schemas/types";

/**
 * 12 pure task-level scenario questions (NO vision dependencies, NO unemployment probability).
 * Covers: rule repetition, initial drafting/formatting, stakeholder negotiation,
 * onsite/physical action, legal/ethical accountability, and verification cost.
 * Answer values: 0 to 4+ days out of the last five working days.
 */
export const JOB_QUESTIONS: readonly JobQuestion[] = [
  { id: "q1_standard_templates", dimension: "repetition", bucket: "draft" },
  { id: "q2_data_formatting", dimension: "repetition", bucket: "draft" },
  { id: "q3_first_drafts", dimension: "drafting", bucket: "draft" },
  { id: "q4_summarize_docs", dimension: "drafting", bucket: "draft" },
  { id: "q5_error_verification", dimension: "verification", bucket: "review" },
  { id: "q6_domain_judgment", dimension: "verification", bucket: "review" },
  { id: "q7_conflict_negotiation", dimension: "negotiation", bucket: "core" },
  { id: "q8_trust_relationships", dimension: "negotiation", bucket: "core" },
  { id: "q9_physical_onsite", dimension: "onsite", bucket: "core" },
  { id: "q10_realtime_adaptation", dimension: "onsite", bucket: "core" },
  { id: "q11_signoff_liability", dimension: "accountability", bucket: "core" },
  { id: "q12_ambiguous_goals", dimension: "accountability", bucket: "core" },
] as const;

export const OCCUPATION_CATEGORIES = [
  "unspecified",
  "software-data",
  "marketing-content",
  "finance-legal",
  "operations-admin",
  "design-product",
  "healthcare-education",
  "trades-onsite",
] as const;

/**
 * Computes transparent task-profile distribution summing strictly to 100%.
 * Uses largest-remainder rounding so delegatable + review + core === 100 always.
 * Never claims actual measured work hours, unemployment probability, or replacement year.
 */
export function scoreJobAssessment(
  answers: Record<string, number>,
  occupationCategory = "unspecified",
): JobAssessmentResult {
  const groups = { draft: 0, review: 0, core: 0 };
  const counts = { draft: 0, review: 0, core: 0 };
  let answeredCount = 0;

  const dimTotals: Record<
    JobQuestion["dimension"],
    { sum: number; max: number }
  > = {
    repetition: { sum: 0, max: 0 },
    drafting: { sum: 0, max: 0 },
    verification: { sum: 0, max: 0 },
    negotiation: { sum: 0, max: 0 },
    onsite: { sum: 0, max: 0 },
    accountability: { sum: 0, max: 0 },
  };

  for (const q of JOB_QUESTIONS) {
    const val = answers[q.id];
    if (!Number.isInteger(val) || val < 0 || val > 4)
      throw new Error("INVALID_JOB_RESPONSE");
    const clamped = val;
    answeredCount++;
    groups[q.bucket] += val;
    counts[q.bucket]++;
    dimTotals[q.dimension].sum += clamped;
    dimTotals[q.dimension].max += 4;
  }

  // Group means avoid giving the six core items an automatic lead.
  // Scale to common integer units to make equal means tie exactly.
  const raw = (["draft", "review", "core"] as const).map(
    (k) => (groups[k] * 12) / counts[k],
  );
  const total = raw.reduce((a, b) => a + b, 0);
  if (!total) throw new Error("NO_OBSERVED_TASKS");
  const exact = raw.map((v) => (100 * v) / total);
  // Largest-remainder rounding to guarantee strict sum === 100
  const floors = exact.map((v) => Math.floor(v));
  const remainder = 100 - (floors[0] + floors[1] + floors[2]);
  const order = [0, 1, 2].sort(
    (a, b) => exact[b] - floors[b] - (exact[a] - floors[a]),
  );
  for (let i = 0; i < remainder; i++) {
    floors[order[i]] += 1;
  }

  const dimensionScores = {
    repetition: Math.round(
      (dimTotals.repetition.sum / Math.max(1, dimTotals.repetition.max)) * 100,
    ),
    drafting: Math.round(
      (dimTotals.drafting.sum / Math.max(1, dimTotals.drafting.max)) * 100,
    ),
    verification: Math.round(
      (dimTotals.verification.sum / Math.max(1, dimTotals.verification.max)) *
        100,
    ),
    negotiation: Math.round(
      (dimTotals.negotiation.sum / Math.max(1, dimTotals.negotiation.max)) *
        100,
    ),
    onsite: Math.round(
      (dimTotals.onsite.sum / Math.max(1, dimTotals.onsite.max)) * 100,
    ),
    accountability: Math.round(
      (dimTotals.accountability.sum /
        Math.max(1, dimTotals.accountability.max)) *
        100,
    ),
  };

  // Select at least 3 concrete answer-driven actions
  const actionIds: string[] = [];
  if (dimensionScores.repetition >= 60 || dimensionScores.drafting >= 60) {
    actionIds.push("build_reusable_prompt_templates");
  }
  if (dimensionScores.verification >= 50) {
    actionIds.push("create_verification_checklist");
  }
  if (dimensionScores.negotiation >= 50) {
    actionIds.push("double_down_stakeholder_alignment");
  }
  if (dimensionScores.accountability >= 50) {
    actionIds.push("own_decision_audit_trail");
  }
  if (dimensionScores.onsite >= 50) {
    actionIds.push("pair_field_work_with_quick_capture");
  }
  const priority = [
    Math.max(dimensionScores.repetition, dimensionScores.drafting),
    dimensionScores.verification,
    dimensionScores.negotiation,
    dimensionScores.accountability,
    dimensionScores.onsite,
  ];
  const mapping = [
    "build_reusable_prompt_templates",
    "create_verification_checklist",
    "double_down_stakeholder_alignment",
    "own_decision_audit_trail",
    "pair_field_work_with_quick_capture",
  ];
  actionIds.sort(
    (a, b) => priority[mapping.indexOf(b)] - priority[mapping.indexOf(a)],
  );
  // Ensure minimum 3 distinct tailored actions
  const fallbackOrder = [
    "shift_from_drafting_to_review",
    "document_edge_case_judgment",
    "audit_weekly_task_mix",
  ];
  for (const act of fallbackOrder) {
    if (actionIds.length >= 3) break;
    if (!actionIds.includes(act)) actionIds.push(act);
  }

  return {
    occupationCategory,
    delegatableDraftPct: floors[0],
    humanReviewPct: floors[1],
    humanCorePct: floors[2],
    dimensionScores,
    actionIds: actionIds.slice(0, 3),
    answeredCount,
    totalQuestions: JOB_QUESTIONS.length,
  };
}
