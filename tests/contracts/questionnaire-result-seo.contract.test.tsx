import { expectGuideLanguages } from "../fixtures/questionnaires/guideLanguages";
import { isExcludedResult } from "@/lib/seo/resultSearchPolicy";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { questionnaireGuidePath, questionnairePath } from "@/lib/questionnaires/paths";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
// Only the three approved public guides override personal-result copy.
const publicGuides: Record<string, {lead: string; context: string; score: string} | undefined> = {
  "/en/tests/explore/disc/results/single-d": {
    "lead": "If D has the highest selection count on the earlier 24-item test, the most frequent choice was to set the next step. The link opens the 60-item test.",
    "context": "Earlier 24-item version. Only the highest selection count leads. The current 60-item test cannot reproduce those counts. A useful question is whether you first clarify the outcome, owner and review time when a task is vague. This does not establish leadership suitability or decisiveness in every setting.",
    "score": "Each of the 24 choices adds one to a single direction. Each direction appears 12 times. If D alone leads, choosing a next step came up more often than any other response pattern. The count describes these choices only. It measures neither accuracy nor intensity and gives no population percentile."
  },
  "/en/tests/explore/disc/results/single-s": {
    "lead": "If S has the highest selection count on the earlier 24-item test, the most frequent choice was to keep a steady pace and support others. The link opens the 60-item test.",
    "context": "The 60-item test cannot reproduce the earlier 24-item counts. When a group agrees on a deadline, do you check whether everyone can keep up? Offering steady support can include setting limits and speaking up. It does not make one person responsible for everyone else.",
    "score": "Each direction appears 12 times in 24 pairs. Each choice adds one to the selected direction. If S alone leads, steady support was the most frequent choice. That count applies only to these pairs. It measures neither accuracy nor intensity and gives no population rank or percentile."
  },
  "/zh/tests/explore/disc/results/single-i": {
    "lead": "在旧版 24 题中，如果 I 的选择次数单独最高，说明最常选的是先带动交流。重新开测会打开 60 题版。",
    "context": "这里解释旧版 24 题的计数。现在开测使用 60 题，无法还原旧次数。 你可以回想自己是否常通过讲出来、邀请回应或分享想象来启动交流。这个计数不等于外向程度、受欢迎程度或社交能力。",
    "score": "旧版共 24 道二选一，每个方向出场 12 次，每题只给选中的方向加 1 次。如果 I 比另外三个方向都高，就按「表达带动」单项最高来读。次数只能在这 24 题内比较，不能换算成人群百分位、准确率或特质强度。"
  }
};
const slugs = ["disc", "response-color", "social-battery-test", "spirit-animal"];

describe("Result-specific bilingual search assets for the four early complete questionnaires", () => {
  it("gives all43results distinct native titles/descriptions while keeping substantive full report bodies", () => {
    const titles = { en: new Set<string>(), zh: new Set<string>() }, descriptions = { en: new Set<string>(), zh: new Set<string>() };
    let count = 0;
    for (const slug of slugs) {
      const quiz = JSON.parse(readFileSync(`lib/questionnaires/data/${slug}.json`, "utf8")) as Questionnaire;
      for (const profile of quiz.profiles) {
        count++;
        expect(profile.sections.length).toBeGreaterThanOrEqual(9);
        expect(profile.sections.flatMap(s => s.paragraphs.map(p => p.en)).join(" ").split(/\s+/).length).toBeGreaterThan(300);
        for (const locale of ["en", "zh"] as const) {
          expect(profile.seo).toBeDefined();
          const { title, description } = profile.seo!;
          expect(title[locale].trim().length).toBeGreaterThan(10); expect(description[locale].trim().length).toBeGreaterThan(40);
          expect(title[locale]).not.toBe(`${profile.title[locale]} · ${quiz.title[locale]}`);
          expect(description[locale]).not.toBe(profile.summary[locale]);
          expect(titles[locale].has(title[locale])).toBe(false); expect(descriptions[locale].has(description[locale])).toBe(false);
          titles[locale].add(title[locale]); descriptions[locale].add(description[locale]);
          if (locale === "en") expect(`${title.en} ${description.en}`).not.toMatch(/\p{Script=Han}/u);
          else { expect(title.zh).toMatch(/\p{Script=Han}/u); expect(description.zh).toMatch(/\p{Script=Han}/u); }
        }
      }
    }
    expect(count).toBe(43); expect(titles.en.size).toBe(43); expect(titles.zh.size).toBe(43);
  });

  it("serves all86native metadata sets through the actual play/explore callers with full body, stable canonical and comparison links", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); vi.resetModules();
    const play = await import("@/app/(localized)/[locale]/tests/play/[slug]/results/[portrait]/page");
    const explore = await import("@/app/(localized)/[locale]/tests/explore/[slug]/results/[profile]/page");
    const { prepareResultProfile } = await import("@/lib/questionnaires/result-content/readings");
    const maps = appendFunSitemapEntries([]);
    try {
      for (const slug of slugs) {
        const quiz = JSON.parse(readFileSync(`lib/questionnaires/data/${slug}.json`, "utf8")) as Questionnaire;
        const caller = slug === "response-color" ? play : explore;
        for (const locale of ["en", "zh"] as const) for (const profile of quiz.profiles) {
          const props = { params: Promise.resolve({ locale, slug, profile: profile.id, portrait: profile.id }) };
          const metadata = await caller.generateMetadata(props), html = renderToStaticMarkup(await caller.default(props));
          const path = questionnaireGuidePath(locale, slug, profile.id), dom = document.createElement("div"); dom.innerHTML = html;
          const guide = publicGuides[path];
          const description = guide?.lead ?? profile.seo!.description[locale];
          expect(metadata.title).toBe(profile.seo!.title[locale]); expect(metadata.description).toBe(description);
          expect(metadata.openGraph?.title).toBe(profile.seo!.title[locale]); expect(metadata.openGraph?.description).toBe(description);
          expect(metadata.alternates?.canonical).toBe(`https://fermatmind.com${path}`);
          const combination = profile.id.startsWith("tied-");
          if (combination) expect(metadata.alternates?.languages).toBeUndefined();
          else expectGuideLanguages(metadata, { en: `https://fermatmind.com${questionnaireGuidePath("en", slug, profile.id)}`, "zh-CN": `https://fermatmind.com${questionnaireGuidePath("zh", slug, profile.id)}` });

          expect(maps.some(e => e.loc === `https://fermatmind.com${path}`)).toBe((!combination) && !isExcludedResult(path));
          const title = dom.querySelector("h1")!;
          expect(title.textContent).toBe(profile.title[locale]);
          const lead = title.nextElementSibling;
          expect(lead?.tagName).toBe("P");
          expect(lead?.textContent).toBe(guide?.lead ?? profile.summary[locale]);
          const reading = prepareResultProfile(slug, profile);
          expect(reading.id).toBe(profile.id); expect(reading.directionIds).toEqual(profile.directionIds);
          const body = dom.querySelector(`[data-${reading.resultReading!.attribute}-result-reading="${profile.id}"]`);
          expect(body).not.toBeNull();
          expect(body!.textContent).toContain(reading.headline[locale]);
          // The original summary is already the page lead. A different accepted
          // editorial summary must still be preserved in the complete reading.
          if (guide) {
            expect(body!.textContent).toContain(guide.context);
          } else if (reading.summary[locale] === profile.summary[locale]) {
            expect(lead?.textContent).toBe(reading.summary[locale]);
          } else {
            expect(body!.textContent).toContain(reading.summary[locale]);
          }
          expect(body!.textContent).toContain(guide?.score ?? reading.scoreReading[locale]);
          for (const section of reading.sections) for (const paragraph of section.paragraphs) expect(body!.textContent).toContain(paragraph[locale]);
          const links = Array.from(dom.querySelectorAll("a"), a => a.getAttribute("href"));
          const landing = slug === "disc" ? `/${locale}/tests/disc-behavioral-style-test` : questionnairePath(locale, slug);
          expect(links).toContain(`${landing}#take-test`);
          for (const other of quiz.profiles.filter(p => p.id !== profile.id)) expect(links).toContain(questionnaireGuidePath(locale, slug, other.id));
          expect(dom.querySelectorAll("[data-facet-score], [data-archetype-count]")).toHaveLength(0);
        }
      }
    } finally { vi.unstubAllEnvs(); vi.resetModules(); }
  });
});
