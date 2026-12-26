import { test, expect, type Browser, type Response } from "@playwright/test";
import { key } from "../../components/disc60/draft";

type ShellWindow = Window & {
  holdRenderer: (name: string, load: () => Promise<unknown>) => Promise<unknown>;
  held: string[];
  loaded: string[];
  releaseRenderers: () => void;
};

// Match only the two deferred import factories in dev and production.
// Blocking a whole chunk also blocks LocaleProvider and the draft bootstrap.
const loader = /[\w$]+\.A\((?:"[^"]+"|\d+)\)\.then\(\(?([\w$]+)\)?\s*=>\s*\(\{\s*default:\s*\1\.(SiteHeader|CookieBanner)\s*\}\)\)/g;
const both = ["CookieBanner", "SiteHeader"];

// Discover the current locale's actual loader chunks in a separate context.
// Proxying every development chunk serializes unrelated framework downloads.
async function rendererChunks(browser: Browser, urls: string[]) {
  const chunks = new Set<string>();
  for (const url of urls) {
    const probe = await browser.newPage({ viewport: { width: 390, height: 844 } });
    try {
      const responses = new Map<string, Response>();
      const collect = (response: Response) => {
        if (response.request().resourceType() === "script" && new URL(response.url()).pathname.startsWith("/_next/static/chunks/")) {
          // A redirect has no readable script body. Playwright emits the destination separately.
          if (response.status() >= 300 && response.status() < 400) return;
          responses.set(response.url(), response);
        }
      };
      probe.on("response", collect);
      await probe.goto(url);
      await expect(probe.locator('[data-site-header-ready="true"]')).toBeVisible({ timeout: 15000 });
      probe.off("response", collect);
      const found: string[] = [];
      for (const [src, response] of responses) {
        expect(response.ok(), new URL(src).pathname).toBe(true);
        const text = await response.text();
        if (!text.includes("SiteHeader") && !text.includes("CookieBanner")) continue;
        for (const match of text.matchAll(loader)) {
          chunks.add(new URL(src).pathname);
          found.push(match[2]);
        }
      }
      expect(found.sort()).toEqual(both);
    } finally {
      await probe.close();
    }
  }
  return chunks;
}

for (const locale of ["en", "zh", "zh-TW"] as const) {
  test(`@release ${locale} disc: delayed navigation and consent scripts do not block answering`, async ({ page, browser, baseURL }) => {
    const landing = `/${locale}/tests/disc-behavioral-style-test`;
    const take = `/${locale}/tests/explore/disc/take`;
    const chunks = await rendererChunks(browser, [landing, take].map(path => new URL(path, baseURL).href));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => {
      const shell = window as unknown as ShellWindow;
      shell.held = [];
      shell.loaded = [];
      const gate = new Promise<void>(resolve => { shell.releaseRenderers = resolve; });
      shell.holdRenderer = (name, load) => {
        shell.held.push(name);
        return gate.then(load).then(module => {
          shell.loaded.push(name);
          return module;
        });
      };
    });
    await page.route(url => chunks.has(url.pathname), async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace(loader, (call, _module, name) =>
        `window.holdRenderer("${name}",()=>${call})`
      );
      await route.fulfill({ response, body });
    });
    const held = () => page.evaluate(() => (window as unknown as ShellWindow).held.slice().sort());
    const documents: string[] = [];
    page.on("request", request => {
      if (request.isNavigationRequest() && new URL(request.url()).pathname === take) documents.push(take);
    });
    try {
      await page.goto(landing, { waitUntil: "domcontentloaded" });
      const first = page.locator('[data-testid=disc60-first] [role="radio"]').first();
      await expect(first).toBeEnabled();
      await expect.poll(held).toEqual(both);
      await first.click();
      await expect(page).toHaveURL(new RegExp(`${take}(?:\\?|$)`));
      const takePage = page.getByTestId("disc60-take");
      await expect(takePage.locator("#DISC_L60_002")).toBeVisible();
      const options = takePage.getByRole("radio");
      await expect(options).toHaveCount(5);
      for (const option of await options.all()) await expect(option).toBeEnabled();
      await expect(takePage.getByRole("radio", { checked: true })).toHaveCount(0);
      await expect.poll(held).toEqual(both);
      expect(documents).toEqual([take]);
      const answers = await page.evaluate(k => JSON.parse(sessionStorage.getItem(k)!).answers, key(locale));
      expect(answers).toEqual({ DISC_L60_001: "1" });
    } finally {
      await page.evaluate(() => (window as unknown as ShellWindow).releaseRenderers?.());
    }
    await expect.poll(() => page.evaluate(() => (window as unknown as ShellWindow).loaded.slice().sort())).toEqual(both);
    await expect(page.locator('[data-site-header-ready="true"]')).toBeVisible();
    await expect(page.locator('[data-cookie-banner="true"]')).toHaveCount(0);
    await page.unrouteAll({ behavior: "wait" });
    await page.goBack({ waitUntil: "domcontentloaded" });
    await page.evaluate(() => (window as unknown as ShellWindow).releaseRenderers?.());
    await expect(page.getByTestId("disc60-resume")).toBeVisible();
    await expect(page.locator('[data-cookie-banner="true"]')).toBeVisible();
  });
}
