import { unstable_cache } from "next/cache";
import { resolveCareerPublicApiTransport } from "./careerInternalTransport";
import { parseCareerCurrentInventory } from "@/scripts/ops/career-current-inventory.mjs";

const CONTRACT = "career.navigation.links.v1";

const readInventory = unstable_cache(
  async (): Promise<string[]> => {
    const query = new URLSearchParams({ projection_contract: CONTRACT, include_traditional: "1" });
    const transport = resolveCareerPublicApiTransport(`/v0.5/seo/sitemap-source?${query}`);
    const response = await fetch(transport.url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error("CAREER_LINK_INVENTORY_UNAVAILABLE");

    const payload = await response.json();
    if (payload?.contract_version === undefined) {
      // An older API returns the original sitemap envelope to this request.
      return parseCareerCurrentInventory(payload).paths;
    }
    if (payload.contract_version !== CONTRACT || !Array.isArray(payload.paths) ||
        payload.paths.length === 0 || new Set(payload.paths).size !== payload.paths.length ||
        !payload.paths.every((path: unknown) => typeof path === "string" && /^\/(en|zh|zh-TW)\/career\/jobs\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path))) {
      throw new Error("CAREER_LINK_INVENTORY_INVALID");
    }

    return payload.paths;
  },
  ["career-canonical-link-targets-v3"],
  { revalidate: 300, tags: ["career-canonical-link-targets"] },
);

let inFlight: Promise<string[] | null> | undefined;

export function fetchCareerLinkTargets(): Promise<string[] | null> {
  inFlight ??= readInventory().catch(() => null).finally(() => { inFlight = undefined; });
  return inFlight;
}
