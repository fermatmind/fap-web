import { expect, test } from "@playwright/test";
import { startPublicContentApiFixture } from "./helpers/public-content-api-fixture";

const hostQuery = "use_xbridge3=true&loader_name=forest&need_sec_link=1&sec_link_scene=im&theme=light";

test.use({
  userAgent: "Mozilla/5.0 (Linux; Android 12; wv) AppleWebKit/537.36 Chrome/114.0.5735.196 Mobile Safari/537.36 BytedanceWebview",
  locale: "zh-CN",
  viewport: { width: 390, height: 844 },
});

let stopFixture: () => Promise<void>;
test.beforeAll(async () => { stopFixture = await startPublicContentApiFixture(); });
test.afterAll(async () => { await stopFixture?.(); });

test("hydrates the Chinese homepage without Map.groupBy and with restricted WebView storage @release", async ({ page, baseURL }) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  const origin = new URL(baseURL!).origin;
  await page.route("**/*", (route) => {
    const request = route.request();
    if (request.resourceType() === "script" && new URL(request.url()).origin !== origin) {
      return route.abort();
    }
    return route.continue();
  });
  await page.addInitScript(() => {
    Object.defineProperty(Map, "groupBy", { value: undefined, configurable: true });
    const deny = (surface: string) => () => {
      throw new DOMException(`${surface} is unavailable`, "SecurityError");
    };
    for (const storage of ["localStorage", "sessionStorage"]) {
      Object.defineProperty(window, storage, { get: deny(storage) });
    }
    Object.defineProperty(document, "cookie", { get: deny("cookie"), set: deny("cookie") });
  });

  const url = `/?${hostQuery}&unknown_host_parameter=1`;
  const response = await page.goto(url);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(new URL(url, origin).href);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh");
  // This button renders only once the client has subscribed to consent state.
  await expect(page.getByTestId("cookie-banner-decline")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "看清自己，走好每一步" })).toBeVisible();
  await page.getByRole("button", { name: "菜单", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "菜单" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Something went wrong" })).toHaveCount(0);
  expect(pageErrors).toEqual([]);
});
