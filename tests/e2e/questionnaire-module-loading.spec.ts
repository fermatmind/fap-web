import { test, expect } from "@playwright/test";
import items from "../../components/disc60/questions.json";
import { key } from "../../components/disc60/draft";

for (const locale of ["en", "zh"] as const) {
  test(`@release DISC ${locale}: retry interrupted engine, discard old drafts and reload safely`, async ({ page, browser, baseURL }) => {
    // Discover the current locale's engine without populating the test page cache.
    const path = `/${locale}/tests/explore/disc/take`;
    const chunks = new Set<string>();
    const probe = await browser.newPage({ baseURL });
    try {
      const reads: Promise<void>[] = [];
      probe.on("response", response => {
        if (response.request().resourceType() !== "script") return;
        reads.push(response.text().then(body => {
          if (body.includes(items[0].id) && body.includes("disc60-submit")) {
            chunks.add(new URL(response.url()).pathname);
          }
        }));
      });
      await probe.goto(path);
      await expect(probe.getByRole("radio").first()).toBeEnabled();
      await Promise.all(reads);
      expect(chunks.size).toBeGreaterThan(0);
    } finally {
      await probe.close();
    }

    const engine = (url: URL) => chunks.has(url.pathname);
    const failure = page.waitForEvent("requestfailed", {
      predicate: request => engine(new URL(request.url())),
    });
    await page.route(engine, route => route.abort("failed"));
    await page.goto(path, { waitUntil: "domcontentloaded" });
    expect((await failure).failure()).toBeTruthy();
    await expect(page.getByRole("radio", { disabled: false })).toHaveCount(0);

    // DISC 60 loads with the document. Retry the document with a stale draft,
    // then verify the session-bound replacement survives a second reload.
    await page.evaluate(k => sessionStorage.setItem(k, JSON.stringify({
      form_code: "disc_24", answers: { DISC_01: "A" },
    })), key(locale));
    await page.unroute(engine);
    await page.reload();
    const take = page.getByTestId("disc60-take");
    await expect(take.getByRole("alert")).toContainText(locale === "zh" ? "进度已过期" : "Saved progress expired");
    await expect(take.locator("#" + items[0].id)).toHaveText(items[0].text[locale]);
    await expect(take.getByRole("radio", { checked: true })).toHaveCount(0);
    await expect(take.getByRole("checkbox")).toHaveCount(0);
    await take.getByRole("radio").first().click();
    await expect(take.locator("#" + items[1].id)).toHaveText(items[1].text[locale]);
    await page.reload();
    await expect(take.locator("#" + items[1].id)).toHaveText(items[1].text[locale]);
    await expect(take.getByRole("radio", { checked: true })).toHaveCount(0);
    expect(await page.evaluate(() => sessionStorage.getItem("fm_questionnaire_draft:disc"))).toBeNull();
  });
}
