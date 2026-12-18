// Temporary NEW-S4 window. No query, header or browser input can enable it.
const cutoff = Date.parse("2026-12-20T10:09:00+08:00");
const state = globalThis as typeof globalThis & {
  __fmCareerReadBudget?: { minute: number; normal: number; slow: number };
};

interface Measurement {
  attempt: number;
  phase: "headers" | "body" | "json" | "complete";
  elapsedMs: number;
  headersMs: number | null;
  bodyMs: number | null;
  jsonMs: number | null;
  status: number | null;
  timedOut: boolean;
}

function active() {
  return typeof window === "undefined" && process.env.NODE_ENV === "production" &&
    !!process.env.__NEXT_PRIVATE_STANDALONE_CONFIG && Date.now() < cutoff;
}

// Node exposes this on global performance. Missing counters must not affect requests.
function loop() {
  const perf = performance as Performance & {
    eventLoopUtilization?: () => { active: number; idle: number };
  };
  return perf.eventLoopUtilization?.();
}

export function sampleCareerRead(uuid: string) {
  try {
    if (!active()) return;
    // The client generates a fresh UUID for each physical read. Never log it.
    const bucket = Number.parseInt(uuid.slice(0, 4), 16);
    if (!(bucket < 16384)) return;
    const initial = loop();
    return (m: Measurement) => {
      try {
        if (!active()) return;
        // Keep logging off the critical path for a possible early reset retry.
        if (m.attempt === 1 && m.phase === "headers" && !m.timedOut && m.elapsedMs <= 1000) return;
        const group = m.timedOut || m.phase !== "complete" || m.elapsedMs >= 1500 ||
          (m.status ?? 0) >= 500 ? "slow" : "normal";
        if (group === "normal" && bucket >= 1311) return;
        const minute = Math.floor(Date.now() / 60000);
        if (!state.__fmCareerReadBudget || state.__fmCareerReadBudget.minute !== minute) {
          state.__fmCareerReadBudget = { minute, normal: 0, slow: 0 };
        }
        const budget = state.__fmCareerReadBudget;
        if (budget[group] >= (group === "slow" ? 8 : 4)) return;
        budget[group]++;
        const end = loop();
        const busy = end && initial ? end.active - initial.active : 0;
        const total = end && initial ? busy + end.idle - initial.idle : 0;
        // Explicit fields only. Never spread raw measurements or Server-Timing.
        console.info(JSON.stringify({
          event: "career_read_s4", at: Date.now(), group, attempt: m.attempt,
          phase: m.phase, elapsedMs: m.elapsedMs, headersMs: m.headersMs,
          bodyMs: m.bodyMs, jsonMs: m.jsonMs, status: m.status, timedOut: m.timedOut,
          loopBusyPct: m.attempt === 1 && total > 0 ? Math.round(100 * busy / total) : null,
        }));
      } catch { /* Never let telemetry change the result or retry path. */ }
    };
  } catch { /* Diagnostics are optional. */ }
}
