import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  reaction,
  summary,
  speed,
  compare,
  phase,
} from "@/components/quickplay/math";
import cards from "@/components/quickplay/cards.json";
import { ToolPage, toolMetadata } from "@/components/quickplay/ToolPage";
import { ToolLinks } from "@/components/quickplay/ToolLinks";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import { entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
import {
  appendFunSitemapEntries,
  appendTraditionalEntertainmentSitemapEntries,
} from "@/lib/entertainment/sitemap";
import { registeredReleasePath } from "@/lib/contentRelease/registeredReleasePaths";
import tools from "@/lib/entertainment/quickTools.json";
describe("quick games", () => {
  it("checks timing limits and metrics", () => {
    expect([99, 100, 2999, 3000].map(reaction)).toEqual([
      "early",
      "valid",
      "valid",
      "late",
    ]);
    expect(summary([230, 210, 370, 250, 240])).toEqual({
      median: 240,
      mean: 260,
      best: 210,
      spread: 160,
    });
    expect([4999, 5000, 6499, 6500].map((x) => phase(x, 5))).toEqual([
      "run",
      "lock",
      "lock",
      "done",
    ]);
    const buckets = [10, 9, 8, 7, 6];
    const taps = buckets.flatMap((n, i) =>
      Array.from({ length: n }, (_, j) => 1000 * i + 100 * j),
    );
    expect(speed([...taps, 5000], 5)).toEqual({
      buckets,
      peak: 10,
      change: (-6 / 19) * 100,
      rate: 8,
      cpm: 480,
    });
    for (const duration of [1, 5, 10, 15, 30, 60]) {
      const burst = speed(
        Array.from({ length: 25 * duration }, (_, i) => 40 * i),
        duration,
      );
      expect(burst.peak).toBe(25);
      expect(burst.buckets).toEqual(Array(duration).fill(25));
    }
  });
  it("compares only personal picks", () => {
    for (const n of [0, 7, 9, 10]) {
      const a = Array(10).fill(0);
      const result = compare(
        a,
        a.map((_, i) => Number(i >= n)),
      );
      expect(result.percent).toBe(n * 10);
      expect(result.diff).toHaveLength(10 - n);
    }
  });
  const map = appendTraditionalEntertainmentSitemapEntries(
    appendFunSitemapEntries([]),
  );
  for (const l of ["en", "zh", "zh-TW"] as const) {
    it(l + " has six complete groups with unique cards", () => {
      expect(new Set(cards.map((x) => x.id)).size).toBe(120);
      expect(
        new Set(cards.map((x) => x[l].slice(0, 2).sort().join("|"))).size,
      ).toBe(120);
      for (let i = 0; i < 6; i++)
        expect(cards.filter((x) => x.group === i)).toHaveLength(20);
      for (const x of cards) {
        expect(x[l]).toHaveLength(3);
        expect(x[l][0]).not.toBe(x[l][1]);
        expect(x[l].every((s) => s.trim())).toBe(true);
      }
    });
    for (const i of [0, 1, 2] as const)
      it(l + tools[i] + " has one public guide placement and no private or take placement", () => {
        const path = "/" + l + "/tests/explore/" + tools[i];
        expect(registeredReleasePath(path)).toBe(
          path.replace("/explore/", "/play/"),
        );
        expect(isMissingFunRoute(path)).toBe(false);
        expect(isMissingFunRoute(path + "/take")).toBe(true);
        for (const q of ["", "utm_source=demo", "fc=alwaysshow&fctype=gdpr"])
          expect(
            entertainmentAdPlacement(path, new URLSearchParams(q)),
          ).toEqual({ take: false, consentPreview: q.includes("fctype") });
        for (const suffix of ["/take", "/results/test", "?session=private", "?start=1"])
          expect(entertainmentAdPlacement(path + suffix.split("?")[0], new URLSearchParams(suffix.split("?")[1]))).toBeNull();
        expect(
          map.filter((x) => x.loc === "https://fermatmind.com" + path),
        ).toHaveLength(1);
        expect(renderToStaticMarkup(<ToolLinks locale={l} />)).toContain(path);
        const meta = toolMetadata(l, i);
        expect(meta.alternates?.canonical).toBe(
          "https://fermatmind.com" + path,
        );
        expect(Object.keys(meta.alternates?.languages || {})).toHaveLength(4);
        const page = renderToStaticMarkup(<ToolPage locale={l} tool={i} />);
        expect(page.match(/<h1/g)).toHaveLength(1);
        const doc = new DOMParser().parseFromString(page, "text/html");
        const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
        expect(scripts).toHaveLength(1);
        const graph = JSON.parse(scripts[0].textContent!)["@graph"];
        expect(graph.map((node: Record<string, string>) => node["@type"])).toEqual(["BreadcrumbList", "WebApplication", "FAQPage"]);
        expect(graph[0].itemListElement[2].item).toBe(meta.alternates?.canonical);
        expect(graph[1].url).toBe(meta.alternates?.canonical);
        const released = l === "zh";
        expect(!!doc.querySelector("[data-ent-foundation]")).toBe(released);
        const questions = Array.from(doc.querySelectorAll(released ? "[data-ent-faq]" : "main > section > article")).map(article => ({
          "@type": "Question", name: article.querySelector(released ? "summary" : "h3")?.textContent,
          acceptedAnswer: { "@type": "Answer", text: article.querySelector("p")?.textContent },
        })).filter(q => q.acceptedAnswer.text);
        if (released) expect(questions.length).toBeGreaterThanOrEqual(5);
        else expect(questions).toHaveLength(2);
        expect(graph[2].mainEntity).toEqual(questions);
        if (i === 2) expect(doc.querySelectorAll("#questions ol > li")).toHaveLength(120);
      });
  }
});
