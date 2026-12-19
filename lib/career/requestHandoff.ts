import type { CareerJobBundleResponseRaw } from "@/lib/career/api/types";

type DetailRead = { payload: CareerJobBundleResponseRaw } | { error: unknown };
type Handoff = { locale: string; slug: string; result: DetailRead; timer?: ReturnType<typeof setTimeout>; consumed?: boolean };

const processState = globalThis as typeof globalThis & {
  fermatCareerRequestHandoffs?: Map<string, Handoff>;
};
const handoffs = processState.fermatCareerRequestHandoffs ??= new Map<string, Handoff>();
const HANDOFF_TTL_MS = 10_000;
const HANDOFF_CONSUMED_TTL_MS = 2_000;

function deleteHandoff(requestId: string): void {
  const existing = handoffs.get(requestId);
  if (existing?.timer) clearTimeout(existing.timer);
  handoffs.delete(requestId);
}

// The proxy and App Router can load different copies of this module.
// A request's server-generated nonce keeps the handoff request-local.
export function keepCareerRequestRead(requestId: string, handoff: Omit<Handoff, "timer" | "consumed">): void {
  if (handoffs.size >= 128) {
    const oldest = handoffs.keys().next().value;
    if (oldest !== undefined) deleteHandoff(oldest);
  }
  const timer = setTimeout(() => deleteHandoff(requestId), HANDOFF_TTL_MS);
  timer.unref?.();
  handoffs.set(requestId, { ...handoff, timer, consumed: false });
}

export function getCareerRequestRead(requestId: string, locale: string, slug: string): DetailRead | undefined {
  const handoff = handoffs.get(requestId);
  if (!handoff || handoff.locale !== locale || handoff.slug !== slug) return undefined;
  // Once consumed by the route, shorten retention from 10s to 2s to reduce heap residency
  // while still allowing metadata + page reads within the same request to share the payload.
  if (!handoff.consumed) {
    handoff.consumed = true;
    if (handoff.timer) clearTimeout(handoff.timer);
    handoff.timer = setTimeout(() => deleteHandoff(requestId), HANDOFF_CONSUMED_TTL_MS);
    handoff.timer.unref?.();
  }
  return handoff.result;
}
