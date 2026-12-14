import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Guide } from "@/components/rounds/Guide";
import guides from "@/components/rounds/guides.json";
import { PublicResource } from "@/components/friendship/PublicContent";
import { EncyclopediaPage } from "@/components/encyclopedia/EncyclopediaPage";
import { careerGuideLayout } from "@/components/encyclopedia/CareerGuideLayout";
import { publishedCareerPlanningGuides } from "@/lib/encyclopedia/registry";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

function checkLayout(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  expect(doc.querySelectorAll("h1")).toHaveLength(1);
  expect(doc.querySelector(".fm-article-sidebar .fm-article-related a")).not.toBeNull();
  const links = doc.querySelectorAll<HTMLAnchorElement>(".fm-article-desktop-toc a");
  expect(links.length).toBeGreaterThan(0);
  links.forEach(link => expect(doc.getElementById(link.hash.slice(1)), link.hash).not.toBeNull());
  return doc;
}

for (const locale of ["en", "zh", "zh-TW"] as const) {
  it(`preserves navigation and tools in ${locale} public resources`, () => {
    for (const item of guides) {
      const doc = checkLayout(renderToStaticMarkup(<Guide locale={locale} product={item.product} guide={item.slug} />));
      expect(doc.querySelector("h1")?.textContent).toBe(item[locale].h1);
    }
    for (const kind of ["questions", "how-to-play", "scores"] as const) {
      const doc = checkLayout(renderToStaticMarkup(<PublicResource locale={locale} kind={kind} />));
      if (kind === "questions") {
        expect(doc.querySelectorAll("[data-question-id]")).toHaveLength(24);
        expect(doc.querySelectorAll("a[download]")).toHaveLength(2);
      }
    }
    for (const seed of publishedCareerPlanningGuides()) {
      const suffix = seed.canonicalPaths[locale].slice(locale.length + 1);
      const doc = checkLayout(renderToStaticMarkup(<EncyclopediaPage locale={locale} suffix={suffix} careerLayout={careerGuideLayout} />));
      expect(doc.querySelector("#evidence table")).not.toBeNull();
    }
  });
}

it("keeps the existing personality layout even if a career layout is supplied", () => {
  const props = { locale: "zh", suffix: "/personality/enneagram/type-4" };
  expect(renderToStaticMarkup(<EncyclopediaPage {...props} careerLayout={careerGuideLayout} />))
    .toBe(renderToStaticMarkup(<EncyclopediaPage {...props} />));
});

it("checks the dedicated political reading routes rather than the generic questionnaire fallback", async () => {
  const { Guide: ValuesGuide } = await import("@/components/questionnaires/values/Guides");
  const { coordinatePage } = await import("@/components/questionnaires/coordinates/Page");
  const { default: values } = await import("@/lib/questionnaires/data/8-values-political.json");
  const { default: coordinates } = await import("@/lib/questionnaires/data/political-coordinates.json");
  for (const locale of ["en", "zh", "zh-TW"]) {
    for (const { id } of values.profiles) {
      const doc = checkLayout(renderToStaticMarkup(ValuesGuide({ locale, id })));
      expect(doc.querySelectorAll("[data-eight-values-result-reading]")).toHaveLength(1);
      expect(doc.querySelectorAll(".fm-article-related a")).toHaveLength(values.profiles.length - 1);
    }
    for (const { id } of coordinates.profiles) {
      const doc = checkLayout(renderToStaticMarkup(coordinatePage(locale, id)));
      expect(doc.querySelectorAll(".fm-article-related a")).toHaveLength(coordinates.profiles.length - 1);
    }
  }
});
