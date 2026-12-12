import { expect, test } from "@playwright/test";
import { startBig5PublicApiFixture } from "./helpers/big5-public-api-fixture";

let stopApi: (() => Promise<void>) | undefined;
test.beforeAll(async () => {
  stopApi = await startBig5PublicApiFixture();
});
test.afterAll(async () => {
  await stopApi?.();
});

for (const width of [1440, 390]) {
  test(`Big Five zh preserves chapter grids and closing copy at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/zh/tests/big-five-personality-test-ocean-model");
    await expect(page.locator("#how-it-works h2")).toHaveText("大五人格测试能告诉你什么？");
    await page.evaluate(() => document.fonts.ready);

    // Count rendered columns, since grid-template-columns survives a lost display:grid.
    const desktop = width === 1440;
    const rail = page.locator("[data-evidence-timeline] [role=region]");
    await expect(rail.locator("li")).toHaveCount(6);
    const geometry = await rail.evaluate(el => {
      const cards = Array.from(el.querySelectorAll("li > div"));
      const rows = cards.map(card => card.getBoundingClientRect().top);
      const overflow = el.scrollWidth - el.clientWidth;
      el.scrollLeft = overflow;
      const end = cards[5].getBoundingClientRect().right <= el.getBoundingClientRect().right + 1;
      el.scrollLeft = 0;
      return { overflow, end, alternating: rows.every((y,i)=>i%2 ? y>rows[i-1] : y<rows[i+1]),
        pageWidth:document.documentElement.scrollWidth };
    });
    expect(geometry.end && geometry.alternating).toBe(true);
    expect(geometry.overflow > 0).toBe(!desktop);
    expect(geometry.pageWidth).toBe(width);
    const nodes = rail.locator("[data-milestone]");
    await expect(nodes).toHaveCount(6);
    expect(await nodes.evaluateAll(links => links.every(link => link.scrollWidth <= link.clientWidth + 1))).toBe(true);
    const method = page.locator("#big5-model");
    await expect(method.locator("[data-linear-scale]")).toHaveCount(0);
    await expect(method.locator("h2")).toContainText("依据什么理论");
    const levels = method.locator("figure ol li");
    await expect(levels).toHaveCount(3);
    await expect(levels.nth(0).locator("span")).toHaveCount(5);
    await expect(levels.nth(1).locator("span")).toHaveCount(6);
    await expect(levels.nth(2).locator("b")).toHaveText(["E2 群体参与", "E5 刺激寻求"]);
    await expect(page.locator("#trio-insight h2")).toHaveText("大五人格测试结果怎么看？");
    const positions = await method.locator("[data-method-sources] > div").evaluateAll(cards =>
      cards.map(card => card.getBoundingClientRect().left));
    expect(positions).toHaveLength(2);
    expect(new Set(positions).size).toBe(desktop ? 2 : 1);
    const profiles = page.locator("#trio-insight figure [data-flagship-chart='profile']");
    await expect(profiles).toHaveCount(3);
    const chartRows = await profiles.evaluateAll(charts =>
      new Set(charts.map(chart => chart.getBoundingClientRect().top)).size
    );
    expect(chartRows).toBe(desktop ? 1 : 3);
    const people = page.locator("#big5-stories [data-flagship-portrait]");
    await expect(people).toHaveCount(8);
    expect(await people.evaluateAll(items => new Set(items.map(item => item.getBoundingClientRect().left)).size)).toBe(desktop ? 4 : 2);
    const scoring = page.locator("#big5-scoring");
    await expect(scoring.locator("figure svg")).toHaveCount(2);
    await expect(scoring.locator("ol li")).toHaveCount(3);
    await expect(scoring.locator("tbody tr")).toHaveCount(4);
    const positionsY = await scoring.locator("figure, ol, table").evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect().top));
    expect(positionsY[0]).toBeLessThan(positionsY[1]);
    expect(positionsY[1]).toBeLessThan(positionsY[2]);
    expect(await scoring.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await expect(page.locator("#big5-retest figure [data-r]")).toHaveCount(4);
    await expect(page.locator("#big5-stories ol li")).toHaveCount(3);
    const regions = page.locator("#big5-application [role=region]");
    await expect(regions).toHaveCount(5);
    for (const region of await regions.all()) {
      const visibleEnd = await region.evaluate(el => {
        el.scrollLeft = el.scrollWidth;
        const last = el.querySelector("thead th:last-child, li:last-child")!;
        const frame = getComputedStyle(el).display === "contents" ? el.parentElement! : el;
        const end = last.getBoundingClientRect().right <= frame.getBoundingClientRect().right + 1
          && (!el.querySelector("thead") || getComputedStyle(last).display === "table-cell");
        el.scrollLeft = 0;
        return end;
      });
      expect(visibleEnd).toBe(true);
    }
    const flow = page.locator("#big5-start");
    const steps = flow.locator("ol > li");
    await expect(steps).toHaveCount(3);
    expect(await steps.evaluateAll(items => new Set(items.map(el => el.getBoundingClientRect().left)).size)).toBe(desktop ? 3 : 1);
    await expect(flow.locator("a[href*='/take']")).toBeVisible();
    expect(await flow.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    const layouts = {
      // Timeline and comparison stack vertically. The comparison itself splits on desktop.
      "why-choose": desktop ? [1, 2] : [1, 1],

      "trio-insight": desktop ? [2] : [1],

      "big5-retest": desktop ? [2] : [1],
      "big5-standardization": desktop ? [2] : [1],
      "big5-action": desktop ? [2, 2] : [1, 1],
    };
    for (const [id, expected] of Object.entries(layouts)) {
      const columns = await page.locator(`#${id} div`).evaluateAll(containers =>
        containers.map(el => Array.from(el.children).filter(child => child.matches("article, figure")))
          .filter(cards => cards.length > 1)
          .map(cards => new Set(cards.map(card => card.getBoundingClientRect().left)).size)
      );
      expect(columns, id).toEqual(expected);
    }

    const clear = await page.locator("#big5-finish > p").evaluate(copy => {
      const range = document.createRange();
      range.selectNodeContents(copy);
      const lines = Array.from(range.getClientRects());
      const box = copy.getBoundingClientRect();
      return lines.length > 0 && lines.every((line, i) => !i || line.top >= lines[i-1].bottom)
        && box.top > copy.previousElementSibling!.getBoundingClientRect().bottom
        && box.bottom < copy.nextElementSibling!.getBoundingClientRect().top;
    });
    expect(clear).toBe(true);
  });
}

test("Big Five preview keeps keyboard focus, selection and panel label in sync", async ({ page }) => {
  await page.goto("/zh/tests/big-five-personality-test-ocean-model");
  const selected = page.locator('[data-profile-tabs] [aria-selected="true"]');
  const panel = page.locator("#big5-contrast");
  await page.locator("#big5-tab-E").click();
  for (const [key, axis] of [
    ["ArrowLeft", "O"],
    ["ArrowRight", "E"],
    ["ArrowRight", "C"],
    ["End", "O"],
    ["Home", "E"],
    ["Escape", "E"],
  ]) {
    await page.keyboard.press(key);
    const id = `big5-tab-${axis}`;
    await expect(selected).toHaveId(id);
    await expect(selected).toBeFocused();
    await expect(selected).toHaveAttribute("tabindex", "0");
    await expect(panel).toHaveAttribute("aria-labelledby", id);
  }
});
