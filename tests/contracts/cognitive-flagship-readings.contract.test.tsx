import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Reading, readingMeta } from "@/components/cognitive/Reading";
import {
  cognitivePath,
  cognitiveSlug,
  cognitiveIds,
} from "@/lib/tests/cognitiveRoutes";
import { buildCompletePublicSitemapEntries } from "@/lib/seo/publicSitemap";
import workshop from "@/components/cognitive/workshop.json";
import readings from "@/components/cognitive/readings.json";
import stacks from "@/lib/tests/cognitiveStacks.json";

const locales = ["en", "zh", "zh-TW"];
describe("Public cognitive readings", () => {
  it("publishes only complete language groups and leaves private results out", () => {
    const roots = locales.map((l) => ({
      loc: "https://fermatmind.com/" + l + "/tests/" + cognitiveSlug,
    }));
    const details = (items: typeof roots) =>
      buildCompletePublicSitemapEntries(items).filter((e) =>
        e.loc.includes("/" + cognitiveSlug + "/results/"),
      );
    expect(details(roots.slice(0, 1))).toHaveLength(0);
    const pages = details(roots);
    expect(pages).toHaveLength(72);
    expect(new Set(pages.map((p) => p.loc)).size).toBe(72);
    for (const item of pages)
      expect(Object.keys(item.alternates ?? {}).sort()).toEqual([
        "en",
        "x-default",
        "zh-CN",
        "zh-TW",
      ]);
  });
  it.each(locales)("renders 24 distinct %s readings", (locale) => {
    const titles = new Set(),
      scenes = new Set();
    for (const profile of cognitiveIds) {
      const route = { slug: cognitiveSlug, profile, locale };
      const meta = readingMeta(route);
      titles.add(meta.title);
      expect(meta.alternates?.canonical).toContain(
        cognitivePath(locale, profile),
      );
      const html = renderToStaticMarkup(<Reading route={route} />);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const scene =
        readings[profile as keyof typeof readings][locales.indexOf(locale)][1];
      scenes.add(scene);
      const caseStudy = doc.querySelector('[data-workshop="' + profile + '"]');
      expect(caseStudy?.querySelectorAll("h3")).toHaveLength(2);
      for (const heading of caseStudy!.querySelectorAll("h3"))
        expect(heading.textContent?.split(" · ")).toHaveLength(2);
      const order = workshop.debrief[profile as keyof typeof workshop.debrief];
      if (order)
        expect(caseStudy?.textContent).toContain(
          order[locales.indexOf(locale)].replace("回访目标", "再次到课目标"),
        );
      expect(doc.querySelector("article")?.textContent).toContain(scene);
      expect(doc.querySelectorAll("h1")).toHaveLength(1);
      expect(doc.querySelector('a[href$="/take"]')).toBeTruthy();
      expect(
        [...doc.querySelectorAll("ol strong")].map((x) => x.textContent),
      ).toEqual(stacks[profile as keyof typeof stacks] ?? []);
    }
    expect(titles.size).toBe(24);
    expect(scenes.size).toBe(24);
  });
});
