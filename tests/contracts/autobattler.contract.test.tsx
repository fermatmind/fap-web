import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  compare,
  score,
  signature,
  picks,
  slug,
} from "@/components/autobattler/logic";
import model from "@/components/autobattler/model.json";
import en from "@/components/autobattler/en.json";
import zh from "@/components/autobattler/zh.json";
import tw from "@/components/autobattler/zh-TW.json";
import { ToolPage, toolMetadata } from "@/components/autobattler/Page";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
import {
  appendFunSitemapEntries,
  appendTraditionalEntertainmentSitemapEntries,
} from "@/lib/entertainment/sitemap";
const matrix = [
  "1/1 1/4 3/2 3/3 3/2 3/5 3/2 3/3 2/3 5/1",
  "1/4 1/1 3/3 5/2 3/3 3/2 3/5 3/2 2/1 2/3",
  "3/2 3/3 1/1 1/5 3/2 3/3 5/3 3/2 4/2 4/2",
  "3/3 5/2 1/5 1/1 3/3 3/2 3/2 3/3 4/2 4/2",
  "3/2 3/3 3/2 3/3 1/1 5/4 3/3 3/2 4/5 4/2",
  "3/5 3/2 3/3 3/2 5/4 1/1 3/2 3/3 4/2 4/2",
  "3/2 3/5 5/3 3/2 3/3 3/2 1/1 1/4 4/2 4/2",
  "3/3 3/2 3/2 3/3 3/2 3/3 1/4 1/1 5/2 4/5",
  "2/3 2/1 4/2 4/2 4/5 4/2 4/2 5/2 1/1 1/4",
  "5/1 2/3 4/2 4/2 4/2 4/2 4/2 4/5 1/4 1/1",
];
describe("autobattler", () => {
  it("rejects partial or invalid rounds and handles ties", () => {
    expect(() => score([])).toThrow();
    expect(() => score(Array(18).fill(-1))).toThrow();
    expect(score(model.points.map((p) => p.indexOf("1")))).toMatchObject({
      main: -1,
      ties: 10,
      examples: [],
    });
    const example = score(
      [..."ACBACCBCCCBBBACBAA"].map((s) => "ABC".indexOf(s)),
    );
    expect(example).toMatchObject({
      main: 0,
      values: [6, 0, 0, 6, 0, 6],
      examples: [0, 1],
    });
    for (let i = 0; i < 10; i++) {
      const a = model.points.map((p, j) =>
        p.indexOf(signature(i)[j % 6] > 0 ? "2" : "0"),
      );
      expect(score(a)).toMatchObject({ main: i, ties: 1 });
    }
  });
  const map = appendTraditionalEntertainmentSitemapEntries(
    appendFunSitemapEntries([]),
  );
  for (const [l, c] of Object.entries({ en, zh, "zh-TW": tw })) {
    it(
      l + " has 18 complete questions and matches the frozen 100 pairs",
      () => {
        expect(c.questions).toHaveLength(18);
        for (const q of c.questions) expect(new Set(q).size).toBe(4);
        for (let i = 0; i < 10; i++) {
          const [best, worst] = picks(c, i);
          expect(compare(c, i, best).duo).toBe(5);
          expect(compare(c, i, worst).rival).toBe(5);
          for (let j = 0; j < 10; j++) {
            const pair = compare(c, i, j);
            expect(pair).toEqual(compare(c, j, i));
            expect(pair.duo + "/" + pair.rival).toBe(matrix[i].split(" ")[j]);
            expect(pair.lines.join(" ")).not.toMatch(/undefined|\b[XY]\b/);
          }
        }
      },
    );
    it(l + " exposes one ad-eligible SSR entry and no result routes", () => {
      const path = "/" + l + "/tests/explore/" + slug;
      expect(
        map.filter((x) => x.loc === "https://fermatmind.com" + path),
      ).toHaveLength(1);
      expect(isMissingFunRoute(path)).toBe(false);
      expect(isMissingFunRoute(path + "/results/A")).toBe(true);
      expect(entertainmentAdPlacement(path, new URLSearchParams())).toEqual({ take: false, consentPreview: false });
      expect(entertainmentAdPlacement(path + "/take", new URLSearchParams())).toBeNull();
      expect(entertainmentAdPlacement(path + "/results/a", new URLSearchParams())).toBeNull();
      expect(entertainmentAdPlacement(path, new URLSearchParams("duo=private"))).toBeNull();
      expect(toolMetadata(l).alternates?.canonical).toBe(
        "https://fermatmind.com" + path,
      );
      const html = renderToStaticMarkup(<ToolPage locale={l} />);
      expect(html.match(/<h1/g)).toHaveLength(1);
      if (l === "zh") {
        const doc = new DOMParser().parseFromString(html, "text/html");
        expect(doc.querySelector("[data-ent-foundation] [data-board]")).toBeTruthy();
        const faq = Array.from(doc.querySelectorAll("[data-ent-faq]"));
        expect(faq).toHaveLength(6);
        const graph = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!)["@graph"];
        expect(graph[1].mainEntity).toEqual(faq.map(item => ({
          "@type": "Question", name: item.querySelector("summary")?.textContent,
          acceptedAnswer: { "@type": "Answer", text: item.querySelector("p")?.textContent },
        })));
      } else expect(html.match(/<details/g)).toHaveLength(6);
      expect(html).toContain(c.profiles[9].name);
    });
  }
});
