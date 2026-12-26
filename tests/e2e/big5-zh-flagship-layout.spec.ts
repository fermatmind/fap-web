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
    // The master history figure uses alternating desktop columns and a
    // vertical chronological timeline on narrow screens, not a scroll rail.
    const rail = page.locator("[data-evidence-timeline] figure");
    await expect(rail).toHaveAccessibleName(/1936–2014/);
    await expect(rail.locator("li")).toHaveCount(6);
    await expect(rail.locator("li > strong")).toHaveText(["1936", "1961", "1963", "1990", "1992", "2014"]);
    const geometry = await rail.evaluate(el => {
      const cards = Array.from(el.querySelectorAll("li"));
      const boxes = cards.map(card => card.getBoundingClientRect());
      const frame = el.getBoundingClientRect();
      return { fits: boxes.every(box => box.left >= frame.left - 1 && box.right <= frame.right + 1),
        alternating: boxes.every((box,i)=>i%2 ? box.top>boxes[i-1].top : box.top<boxes[i+1].top),
        leftToRight: boxes.every((box,i)=>i===0||box.left>boxes[i-1].left),
        sequential: boxes.every((box,i)=>i===0||box.top>=boxes[i-1].bottom-1),
        pageWidth:document.documentElement.scrollWidth };
    });
    expect(geometry.fits).toBe(true);
    expect(desktop ? geometry.alternating && geometry.leftToRight : geometry.sequential).toBe(true);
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
    const sourceCards = [
      method.locator("article").filter({ has: page.getByRole("heading", { name: "哪些划分可以在公开资料中查到？", exact: true }) }),
      method.locator("article").filter({ has: page.getByRole("heading", { name: "费马怎样把侧面写成 90 道题？", exact: true }) }),
    ];
    await expect(sourceCards[0].locator('a[href="https://ipip.ori.org/"]')).toBeVisible();
    await expect(sourceCards[1].locator('a[href="/zh/personality/big-five/methodology"]')).toBeVisible();
    const methodBoxes = await Promise.all(sourceCards.map(card => card.boundingBox()));
    expect(methodBoxes.every(box => box !== null)).toBe(true);
    const [firstMethod, secondMethod] = methodBoxes;
    expect(desktop ? secondMethod!.x >= firstMethod!.x + firstMethod!.width - 1
      : secondMethod!.y >= firstMethod!.y + firstMethod!.height - 1).toBe(true);
    const profiles = page.locator("#trio-insight figure [data-flagship-chart='profile']");
    await expect(profiles).toHaveCount(3);
    // All three profiles now share an interactive report panel. Verify each
    // selectable chart and its exact sample facets rather than hidden boxes.
    const profileButtons = page.getByRole("group", { name: "选择报告对照示例" }).getByRole("button");
    await expect(profileButtons).toHaveCount(3);
    const samples = [["72", "88", "11"], ["77", "55", "5"], ["48", "46", "75"]];
    for (const [i, values] of samples.entries()) {
      await profileButtons.nth(i).click();
      await expect(profileButtons.nth(i)).toHaveAttribute("aria-pressed", "true");
      await expect(profiles.filter({ visible: true })).toHaveCount(1);
      const activeChart = profiles.nth(i);
      await expect(activeChart).toBeVisible();
      await expect(activeChart.locator("dl dt")).toHaveCount(3);
      await expect(activeChart.locator("dl dd")).toHaveText(values);
      expect(await activeChart.evaluate(el => {
        const box = el.getBoundingClientRect();
        return box.width > 0 && box.left >= 0 && box.right <= innerWidth && el.scrollWidth <= el.clientWidth + 1;
      })).toBe(true);
    }
    const people = page.locator("#big5-stories [data-flagship-portrait]");
    await expect(people).toHaveCount(8);
    expect(await people.evaluateAll(items => new Set(items.map(item => item.getBoundingClientRect().left)).size)).toBe(desktop ? 4 : 2);
    const scoring = page.locator("#big5-scoring");
    await expect(scoring.locator("figure svg")).toHaveCount(2);
    await expect(scoring.locator("ol li")).toHaveCount(3);
    await expect(scoring.locator("tbody tr")).toHaveCount(4);
    const scoreBoxes = await scoring.locator("figure, ol, table").evaluateAll(nodes =>
      nodes.map(node => { const b = node.getBoundingClientRect(); return { x:b.x,y:b.y,right:b.right,bottom:b.bottom }; }));
    expect(scoreBoxes).toHaveLength(4);
    const [chartA, chartB, stepsBox, tableBox] = scoreBoxes;
    if (desktop) {
      expect(chartB.x).toBeGreaterThanOrEqual(chartA.right - 1);
      expect(Math.min(stepsBox.y, tableBox.y)).toBeGreaterThanOrEqual(Math.max(chartA.bottom, chartB.bottom) - 1);
      expect(tableBox.x).toBeGreaterThanOrEqual(stepsBox.right - 1);
    } else {
      expect(scoreBoxes.slice(1).every((box, i) => box.y >= scoreBoxes[i].bottom - 1)).toBe(true);
    }
    expect(await scoring.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    await expect(page.locator("#big5-retest figure [data-r]")).toHaveCount(4);
    await expect(page.locator("#big5-stories ol li")).toHaveCount(3);
    const regions = page.locator("#big5-application [role=region]");
    await expect(regions).toHaveCount(4);
    expect(await regions.evaluateAll(nodes => nodes.map(el => el.getAttribute("aria-labelledby"))))
      .toEqual(["big5-silence", "big5-progress", "big5-relationship", "big5-tools-caption"]);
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
      // The HistoryLine timeline is tested above as a separate figure.
      // The following comparison has two cards, stacked on mobile.
      "why-choose": desktop ? [2] : [1],

      "trio-insight": desktop ? [2] : [1],

      "big5-retest": desktop ? [2] : [1],
      "big5-standardization": desktop ? [2] : [1],
      "big5-action": desktop ? [3, 2] : [1, 1],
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
