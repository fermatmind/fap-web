import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchCareerLinkTargets } from "@/lib/career/api/fetchCareerLinkTargets";

vi.mock("next/cache", () => ({ unstable_cache: (read: () => unknown) => read }));

afterEach(() => vi.unstubAllGlobals());

describe("career navigation target authority", () => {
  it("shares one compact authority request across concurrent page renders", async () => {
    const paths = ["/en/career/jobs/actors", "/zh-TW/career/jobs/actors", "/zh/career/jobs/actors"];
    const request = vi.fn<typeof fetch>(async () => Response.json({ contract_version: "career.navigation.links.v1", paths }));
    vi.stubGlobal("fetch", request);

    expect(await Promise.all([fetchCareerLinkTargets(), fetchCareerLinkTargets()])).toEqual([paths, paths]);
    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0]?.[0]).toContain("projection_contract=career.navigation.links.v1&include_traditional=1");
  });

  it("rejects fallback and malformed authority, then retries on a later render", async () => {
    const good = ["/en/career/jobs/actors"];
    const request = vi.fn()
      .mockResolvedValueOnce(Response.json({ ok: true, source: "backend_sitemap_generator_fallback" }))
      .mockResolvedValueOnce(Response.json({ contract_version: "career.navigation.links.v1", paths: ["/en/blog"] }))
      .mockResolvedValueOnce(Response.json({ contract_version: "career.navigation.links.v1", paths: good }));
    vi.stubGlobal("fetch", request);

    expect(await fetchCareerLinkTargets()).toBeNull();
    expect(await fetchCareerLinkTargets()).toBeNull();
    expect(await fetchCareerLinkTargets()).toEqual(good);
  });
});
