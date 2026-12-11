// Only an explicitly enabled, loopback-bound preview can render editorial gaps.
export function canShowAssessmentSlotGaps(env: NodeJS.ProcessEnv, requestHost: string | null): boolean {
  const loopbackHost = /^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;
  return env.FM_ASSESSMENT_SLOT_REVIEW === "1"
    && env.VERCEL_ENV !== "production"
    && loopbackHost.test(env.HOSTNAME ?? "")
    && /^http:\/\/(?:localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(env.NEXT_PUBLIC_API_URL ?? "")
    && loopbackHost.test(requestHost ?? "");
}
