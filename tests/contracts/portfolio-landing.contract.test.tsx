import { checkLandingAndRenderFallback } from "../fixtures/questionnaires/landingRollout";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PortfolioFlagshipLanding, hasPortfolioFlagship } from "@/components/tests/PortfolioFlagshipLanding";
import { buildPortfolioPreview, hasPortfolioLanding } from "@/lib/entertainment/portfolioLanding";
import entries from "@/lib/entertainment/portfolioLandingEntries.json";
import { questionnairePath } from "@/lib/questionnaires/paths";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";

const retiredDraftCopy = /optional saving|(?:draft|progress)[^.。]{0,96}24[- ]hours?|(?:草稿|作答進度|答题进度)[^.。]{0,96}24\s*(?:小时|小時)|可[选選]保存/u;

function checkFlagshipLanding(markup: string, slug: string, where: string) {
  const container = document.createElement("div");
  container.innerHTML = markup;
  const landing = container.querySelector(`[data-flagship-entry="${slug}"]`);
  expect(landing, where).not.toBeNull();
  if (slug === "8-values-political") {
    expect(landing!.querySelectorAll("h1"), where).toHaveLength(1);
    expect(landing!.querySelectorAll(".vChapter"), where).toHaveLength(11);
    expect(landing!.querySelectorAll("#axes a[href*='/results/']"), where).toHaveLength(8);
    expect(landing!.querySelectorAll("#faq details"), where).toHaveLength(8);
    expect(landing!.querySelectorAll("#vFirst [role=radio]"), where).toHaveLength(5);
    expect(markup, where).not.toMatch(retiredDraftCopy);
    return;
  }
  if (slug === "political-coordinates") {
    expect(landing!.querySelectorAll("h1"), where).toHaveLength(1);
    expect(landing!.querySelectorAll(".chapter"), where).toHaveLength(9);
    expect(landing!.querySelectorAll("#faq details"), where).toHaveLength(5);
    expect(landing!.querySelectorAll("#map a[href*='/results/']"), where).toHaveLength(4);
    expect(landing!.querySelectorAll("#pcInline [role=radio]"), where).toHaveLength(5);
    expect(markup, where).not.toMatch(retiredDraftCopy);
    return;
  }
  expect(Array.from(landing!.querySelectorAll("[data-ent-module]"), section => section.getAttribute("data-ent-module")), where).toEqual([
    "hero", "summary", "method", "profiles", "interpretation", "related", "comparison", "reference",
  ]);
  expect(landing!.querySelectorAll("h1"), where).toHaveLength(1);
  if (landing!.hasAttribute("data-ent-family")) {
    const lead = landing!.querySelector("[data-visual-lead]");
    expect(lead?.firstElementChild?.tagName, where).toBe("H1");
    expect(lead?.querySelector("nav [lang]"), where).toBeNull();
    expect(lead?.querySelectorAll("[data-hero-facts] > span").length, where).toBeGreaterThan(0);
    const answers = landing!.querySelector("[data-faq-panel]")?.textContent;
    if (slug === "social-battery-test") expect(answers, where).toContain("9 ÷ 3 = 3");
    if (slug === "abstract-reasoning") expect(answers, where).toContain("BCA");
    if (slug === "response-color") expect(answers, where).toContain(where.startsWith("/en/") ? "7, 7, 5 and 5" : "7、7、5、5");
  }
  const englishDere = where === "/en/tests/explore/tsundere-dere-type";
  expect(landing!.querySelectorAll("[data-ent-faq]"), where).toHaveLength(englishDere ? 9 : landing!.hasAttribute("data-ent-family") ? 8 : 6);
  if (englishDere) {
    const preview = landing!.querySelector("#dere-result-preview");
    expect(preview?.textContent).toContain("Example result");
    expect(Array.from(preview!.querySelectorAll("dd:not([aria-hidden])"), item => item.textContent))
      .toEqual(["6 / 16", "6 / 16", "3 / 16", "1 / 16"]);
  }
  expect(landing!.querySelector("[data-ent-boundary]")?.hasAttribute("open"), where).toBe(false);
  expect(markup, where).not.toMatch(retiredDraftCopy);
}

describe("Mode A portfolio flagship landings", () => {
  it("only enables the 85 in-scope native questionnaire landings", async () => {
    expect(Object.keys(entries)).toHaveLength(85);
    for (const slug of ["disc", "mental-age", "seven-sins-virtues-test", "gta-6-character-quiz", "global-history-quiz", "friendship-quiz"]) {
      expect(hasPortfolioLanding(slug)).toBe(false);
      expect(hasPortfolioFlagship(slug)).toBe(false);
    }
    for (const slug of Object.keys(entries)) {
      // The nine-chapter reader has its own SSR route and retains the portfolio entry.
      expect(hasPortfolioFlagship(slug), slug).toBe(slug !== "political-coordinates");
      const quiz = await loadQuestionnaire(slug);
      expect(quiz?.slug, slug).toBe(slug);
      if (!quiz) continue;
      for (const index of [0, 1, 2]) {
        const sample = buildPortfolioPreview(quiz, index);
        expect(sample.kind, slug).not.toBe("format");
        if (sample.kind === "matches") {
          expect(sample.profileIds.length, slug).toBeGreaterThan(0);
          for (const id of sample.profileIds) expect(quiz.profiles.some(profile => profile.id === id), slug).toBe(true);
        } else if (sample.kind === "practice") {
          expect(sample.total, slug).toBe(quiz.questions.length);
          expect(sample.correct, slug).toBe(sample.scores.reduce((sum, score) => sum + score.value, 0));
        }
      }
    }
  }, 120_000);

  it("serves the complete English and Simplified Chinese landings through the public entry routes", async () => {
    const { default: ExplorePage } = await import("@/app/(localized)/[locale]/tests/explore/[slug]/page");
    const { default: PlayPage } = await import("@/app/(localized)/[locale]/tests/play/[slug]/page");
    const { entertainmentReaderPath } = await import("@/lib/entertainment/playRoutes.mjs");
    for (const locale of ["en", "zh"] as const) {
      for (const slug of Object.keys(entries)) {
        const path = questionnairePath(locale, slug);
        const props = { params: Promise.resolve({ slug, locale }) };
        const render = () => entertainmentReaderPath(path).includes("/play/") ? PlayPage(props) : ExplorePage(props);
        checkFlagshipLanding(await checkLandingAndRenderFallback(locale, render, slug), slug, path);
      }
    }
  }, 120_000);

  it("connects all Traditional Chinese entries to their existing localised readers", async () => {
    const { default: ExplorePage } = await import("@/app/(traditional)/zh-TW/[...path]/page");
    const { default: PlayPage } = await import("@/app/(traditional)/zh-TW/tests/play/[slug]/page");
    const { entertainmentReaderPath } = await import("@/lib/entertainment/playRoutes.mjs");
    for (const slug of Object.keys(entries)) {
      const path = questionnairePath("zh-TW", slug);
      const render = () => entertainmentReaderPath(path).includes("/play/")
        ? PlayPage({ params: Promise.resolve({ slug }) })
        : ExplorePage({ params: Promise.resolve({ path: path.split("/").slice(2) }) });
      checkFlagshipLanding(await checkLandingAndRenderFallback("zh-TW", render, slug), slug, path);
    }
  }, 120_000);

  it("preserves result IDs and canonical collection when rendering the sample", async () => {
    const quiz = (await loadQuestionnaire("response-color"))!;
    const markup = renderToStaticMarkup(<PortfolioFlagshipLanding quiz={quiz} locale="en" />);
    expect(markup).toContain('data-flagship-entry="response-color"');
    expect(markup).toContain('/en/tests/explore/response-color/results/');
    expect(markup).toContain("<h1");
  });

  it("shows real timed output for data entry without adding a fictitious question", async () => {
    const quiz = (await loadQuestionnaire("data-entry"))!;
    const markup = renderToStaticMarkup(<PortfolioFlagshipLanding quiz={quiz} locale="en" />);
    expect(markup).toContain("character KPH");
    expect(markup).not.toContain("data-explore-choice");
    expect(markup).toContain("Inspect a fictional source record");
    expect(markup).toContain("Exact field accuracy");
  });
});
