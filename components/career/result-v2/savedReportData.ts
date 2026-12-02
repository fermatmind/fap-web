import { RIASEC_DIMENSIONS, conditions, contextKeys, contextOptions, styles, type CareerProfilePayload } from "./model";

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown> : undefined;
}

function matchesScoreAxis(value: unknown, keys: readonly string[]) {
  const axis = asRecord(value);
  return axis && keys.every(key => {
    const score = asRecord(axis[key])?.score;
    return score === null || (typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 100);
  });
}

export function isCareer94ProfilePayload(value: unknown): value is CareerProfilePayload {
  const profile = asRecord(value);
  if (profile?.form_version !== "career_v1" || profile.model_version !== "career_profile_v1") return false;
  const axes = asRecord(profile.axes);
  const context = asRecord(profile.context);
  return Boolean(
    axes && context &&
    matchesScoreAxis(axes.interest, RIASEC_DIMENSIONS) &&
    matchesScoreAxis(axes.style, styles.map(({ id }) => id)) &&
    matchesScoreAxis(axes.value, conditions.map(({ id }) => id)) &&
    contextKeys.every(key => {
      const answer = context[key];
      return answer === null || (typeof answer === "string" && Object.prototype.hasOwnProperty.call(contextOptions[key], answer));
    }),
  );
}

export async function buildSavedCareer94Report({ attempt_id, unlocked, result }: {
  attempt_id: string;
  unlocked: boolean;
  result: unknown;
}) {
  if (!isCareer94ProfilePayload(result)) return null;
  const isIncomplete = RIASEC_DIMENSIONS.some(code => result.axes.interest[code].score === null);
  if (unlocked !== true && !isIncomplete) return null;

  const { buildCareer94Report } = await import("./reportData");
  const report = await buildCareer94Report(attempt_id, result, { deep: unlocked === true });
  return report.kind === "free" ? null : report;
}
