import type { NextConfig } from "next";
import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import nextConfig from "../../next.config.mjs";
import { describe, expect, it, vi } from "vitest";
import tools from "@/lib/entertainment/quickTools.json";
import { proxy } from "@/proxy";

const origin = "https://fermatmind.com";
const history = "/zh/tests/play/global-history-quiz";
const gta6 = "/tests/explore/gta-6-character-quiz";
const adHeader = "x-fermat-entertainment-ad";

async function rewritten(path: string, response: Response) {
  const mode = response.headers.get(`x-middleware-request-${adHeader}`);
  const resolved = await unstable_getResponseFromNextConfig({
    url: new URL(path, origin).href,
    nextConfig: { rewrites: (nextConfig as unknown as NextConfig).rewrites },
    headers: mode ? { [adHeader]: mode } : {},
  });
  return getRewrittenUrl(resolved);
}

function request(path: string, host = "fermatmind.com", headers: Record<string, string> = {}) {
  return proxy(new NextRequest(new URL(path, origin), { headers: { host, ...headers } }));
}

describe("public entertainment AdSense routes", () => {
  it.each(["en", "zh", "zh-TW"])("isolates mental age answers and personal results in %s", async locale => {
    const path = "/" + locale + "/tests/explore/mental-age";
    const response = await request(path);
    expect(new URL((await rewritten(path, response))!).pathname).toBe("/"+locale+"/ad-placement/explore/mental-age");
    expect(response.headers.get("x-middleware-request-"+adHeader)).toBe("enabled");
    for (const suffix of ["/take","/take?start=1","?answer=private"]) {
      expect((await request(path+suffix)).headers.get("x-middleware-request-"+adHeader)).toBeNull();
    }
    expect((await request(path,"127.0.0.1:3492")).headers.get("x-middleware-request-"+adHeader)).toBeNull();
  });
  it.each(["en", "zh", "zh-TW"])("routes only the public %s inline tools through the isolated ad document", async locale => {
    for (const slug of tools) {
      const path = `/${locale}/tests/explore/${slug}`;
      const response = await request(path);
      expect(response.headers.get("location")).toBeNull();
      expect(new URL((await rewritten(path, response))!).pathname).toBe(`/${locale}/ad-placement/play/${slug}`);
      expect(response.headers.get(`x-middleware-request-${adHeader}`)).toBe("enabled");
      const preview = await request(path + "?fc=alwaysshow&fctype=gdpr");
      expect(preview.headers.get(`x-middleware-request-${adHeader}`)).toBe("preview");
      for (const suffix of ["/take", "/results/a", "?challenge=private", "?utm_source=test&name=private"]) {
        expect((await request(path + suffix)).headers.get(`x-middleware-request-${adHeader}`)).toBeNull();
      }
      expect((await request(path, "staging.fermatmind.com")).headers.get(`x-middleware-request-${adHeader}`)).toBeNull();
    }
  });

  it.each([
    [history, "/zh/ad-placement/play/global-history-quiz"],
    ["/en/tests/explore/tsundere-dere-type?utm_source=campaign&utm_medium=social", "/en/ad-placement/explore/tsundere-dere-type"],
    ["/en/tests/explore/seven-sins-virtues-test/take?start=1&utm_source=campaign", "/en/ad-placement/answer/explore/seven-sins-virtues-test/take"],
    [`${history}/take`, "/zh/ad-placement/answer/play/global-history-quiz/take"],
    ["/en/tests/play/changan-history-quiz/take?start=1", "/en/ad-placement/answer/play/changan-history-quiz/take"],
    ["/en/tests/play/friendship-quiz", "/en/ad-placement/play/friendship-quiz"],
    ["/zh-TW/tests/play/changan-history-quiz", "/zh-TW/ad-placement/play/changan-history-quiz"],
    ["/zh-TW/tests/explore", "/zh-TW/ad-placement/directory"],
    ["/en/tests/explore/soldier-poet-king-quiz/take", "/en/ad-placement/answer/explore/soldier-poet-king-quiz/take"],
    ["/zh-TW/tests/explore/friendship-quiz/questions", "/zh-TW/ad-placement/play/friendship-quiz/questions"],
    ["/en/tests/explore/global-history-quiz/personality-atlas", "/en/ad-placement/play/global-history-quiz/personality-atlas"],
    ["/zh-TW/tests/explore/soldier-poet-king-quiz", "/zh-TW/ad-placement/explore/soldier-poet-king-quiz"],
    ["/en/tests/explore/soldier-poet-king-quiz", "/en/ad-placement/explore/soldier-poet-king-quiz"],
    ["/zh-TW/tests/explore/seven-sins-virtues-test/take", "/zh-TW/ad-placement/answer/explore/seven-sins-virtues-test/take"],
  ])("keeps %s public while selecting the isolated document", async (path, placement) => {
    const response = await request(path);
    expect(response.headers.get("location")).toBeNull();
    expect(new URL((await rewritten(path, response))!).pathname).toBe(placement);
    expect(response.headers.get("x-middleware-request-x-fermat-entertainment-ad")).toBe("enabled");
    if (placement.endsWith("/take")) {
      expect(response.headers.get("referrer-policy")).toBe("strict-origin");
      expect(response.headers.get("x-robots-tag")).toContain("noindex");
      expect(response.headers.get("cache-control")).toContain("no-store");
    }
  });

  it.each(["en", "zh", "zh-TW"])("uses the result placement on the %s global history portrait", async locale => {
    const result = `/${locale}/tests/explore/global-history-quiz/results/mansa-musa`;
    const destination = new URL((await rewritten(result, await request(result)))!);
    expect(destination.pathname).toBe(`/${locale}/ad-placement/play/global-history-quiz/results/mansa-musa`);
  });

  it.each([
    `${history}/take?session=private`, "/en/tests/play/friendship-quiz/take",
    "/zh/tests/explore/8-values-political/take", "/en/tests/explore/political-coordinates/take", "/zh-TW/tests/disc-behavioral-style-test",
    "/zh/tests/explore/unknown-quiz", "/zh/tests/explore/gta-6-character-quiz/result/123",
    "/zh/tests/explore/rice-purity-test", "/en/tests/explore/sbti-test/take",
    "/en/tests/explore/natal-chart", "/zh/tests/explore/disc/take", "/zh/tests/explore/mental-age/take",
    "/en/share/friendship/6c7adb91-7236-47b5-a04d-e8bf9cd769cc/manage",
  ])("keeps ads out of %s", async (path) => {
    const response = await request(path, "fermatmind.com", { "x-fermat-entertainment-ad": "enabled" });
    expect(await rewritten(path, response)).toBeNull();
    expect(response.headers.get("x-middleware-request-x-fermat-entertainment-ad")).toBeNull();
  });

  it.each(["en", "zh", "zh-TW"])("monetizes the %s GTA 6 landing and standalone take and its public guide", async (locale) => {
    const landing = `/${locale}${gta6}`;
    const placement = `/${locale}/ad-placement/explore/gta-6-character-quiz`;
    const response = await request(landing);
    expect(response.headers.get("location")).toBeNull();
    expect(new URL((await rewritten(landing, response))!).pathname).toBe(placement);

    const preview = `${landing}?fc=alwaysshow&fctype=gdpr`;
    expect((await request(preview)).headers.get(`x-middleware-request-${adHeader}`)).toBe("preview");
    for (const suffix of ["/take", "/take?start=1"]) {
      const path = landing + suffix;
      const destination = new URL((await rewritten(path, await request(path)))!);
      expect(destination.pathname).toBe(placement.replace("/ad-placement/", "/ad-placement/answer/") + suffix.split("?")[0]);
    }
    const guide = landing + "/results/lucia-caminos";
    expect(new URL((await rewritten(guide, await request(guide)))!).pathname).toBe(placement + "/results/lucia-caminos");
    for (const suffix of ["?ref=friend", "/take?with=lucia-caminos", "/results/lucia-caminos?session=private"]) {
      expect(await rewritten(landing + suffix, await request(landing + suffix))).toBeNull();
    }
    expect((await request(placement)).status).toBe(404);
  });

  it("keeps history results with a private query out of the advertising reader", async () => {
    const path = "/zh/tests/explore/global-history-quiz/results/mansa-musa?utm_source=campaign&session=private";
    const response = await request(path);
    expect(response.headers.get(`x-middleware-request-${adHeader}`)).toBeNull();
    expect(new URL((await rewritten(path, response))!).pathname).toBe(`${history}/results/mansa-musa`);
  });

  it("allows consent preview and Next navigation without treating them as ordinary query parameters", async () => {
    const preview = await request(`${history}?fc=alwaysshow&fctype=gdpr`);
    expect(preview.headers.get("x-middleware-request-x-fermat-entertainment-ad")).toBe("preview");
    const navigation = await request(`${history}?_rsc=abc12`, "fermatmind.com", { rsc: "1" });
    expect(navigation.headers.get("x-middleware-request-x-fermat-entertainment-ad")).toBe("enabled");
  });

  it("keeps the internal route inaccessible and staging ad-free", async () => {
    const direct = await request("/zh-TW/ad-placement/explore/chiikawa");
    expect(direct.status).toBe(404);
    expect((await request("/zh-TW/ad-placement/answer/explore/chiikawa/take")).status).toBe(404);
    expect(await rewritten(history, await request(history, "localhost:3189"))).toBeNull();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://staging.fermatmind.com");
    try {
      expect(await rewritten(history, await request(history))).toBeNull();
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
