import { expect, test } from "@playwright/test";
import { createServer } from "node:http";
import { once } from "node:events";
import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";

for (const locale of ["zh", "en"] as const) {
  test(`@release ${locale} forwards the retired Jung assessment and take paths`, async ({ request }) => {
    const entry = `/${locale}/tests/explore/jungian-archetype`;
    const redirects = [
      [entry, `/${locale}/tests/jung-test`],
      [`${entry}/take`, `/${locale}/tests/jung-archetypes/take`],
    ];
    for (const [source, target] of redirects) {
      const response = await request.get(source, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers().location).toBe(target);
    }
  });
}

for (const locale of ["zh", "en", "zh-TW"] as const) {
  test(`@release ${locale} forwards a published legacy Jung result and rejects unknown results`, async ({ request }) => {
    const legacyResults = `/${locale}/tests/explore/jungian-archetype/results`;
    const target = `/${locale}/learn/jung-archetypes/hero`;
    const response = await request.get(`${legacyResults}/hero?legacy=1`, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(new URL(response.headers().location, response.url()).href).toBe(new URL(target, response.url()).href);
    const edition = JSON.parse(gunzipSync(readFileSync("tests/fixtures/public-content/atlas.json.gz")).toString())[`/api/v0.5/jung-encyclopedia/${locale}/jung-hero`];
    const server = createServer((req, res) => {
      const match = req.method === "GET" && req.url === `/api/v0.5/jung-encyclopedia/${locale}/jung-hero`;
      res.writeHead(match ? 200 : 404, { "Content-Type": "application/json" });
      res.end(match ? JSON.stringify(edition) : '{"ok":false}');
    });
    await once(server.listen(8000, "127.0.0.1"), "listening");
    try {
      const destination = await request.get(target);
      expect(destination.status()).toBe(200);
      const html = await destination.text();
      expect(html).toContain('data-atlas="jung"');
      expect(html).toContain(edition.title);
    } finally {
      await new Promise<void>(resolve => server.close(() => resolve()));
    }
    expect((await request.get(`${legacyResults}/unknown`, { maxRedirects: 0 })).status()).toBe(404);
  });

  test(`${locale} migrates cognitive function entry and questionnaire`, async ({ request }) => {
    expect((await request.get(`/${locale}/reports/samples/cognitive`)).status()).toBe(200);
    for (const path of ["jung-cognitive-functions", "explore/cognitive-functions-test"]) {
      for (const suffix of ["", "/take"]) {
        expect((await request.get(`/${locale}/tests/${path}${suffix}`, {maxRedirects:0})).status()).toBe(301);
      }
    }
  });
}


test("Jung Chinese sample stays fixed across public entrypoints and query parameters", async ({ page }) => {
  await page.goto("/zh/reports/samples/archetypes");
  await expect(page.locator("[data-report-mode=sample]")).toBeVisible();
  await expect(page.locator("#profile h2")).toHaveText("智者");
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  await expect(page.locator("select")).toHaveCount(0);
  const original = await page.locator("#profile").innerText();
  await page.goto("/zh/tests/jung-archetypes/sample?archetype=hero&pattern=flat");
  await expect(page.locator("[data-report-mode=sample]")).toBeVisible();
  expect(await page.locator("#profile").innerText()).toBe(original);
  await expect(page.locator("#ai")).toContainText("不能当作我的真实测评结果");
});
