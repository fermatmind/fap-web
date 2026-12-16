import { expect, test } from "@playwright/test";
import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";

// The take route resolves the scale catalog on the server before emitting metadata.
let stopPublicApiFixture: (() => Promise<void>) | undefined;
test.beforeAll(async () => { stopPublicApiFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopPublicApiFixture?.(); });

const iq = "/zh-TW/tests/iq-test-intelligence-quotient-assessment";
const n4 = ["noindex", "nofollow", "noarchive", "nocache"].sort();
const directives = (s: string) => s.toLowerCase().split(/,\s*/).sort();

for (const path of [iq + "/take", iq + "/take?form=IQ_MIXED_52&skin=iq-an", "/zh-TW/result/audit-invalid"]) {
  test("private metadata " + path, async ({ page, request }) => {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(200);
    expect(directives(response.headers()["x-robots-tag"] ?? "")).toEqual(n4);
    const head = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return {
        robots: [...doc.querySelectorAll('meta[name="robots"]')].map(el => el.getAttribute("content") ?? ""),
        languages: doc.querySelectorAll("link[hreflang]").length,
        canonical: [...doc.querySelectorAll('link[rel="canonical"]')].map(el => el.getAttribute("href")),
      };
    }, await response.text());
    expect(head.robots.map(directives)).toEqual([n4]);
    expect(head.languages).toBe(0);
    expect(head.canonical).toEqual(path.startsWith(iq) ? ["https://fermatmind.com" + iq] : []);
  });
}
