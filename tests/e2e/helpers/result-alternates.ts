import { expect, type Page } from "@playwright/test";
import reviewed from "../../../lib/seo/lowExposureResults.json";
import { isArchivedEntertainmentPath } from "../../../lib/seo/discoverabilityExposurePolicy";
import { isExcludedResult } from "../../../lib/seo/resultSearchPolicy";

const locales = [["en", "en"], ["zh", "zh-CN"], ["zh-TW", "zh-TW"]] as const;

// Use the editorial decision for each translation, never the observed DOM,
// to distinguish public readings from pages eligible for search.
export async function expectReadingLanguages(page: Page, suffix: string) {
  const path = new URL(page.url()).pathname;
  expect(locales.map(([locale]) => "/" + locale + suffix)).toContain(path);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://fermatmind.com" + path);
  const [, slug, id] = suffix.match(/^\/tests\/explore\/([^/]+)\/results\/([^/]+)$/) ?? [];
  const excluded = (reviewed as Record<string, Record<string, string[]>>)[slug];
  const available = locales.filter(([locale]) => !excluded?.[locale]?.includes(id) && !isExcludedResult("/" + locale + suffix));
  const blocked = isArchivedEntertainmentPath(path) || isExcludedResult(path);
  const links = page.locator('link[rel="alternate"][hreflang]');
  if (blocked) {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^noindex, follow(?:,|$)/);
    await expect(links).toHaveCount(0);
    return;
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /^index, follow(?:,|$)/);
  const expected = new Map<string, string>();
  if (available.length > 1) {
    for (const [locale, tag] of available) expected.set(tag, "https://fermatmind.com/" + locale + suffix);
    if (expected.has("en")) expected.set("x-default", expected.get("en")!);
  }
  await expect(links).toHaveCount(expected.size);
  for (const [tag, url] of expected) {
    await expect(page.locator(`link[rel="alternate"][hreflang="${tag}"]`)).toHaveAttribute("href", url);
  }
}
