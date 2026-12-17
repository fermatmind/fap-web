import enNavigation from "@/content/tests/iq-master/cognitive-nav.en.json";
import twNavigation from "@/content/tests/iq-master/cognitive-nav.zh-TW.json";
import { validateGuide } from "@/components/cognitive/validateGuide";
import { guide } from "@/content/tests/flagship/jung-cognitive-functions-test/en";
import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  CognitiveLanding,
  cognitiveMetadata,
} from "@/components/cognitive/Landing";
import { CognitiveProfile } from "@/components/cognitive/Profile";
import sample from "@/components/cognitive/sample.json";
import {
  firstByLocale,
  stageCognitiveAnswer,
  consumeCognitiveAnswer,
} from "@/lib/quiz/cognitiveFirst";
import tw from "@/lib/quiz/cognitiveTaiwan.json";
import {
  appendTraditionalProductSitemapEntries,
  buildPublicSitemapEntries,
} from "@/lib/seo/publicSitemap";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
const paidExample = {
  ...sample,
  document: Object.fromEntries(
    Object.entries(sample.document).map(([k, v]) => [
      k,
      { ...v, sample: false, ai: "Private report example" },
    ]),
  ),
};
describe("Independent cognitive assessment", () => {
  it.each(["zh", "zh-TW", "en"] as const)(
    "serves the whole landing and a matching FAQ in %s",
    (locale) => {
      const doc = new DOMParser().parseFromString(
        renderToStaticMarkup(<CognitiveLanding locale={locale} />),
        "text/html",
      );
      const chapterCount = 15;
      if (locale !== "zh") {
        const nav=[...doc.querySelectorAll("[data-assessment-slot-nav] a")];
        expect(nav.map(a=>a.textContent)).toEqual(Object.values(locale==="en" ? enNavigation : twNavigation));
        expect(nav.map(a=>a.getAttribute("href"))).toEqual([...doc.querySelectorAll("[data-assessment-slot]")].map(c=>"#"+c.id));
        expect(doc.querySelector("header:has(h1)")?.textContent).not.toMatch(/JCF 64|十二原型|12 archetypes/);
        expect(doc.querySelectorAll("#reading-fermat article")).toHaveLength(3);
        expect([...doc.querySelectorAll("#reading-fermat figure button b")].map(x=>x.textContent)).toEqual(["87.5","75","62.5","50","50","37.5","25","12.5"]);
        expect(doc.querySelector("#reading-choice")?.textContent).toContain("87.5");
      }
      const chapters = [...doc.querySelectorAll("[data-assessment-slot]")];
      expect(chapters).toHaveLength(chapterCount);
      if (locale === "zh") {
        const comparison = chapters[3];
        expect(comparison.id).toBe("apply");
        expect(comparison.querySelectorAll("article")).toHaveLength(4);
        expect(comparison.querySelectorAll("h3")).toHaveLength(6);
        expect(comparison.querySelector("a[href='#cognitive-entry']")).not.toBeNull();
        for (const section of chapters) {
          const lead = section.querySelector("h2 + p")?.textContent?.trim();
          if (lead) expect(section.textContent?.split(lead)).toHaveLength(2);
        }
        const nav = [...doc.querySelectorAll("[data-assessment-slot-nav] a")];
        expect(nav.map(a => a.getAttribute("href"))).toEqual(chapters.map(c => "#" + c.id));
        expect(nav.every(a => /^.{1,18}$/u.test(a.textContent ?? ""))).toBe(true);
        const definition = doc.querySelector("#compare")!;
        expect(definition.querySelectorAll("figure ol li")).toHaveLength(6);
        expect(definition.querySelectorAll("[data-flagship-chart=moduleBreakdown] a")).toHaveLength(8);
        const examples = [...definition.querySelectorAll("figure article")];
        expect(examples).toHaveLength(2);
        for (const example of examples) {
          expect(example.querySelectorAll("svg rect")).toHaveLength(8);
          expect(example.querySelector("footer")?.textContent).toMatch(/合计 24 分\s+换算后 50 分/);
        }
        expect(definition.querySelectorAll("svg")[0].getAttribute("aria-label")).not.toBe(definition.querySelectorAll("svg")[1].getAttribute("aria-label"));
        const first = doc.querySelector("#benefits")!;
        expect(first.querySelectorAll("figure")).toHaveLength(1);
        expect(first.querySelector("details, aside")).toBeNull();
        expect(first.querySelectorAll("a")).toHaveLength(4);
        expect(first.querySelector("li:last-child a")?.getAttribute("href")).toBe("/zh/reports/samples/cognitive");
        const rows = [...first.querySelectorAll("figure dl > div")];
        expect(rows).toHaveLength(8);
        expect(Object.fromEntries(rows.map(row => [
          row.querySelector("dt b")?.textContent,
          Number(row.querySelector("dd strong")?.textContent)
        ]))).toEqual(sample.profile.scores);
      }
      expect(doc.querySelectorAll("h1")).toHaveLength(1);
      expect(doc.querySelectorAll("h2")).toHaveLength(chapterCount);
      expect(doc.querySelectorAll("[data-frequency-view]")).toHaveLength(12);
      expect(
        doc.querySelectorAll("[data-flagship-portrait] a[href*='#e']"),
      ).toHaveLength(8);
      expect(
        doc.querySelectorAll("[data-flagship-chart=profile] button"),
      ).toHaveLength(8);
      expect(
        doc.querySelectorAll("[data-flagship-chart=stepRuler] button"),
      ).toHaveLength(3);
      expect(
        doc.querySelectorAll("#sample [data-flagship-chart=bars]"),
      ).toHaveLength(3);
      for (const [section, count] of [
        ["functions", 8],
        ["balance", 16],
      ] as const) {
        const links = Array.from(
          doc.querySelectorAll(
            `#${section} a[href^="/${locale}/tests/jung-cognitive-functions-test/results/"]`,
          ),
          (a) => a.getAttribute("href"),
        );
        expect(new Set(links).size).toBe(count);
      }
      for (const id of [
        "cognitive-entry",
        "ni",
        "ne",
        "ti",
        "te",
        "fi",
        "fe",
        "si",
        "se",
        "start",
      ])
        expect(doc.querySelectorAll("#" + id)).toHaveLength(1);
      const data = Array.from(
        doc.querySelectorAll('script[type="application/ld+json"]'),
        (el) => JSON.parse(el.textContent!),
      );
      const faq = data.find((item) => item["@type"] === "FAQPage").mainEntity;
      expect(faq).toHaveLength(8);
      for (const item of faq) {
        expect(doc.querySelector("#faq")?.textContent).toContain(item.name);
        expect(doc.querySelector("#faq")?.textContent).toContain(
          item.acceptedAnswer.text,
        );
      }
      expect(
        data.find((item) => item["@type"] === "SoftwareApplication").offers
          .price,
      ).toBe(0);
      expect(cognitiveMetadata(locale).alternates.canonical).toContain(
        "/" + locale + "/tests/jung-cognitive-functions-test",
      );
      expect(
        doc.querySelector('a[href="/' + locale + '/tests/jung-test"]'),
      ).not.toBeNull();
      const first = firstByLocale[locale];
      const questions = Array.from({ length: 64 }, () => ({
        id: first.question_id,
        title: first.text,
        options: first.options.map((o) => ({ id: o.code, text: o.text })),
      }));
      stageCognitiveAnswer("a", "4", locale);
      expect(consumeCognitiveAnswer("a", questions, false, locale)).toBe("4");
      expect(
        consumeCognitiveAnswer("a", questions, false, locale),
      ).toBeUndefined();
      stageCognitiveAnswer("a", "3", locale);
      expect(
        consumeCognitiveAnswer("a", questions, true, locale),
      ).toBeUndefined();
    },
  );
  it("keeps the paywall projection separate and fails closed", () => {
    expect(Object.keys(tw)).toHaveLength(64);
    expect(new Set(Object.values(tw)).size).toBe(64);
    const html = renderToStaticMarkup(
      <CognitiveProfile locale="en" value={sample.profile} />,
    );
    expect(html).toContain("87.5");
    expect(html).not.toContain("Under pressure");
    expect(
      renderToStaticMarkup(
        <CognitiveProfile locale="en" mode="full" value={paidExample} />,
      ),
    ).toContain("Under pressure");
    expect(
      renderToStaticMarkup(
        <CognitiveProfile locale="en" mode="full" value={sample.profile} />,
      ),
    ).not.toContain("87.5");
  });
  it("publishes three canonical URLs alongside the archetypes", () => {
    const items = ["zh", "en"].flatMap((l) =>
      [
        "jung-test",
        "jung-cognitive-functions-test",
        "jung-cognitive-functions",
        "jung-cognitive-functions-test/take",
      ].map((slug) => ({
        loc: "https://fermatmind.com/" + l + "/tests/" + slug,
      })),
    );
    const locs = appendTraditionalProductSitemapEntries(
      buildPublicSitemapEntries({ items }),
    ).map((e) => e.loc);
    expect(locs).toHaveLength(6);
    for (const l of ["zh", "en", "zh-TW"])
      for (const slug of ["jung-test", "jung-cognitive-functions-test"])
        expect(locs).toContain(
          "https://fermatmind.com/" + l + "/tests/" + slug,
        );
  });
});

describe("Cognitive report chapter parity", () => {
  it.each(["zh", "en", "zh-TW"] as const)(
    "retains the nine report destinations and the free boundary in %s",
    (locale) => {
      const ids = [
        "profile",
        "dimensions",
        "reading",
        "careers",
        "work",
        "relationships",
        "actions",
        "method",
        "ai",
      ];
      for (const mode of ["sample", "full", "free"] as const) {
        const doc = new DOMParser().parseFromString(
          renderToStaticMarkup(
            <CognitiveProfile
              mode={mode}
              locale={locale}
              value={
                mode === "free"
                  ? sample.profile
                  : mode === "full"
                    ? paidExample
                    : sample
              }
            />,
          ),
          "text/html",
        );
        const language = locale === "zh" ? "zh-CN" : locale;
        const copy = sample.document[language];
        expect(!!doc.querySelector('[data-workshop="free"]')).toBe(
          mode === "free",
        );
        for (const line of [
          copy.reading.cards.Ni.pressureCase,
          copy.reading.cards.Ni.environment,
          copy.reading.cards.Ni.repair,
          copy.reading.cards.Ni.experiment,
          ...copy.careers.flatMap((x) => [x.evidence, x.interview]),
        ]) {
          expect(doc.body.textContent?.includes(line)).toBe(mode !== "free");
        }
        const expected = mode === "free" ? ids.slice(0, 3) : ids;
        expect(
          [...doc.querySelectorAll("section[id]")].map((x) => x.id),
        ).toEqual(expected);
        expect(
          [...doc.querySelectorAll<HTMLAnchorElement>("aside nav a")].map(
            (x) => x.hash,
          ),
        ).toEqual(expected.map((x) => "#" + x));
        expect(doc.querySelectorAll("#dimensions button")).toHaveLength(8);
        expect(doc.querySelectorAll("#reading article")).toHaveLength(
          mode === "free" ? 2 : 3,
        );
        expect(doc.querySelectorAll("#actions input")).toHaveLength(
          mode === "free" ? 0 : 5,
        );
        expect(doc.querySelectorAll("#ai button")).toHaveLength(
          mode === "free" ? 0 : 1,
        );
        expect(
          doc.querySelectorAll('#dimensions a[href$="/results/intj"]'),
        ).toHaveLength(1);
      }
    },
  );
});

it("rejects missing or duplicated material before rendering the guide", () => {
  expect(() =>
    validateGuide({
      ...guide,
      examples: { ...guide.examples, Si: guide.examples.Se },
    }),
  ).toThrow(/Duplicate/);
  expect(() =>
    validateGuide({ ...guide, examples: { ...guide.examples, Ni: " " } }),
  ).toThrow(/Empty/);
  const broken = structuredClone(guide);
  Reflect.set(broken.chapters[4], "cards", []);
  expect(() => validateGuide(broken)).toThrow(/Incomplete/);
});
