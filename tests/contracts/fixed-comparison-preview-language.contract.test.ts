import { execFileSync } from "node:child_process";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { generateMetadata } from "@/app/(localized)/[locale]/career-compare/[pair]/page";
import { getModularComparisonSpec, listModularComparisonSpecs } from "@/lib/career/modularComparisons/registry";
import { legacyModularComparisonSpecs } from "@/lib/career/modularComparisons/legacy";
import { wave3ComparisonSpecs } from "@/lib/career/modularComparisons/wave3";
import manifest from "@/content/career-comparisons/manifest.json";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { resolveLocaleSwitchHref, resolveTraditionalSwitchHref } from "@/components/i18n/useLocaleSwitchHref";

import { comparisonDisplayMarkdown, isFixedComparisonPreviewEnabled } from "@/lib/career/fixedComparisonPreview";

vi.mock("@/lib/career/fixedComparisonDraft", () => ({
  readFixedComparisonDraft: () => ({ title: "Markdown title", description: "Markdown description" }),
}));

const isolatedPack = mkdtempSync(join(tmpdir(), "fixed-comparison-language-"));
beforeAll(() => {
  execFileSync(process.execPath, ["scripts/career/build-comparison-content-pack.mjs", "--out-dir", isolatedPack]);
}, 60000);
beforeEach(() => { vi.stubEnv("FERMAT_CAREER_COMPARISON_PACK_DIR", isolatedPack); });
afterEach(() => vi.unstubAllEnvs());
afterAll(() => rmSync(isolatedPack, { recursive: true, force: true }));

describe("Fixed comparison preview language identity", () => {
  it.each(["production", "development"])("opens the released reader by default in %s", environment => {
    vi.stubEnv("NODE_ENV", environment);
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", undefined);
    expect(isFixedComparisonPreviewEnabled()).toBe(true);
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", "0");
    expect(isFixedComparisonPreviewEnabled()).toBe(false);
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", "1");
    expect(isFixedComparisonPreviewEnabled()).toBe(true);
  });
  const id = "computer-systems-analysts-vs-database-architects";
  it("preserves the pair when switching from Traditional to either source language", () => {
    expect(resolveLocaleSwitchHref(`/zh-TW/career-compare/${id}`, "en")).toBe(`/en/career-compare/${id}`);
    expect(resolveLocaleSwitchHref(`/zh-TW/career-compare/${id}`, "zh")).toBe(`/zh/career-compare/${id}`);
  });
  it("uses the rendered Traditional counterpart and rejects a different pair or external target", () => {
    const page = document.createElement("div");
    page.innerHTML = `<nav data-comparison-languages><a lang="zh-TW" href="/zh-TW/career-compare/${id}">繁體中文</a></nav>`;
    expect(resolveTraditionalSwitchHref(`/en/career-compare/${id}`, page)).toBe(`/zh-TW/career-compare/${id}`);
    expect(resolveTraditionalSwitchHref("/en/career-compare/another-pair", page)).toBe("/zh-TW/tests");
    page.querySelector("a")!.href = `https://other.example/zh-TW/career-compare/${id}`;
    expect(resolveTraditionalSwitchHref(`/en/career-compare/${id}`, page)).toBe("/zh-TW/tests");
  });
});

describe("Incomplete exercise display", () => {
  const prefix = Array.from({ length: 6 }, (_, i) => `## ${i + 1}\nKeep ${i}\n`).join("");
  it("hides an exercise without an answer, preserving other modules", () => {
    const input = `${prefix}## 7\nTry this\n## 8\nFAQ\n`;
    expect(comparisonDisplayMarkdown(input)).toBe(`${prefix}## 8\nFAQ\n`);
  });
  it.each(["样答", "樣答", "Sample answer"])("keeps an exercise with %s", label => {
    const input = `${prefix}## 7\n${label}\n## 8\nFAQ\n`;
    expect(comparisonDisplayMarkdown(input)).toBe(input);
  });
});

describe("Released fixed comparison boundary", () => {
  const locales = ["zh", "en", "zh-TW"] as const;
  const wave3Pairs = new Set(wave3ComparisonSpecs.map(({ pairId }) => pairId));

  const wave4Pairs = new Set(manifest.map(({ id }) => id).filter(id =>
    !wave3Pairs.has(id) && !legacyModularComparisonSpecs.some(({ pairId }) => pairId === id)
  ));

  it("preserves 252 original readers and releases all three languages for each Wave 4 pair", () => {
    const specs = listModularComparisonSpecs();
    expect(wave3ComparisonSpecs).toHaveLength(251);
    expect(wave3Pairs.size).toBe(251);
    expect(wave3ComparisonSpecs.every(({ tools }) =>
      tools.cards.length === 4 && tools.cards.every(({ meta }) => meta.trim())
    )).toBe(true);
    expect(wave3ComparisonSpecs.every(({ locale, desktopExercise }) =>
      locale === "zh" && desktopExercise.collapseAnswersInitially === true
    )).toBe(true);
    const existing = specs.filter(({ pairId }) => !wave3Pairs.has(pairId) && !wave4Pairs.has(pairId));
    expect(specs).toHaveLength(2205);
    expect(wave4Pairs.size).toBe(400);
    for (const pairId of wave4Pairs) {
      expect(specs.filter(spec => spec.pairId === pairId).map(spec => spec.locale).sort())
        .toEqual([...locales].sort());
    }
    expect(existing).toHaveLength(252);
    expect(new Set(existing.map(({ pairId }) => pairId)).size).toBe(84);
    expect(existing.every(({ pairId }) =>
      locales.every(locale => getModularComparisonSpec(locale, pairId))
    )).toBe(true);
  });
  it("binds every three-language draft and context to the approved manifest", () => {
    expect(execFileSync(process.execPath, ["scripts/career/check-comparison-assets.mjs"], { encoding: "utf8" })).toContain("734 pairs, 2202 source/context bindings");
  });
  it.each(listModularComparisonSpecs())("indexes only the registered $locale/$pairId reader", async ({ locale, pairId }) => {
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", "1");
    const path = `/${locale}/career-compare/${pairId}`;
    const metadata = await generateMetadata({ params: Promise.resolve({ locale, pair: pairId }) });
    expect(metadata.robots).toEqual({ index: true, follow: true });
    const url = (language: typeof locales[number]) => `https://fermatmind.com/${language}/career-compare/${pairId}`;
    expect(metadata.alternates).toEqual({
      canonical: url(locale),
      languages: {
        "zh-CN": url("zh"),
        en: url("en"),
        "zh-TW": url("zh-TW"),
        "x-default": url("en"),
      },
    });

    const response = await proxy(new NextRequest(`https://fermatmind.com${path}`));
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBeNull();

    const staging = await proxy(new NextRequest(`https://staging.fermatmind.com${path}`));
    expect(staging.headers.get("x-robots-tag")).toBe("noindex, nofollow, noarchive");

    const reversePath = `/${locale}/career-compare/${pairId.split("-vs-").reverse().join("-vs-")}`;
    const reverse = await proxy(new NextRequest(`https://fermatmind.com${reversePath}`));
    expect(reverse.status).toBe(301);
    expect(new URL(reverse.headers.get("location")!).pathname).toBe(path);
    expect(reverse.headers.get("x-robots-tag")).toBe("noindex, follow");

    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", "0");
    const disabled = await proxy(new NextRequest(`https://fermatmind.com${path}`));
    expect(disabled.status).toBe(404);
  });

  it.each(["en", "zh-TW"] as const)("serves the index with noindex and preserves %s canonical reverse redirects", async locale => {
    const { id, slugs } = manifest.find(({ id }) => wave4Pairs.has(id))!;
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", undefined);
    const metadata = await generateMetadata({ params: Promise.resolve({ locale, pair: id }) });
    expect(metadata.robots).toEqual({ index: true, follow: true });
    const index = await proxy(new NextRequest(`https://fermatmind.com/${locale}/career-compare`));
    expect(index.headers.get("x-robots-tag")).toBe("noindex, follow");
    const response = await proxy(new NextRequest(`https://fermatmind.com/${locale}/career-compare/${id}`));
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBeNull();
    const reverse = await proxy(new NextRequest(`https://fermatmind.com/${locale}/career-compare/${[...slugs].reverse().join("-vs-")}`));
    expect(reverse.status).toBe(301);
    expect(reverse.headers.get("x-robots-tag")).toBe("noindex, follow");
    expect(new URL(reverse.headers.get("location")!).pathname).toBe(`/${locale}/career-compare/${id}`);
    vi.stubEnv("FERMATMIND_FIXED_COMPARE_ENABLED", "0");
    const closed = await proxy(new NextRequest(`https://fermatmind.com/${locale}/career-compare/${id}`));
    expect(closed.status).toBe(404);
  });
});
