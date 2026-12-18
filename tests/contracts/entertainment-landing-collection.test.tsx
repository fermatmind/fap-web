import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import {
  NativeDeck,
  NativeQuestion,
} from "@/components/entertainment/landing/NativePreview";
import { expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  collectionEntry,
  groups,
  expandedLanguages,
  baseLanguages,
} from "@/components/entertainment/landing/collection";
import { languages } from "@/lib/sevenSinsLocal/registry";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import { canResumeChoice } from "@/components/entertainment/landing/firstChoice";

const seven = "seven-sins-virtues-test";
it("allows only the 306 base and 14 expansion pairs", () => {
  const products = Object.values(groups).flat();
  expect(new Set(products).size).toBe(102);
  expect(expandedLanguages).toEqual(languages);
  expect(baseLanguages).toEqual(["zh", "zh-TW", "en"]);
  let count = 0;
  for (const slug of [
    ...products,
    seven,
    "global-history-quiz",
    "tsundere-dere-type",
    "mental-age",
    "flower",
    "friendship-quiz",
    "difficult-person-test",
    "moon-phase",
    "unknown",
  ]) {
    for (const lang of [...baseLanguages, ...languages, "xx"]) {
      const entry = collectionEntry(slug, lang);
      const allowed =
        slug === seven
          ? languages.some((l) => l === lang)
          : products.some((s) => s === slug) &&
            baseLanguages.some((l) => l === lang);
      expect(!!entry).toBe(allowed);
      if (entry) {
        expect(entry.resultSeoMode).toBe("inline_atlas");
        count++;
      }
    }
  }
  expect(count).toBe(320);
});
it("only resumes eligible text choices", () => {
  for (const slug of [
    "connection-ideals",
    "color-season",
    "inkblot-personality-quiz",
    "data-entry",
    seven,
    "natal-chart",
  ])
    expect(canResumeChoice(slug)).toBe(false);
  expect(canResumeChoice("aesthetic-core-test")).toBe(true);
});
it("retains closed rows in SSR and drops enhancements for unregistered pairs", () => {
  const props = {
    slug: "aesthetic-core-test",
    hero: <h1>Test</h1>,
    sections: <p>Original</p>,
    rows: [{ id: "one", name: "One", detail: "Description" }],
  };
  const html = renderToStaticMarkup(<CollectionLayout {...props} lang="en" />);
  expect(html).toContain("ItemList");
  expect(html).toMatch(/<details[^>]*>[\s\S]*Description[\s\S]*<\/details>/);
  expect(html).not.toMatch(/<details[^>]* open/);
  expect(html).toContain('href="#result-one"');
  expect(renderToStaticMarkup(<CollectionLayout {...props} lang="ar" />)).toBe(
    "<main><h1>Test</h1><p>Original</p></main>",
  );
});

it("shares the visual grid and card between the classic and collection openings", () => {
  for (const classic of [true, false]) {
    const output = renderToStaticMarkup(
      <VisualHero
        classic={classic}
        lead={<h1>Title</h1>}
        deck={<button>Sample</button>}
      />,
    );
    const template = document.createElement("template");
    template.innerHTML = output;
    const grid = template.content.querySelector("[data-visual-grid]")!;
    expect(grid.querySelector("[data-visual-lead] h1")?.textContent).toBe(
      "Title",
    );
    expect(grid.querySelector("[data-visual-deck] button")?.textContent).toBe(
      "Sample",
    );
    expect(grid.classList.contains("intro")).toBe(classic);
  }
});

it("projects the localized example and question in different slots without a browser", () => {
  const html = renderToStaticMarkup(
    <CollectionLayout
      slug="avengers-character"
      lang="zh-TW"
      rows={[{ id: "first", name: "範例角色", detail: "特點" }]}
      hero={null}
      question={<span>第一題</span>}
      start={
        <>
          <VisualHero
            art
            lead={<h1>角色</h1>}
            deck={<NativeDeck>Art</NativeDeck>}
          />
          <NativeQuestion />
        </>
      }
    />,
  );
  expect(html).toMatch(
    /data-native-card[\s\S]*範例角色[\s\S]*<\/header><span>第一題<\/span>/,
  );
});

it("binds the reading examples and shared closing to their exact localized products", async () => {
  const { reflection } = await import(
    "@/components/entertainment/landing/reflection"
  );
  const { CollectionFinish } = await import(
    "@/components/entertainment/landing/CollectionFinish"
  );
  const { VisualFAQ, VisualQuestion } = await import(
    "@/components/entertainment/landing/VisualSections"
  );
  for (const slug of Object.values(groups).flat())
    for (const lang of baseLanguages) {
      const family = collectionEntry(slug, lang)!.family;
      if (family === "politics") continue;
      const example = reflection(slug, lang);
      expect(example, slug + " " + lang).toBeDefined();
      expect(example![1].length).toBeGreaterThan(12);
      if (
        ["archetype", "questionnaire", "calculator"].includes(family) ||
        slug === "autobattler-playstyle-quiz"
      ) {
        const html = renderToStaticMarkup(
          <CollectionFinish slug={slug} lang={lang} />,
        );
        expect(html).toContain("data-finish-facts");
        expect(html).toContain(
          family === "calculator"
            ? "#ent-calculator"
            : family === "interactive"
              ? "#ent-arena"
              : "/" + lang + "/tests/explore/" + slug + "/take",
        );
      }
    }
  const html = renderToStaticMarkup(
    <VisualFAQ id="sample" caption="FAQ" title="Example">
      {[1, 2, 3, 4].map((n) => (
        <VisualQuestion key={n} open={n < 4} question={"Question " + n}>
          Answer {n}
        </VisualQuestion>
      ))}
    </VisualFAQ>,
  );
  expect(html).toContain("data-faq-panel");
  expect(html).toContain("Answer 4");
  expect(html.match(/<details open/g)).toHaveLength(3);
});

it("keeps result reading notes in the intended language and outside the question runner", async () => {
  const { resultReading } = await import(
    "@/components/entertainment/landing/resultReading"
  );
  for (const [slug, notes] of Object.entries(resultReading)) {
    for (const [lang, text] of Object.entries(notes ?? {})) {
      expect(collectionEntry(slug, lang), slug + " " + lang).toBeDefined();
      const html = renderToStaticMarkup(
        <CollectionLayout
          slug={slug}
          lang={lang}
          hero={<h1>{slug}</h1>}
          start={<button>Start</button>}
        />,
      );
      const dom = document.createElement("div");
      dom.innerHTML = html;
      const note = dom.querySelector("[data-result-reading]");
      expect(note?.textContent).toBe(text);
      expect(note?.closest("form,button,details")).toBeNull();
    }
  }
  for (const lang of baseLanguages) {
    expect(
      renderToStaticMarkup(
        <CollectionLayout slug={seven} lang={lang} hero={null} />,
      ),
    ).not.toContain("data-result-reading");
  }
  expect(
    renderToStaticMarkup(
      <CollectionLayout slug="dexter" lang="zh" hero={null} />,
    ),
  ).not.toContain("data-result-reading");
});
