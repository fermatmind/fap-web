import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Atlas } from "@/components/entertainment/landing/Atlas";
import { pilots } from "@/components/entertainment/landing/registry";
import {
  consolidated,
  supportingPages,
  resolvedSupport,
  mentalGuide,
  inline,
  mainUrl,
  privateSeo,
  shareUrl,
  plan,
  itemList,
  eligible,
  type ResultSeo,
} from "@/components/entertainment/landing/product";

const locales = [
  "zh",
  "zh-TW",
  "en",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "nl",
  "ru",
  "ar",
  "th",
  "ja",
  "ko",
  "pl",
  "id",
  "tr",
];
function fixture(langs: string[]) {
  const tags = Object.fromEntries(langs.map((l) => [l, { tag: l }]));
  const urls = Object.fromEntries(langs.map((l) => [l, mainUrl(l, "fixture")]));
  const b = consolidated("fixture", langs);
  const states = Object.fromEntries(
    Object.values({ ...urls })
      .flatMap((x) => [x, x + "/atlas"])
      .map((x) => [x, { ready: true, indexable: true }]),
  );
  const blocked = new Set<string>();
  return {
    b,
    urls,
    states,
    blocked,
    run: (config: ResultSeo) =>
      plan(
        "fixture",
        { ...config, locales: langs },
        urls,
        tags,
        states,
        blocked,
      ),
  };
}
describe("two public result ownership modes", () => {
  it("uses inline for every pilot", () => {
    expect(Object.values(pilots)).toHaveLength(5);
    for (const pilot of Object.values(pilots)) {
      expect(pilot.resultSeoMode).toBe("inline_atlas");
      expect(pilot).not.toHaveProperty("atlasCanonicalUrls");
      expect(pilot.seoClusterPolicy.allResultsOwner).toBe("landing");
    }
    expect(privateSeo).toEqual({ robots: "noindex, nofollow", sitemap: false });
  });
  it("keeps existing guide and auxiliary destinations outside Plan A", () => {
    const { run, states, urls, blocked } = fixture(locales);
    const config = pilots["friendship-quiz"];
    const links = supportingPages("fixture", "en", config);
    for (const { href } of links)
      states[href] = { ready: true, indexable: true };
    expect(links.map((x) => x.href)).toEqual(
      ["questions", "how-to-play", "scores"].map((p) => urls.en + "/" + p),
    );
    expect(
      Object.keys(run({ ...inline, ...{ auxiliary: config.auxiliary } })),
    ).toHaveLength(17);
    states[links[0].href].ready = false;
    states[links[1].href].indexable = false;
    blocked.add(links[2].href);
    expect(resolvedSupport("fixture", "en", config, states, blocked)).toEqual(
      [],
    );
    expect(resolvedSupport("fixture", "de", config, states, blocked)).toEqual(
      [],
    );
    expect(supportingPages("mental-age", "en", {})).toEqual([]);
    const guide = mainUrl("en", "mental-age") + "/" + mentalGuide;
    states[guide] = { ready: true, indexable: true };
    expect(
      resolvedSupport(
        "mental-age",
        "en",
        pilots["mental-age"],
        states,
        blocked,
      ),
    ).toEqual([{ kind: "legacy", href: guide }]);
    blocked.add(guide);
    expect(
      resolvedSupport(
        "mental-age",
        "en",
        pilots["mental-age"],
        states,
        blocked,
      ),
    ).toEqual([]);
    expect(() =>
      supportingPages("fixture", "zh", { legacyGuide: mentalGuide }),
    ).toThrow();
    expect(() =>
      supportingPages("fixture", "zh", { auxiliary: ["results/one" as never] }),
    ).toThrow();
  });
  it("rejects unsupported modes, single-type URLs and blog ownership drift", () => {
    const { run, b, urls } = fixture(["en"]);
    // @ts-expect-error No single profile mode
    expect(() => run({ ...inline, resultSeoMode: "one_per_type" })).toThrow();
    expect(() =>
      // @ts-expect-error Atlas URLs cannot appear on Mode A
      run({ ...inline, atlasCanonicalUrls: { en: urls.en + "/results/rose" } }),
    ).toThrow();
    expect(() =>
      // @ts-expect-error Mode B requires a canonical map
      run({
        resultSeoMode: "consolidated_atlas",
        seoClusterPolicy: b.seoClusterPolicy,
      }),
    ).toThrow();
    expect(() =>
      run({
        ...b,
        atlasCanonicalUrls: { en: urls.en + "/results/rose" },
      } as ResultSeo),
    ).toThrow();
    expect(() => run({ ...b, atlasCanonicalUrls: {} } as ResultSeo)).toThrow();
    expect(() =>
      run({
        ...inline,
        seoClusterPolicy: {
          ...inline.seoClusterPolicy,
          blogTopics: ["all_results"],
        },
      } as unknown as ResultSeo),
    ).toThrow();
  });
  it("filters unavailable sisters, pruned pages, and noindex x-default", () => {
    const { run, b, urls, states, blocked } = fixture(locales);
    states[urls.en].indexable = false;
    states[urls.de].ready = false;
    blocked.add(urls.fr);
    blocked.add(urls.it + "/atlas");
    delete states[urls.es];
    const pages = run(b);
    for (const bad of [
      urls.en,
      urls.de,
      urls.fr,
      urls.it + "/atlas",
      urls.es,
    ]) {
      expect(eligible(bad, states, blocked)).toBe(false);
      expect(pages[bad]).toBeUndefined();
      for (const p of Object.values(pages)) {
        expect(p.alternates["x-default"]).toBeUndefined();
        expect(Object.values(p.alternates)).not.toContain(bad);
      }
    }
    expect(pages[urls.it]).toBeDefined();
    expect(pages[urls.en + "/atlas"]).toBeUndefined();
  });
  it.each(locales.slice(3).map((_, i) => 4 + i))(
    "builds A and B without a blog in %i languages",
    (count) => {
      const { run, b } = fixture(locales.slice(0, count));
      for (const mode of [inline, b]) {
        const pages = run(mode);
        expect(Object.keys(pages)).toHaveLength(
          count * (mode === inline ? 1 : 2),
        );
        for (const [url, p] of Object.entries(pages)) {
          expect(Object.keys(p.alternates)).toHaveLength(count + 1);
          expect(shareUrl(p.lang, "fixture")).toBe(mainUrl(p.lang, "fixture"));
          for (const target of Object.values(p.alternates)) {
            expect(pages[target].role).toBe(p.role);
            expect(pages[target].alternates[p.lang]).toBe(url);
          }
        }
      }
    },
  );
  it("never emits a legacy URL in a list", () => {
    const row = { id: "a", name: "A", detail: "a" };
    expect(() => itemList([row, row])).toThrow();
    expect(() => itemList([{ ...row, id: "../take" }])).toThrow();
    // @ts-expect-error Unchecked guide targets are forbidden
    expect(() => itemList([{ ...row, guide: "/results/a" }])).toThrow();
    const html = renderToStaticMarkup(
      <Atlas rows={[row]} title="Guide" columns={["A", "B"]} />,
    );
    expect(html).toContain('id="result-a"');
    expect(html).toContain('"url":"#result-a"');
  });
});
