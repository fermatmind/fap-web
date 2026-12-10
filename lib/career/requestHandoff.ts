import type { CareerJobBundleResponseRaw } from "@/lib/career/api/types";

type DetailRead = { payload: CareerJobBundleResponseRaw } | { error: unknown };
type Handoff = { locale: string; slug: string; result: DetailRead };

const processState = globalThis as typeof globalThis & {
  fermatCareerRequestHandoffs?: Map<string, Handoff>;
};
const handoffs = processState.fermatCareerRequestHandoffs ??= new Map<string, Handoff>();

// The proxy and App Router can load different copies of this module.
// A request's server-generated nonce keeps the handoff request-local.
export function keepCareerRequestRead(requestId: string, handoff: Handoff): void {
  if (handoffs.size >= 128) {
    const oldest = handoffs.keys().next().value;
    if (oldest !== undefined) handoffs.delete(oldest);
  }
  handoffs.set(requestId, handoff);
  setTimeout(() => handoffs.delete(requestId), 10_000).unref?.();
}

export function getCareerRequestRead(requestId: string, locale: string, slug: string): DetailRead | undefined {
  const handoff = handoffs.get(requestId);
  return handoff?.locale === locale && handoff.slug === slug ? handoff.result : undefined;
}
