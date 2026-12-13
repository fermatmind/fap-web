import { registeredReleasePath } from "@/lib/contentRelease/registeredReleasePaths";
import { it, expect } from "vitest";
import { fixtures, books } from "./fixtures/rounds";
import { story } from "@/components/rounds/story";
import { choices, reflex, tags, clicks } from "@/components/rounds/match";
import cards from "@/components/quickplay/cards.json";
import guides from "@/components/rounds/guides.json";
import { paths } from "@/lib/entertainment/roundGuides";
import { isMissingFunRoute } from "@/lib/entertainment/routing";
import {
  appendTraditionalEntertainmentSitemapEntries,
  appendFunSitemapEntries,
} from "@/lib/entertainment/sitemap";
it("reaches distinct portraits from playable inputs in every language", () => {
  const rows = fixtures();
  expect(rows).toEqual(fixtures());
  expect(new Set(rows.map((x) => x.m.id)).size).toBe(182);
  for (const l of ["en", "zh", "zh-TW"] as const) {
    const stories = rows.map(({ m }) => story(m, l, books));
    for (const key of ["name", "line", "body"] as const)
      expect(new Set(stories.map((s) => String(s[key]))).size).toBe(
        rows.length,
      );
    const paragraphs = stories.flatMap((s) => s.body);
    expect(new Set(paragraphs).size).toBe(paragraphs.length);
    expect(Object.keys(books).length).toBe(182);
    for (const s of stories) {
      expect(s.body.every(Boolean)).toBe(true);
      if (!s.basic && l === "zh") {
        expect(s.body.join("").length).toBeGreaterThanOrEqual(500);
        expect(s.body.join("").length).toBeLessThanOrEqual(800);
      }
    }
  }
});
it("keeps editorial boundaries and player order stable", () => {
  expect(tags.length).toEqual(cards.length);
  tags.forEach((t) => expect(t).toMatch(/^[abcpvi-]{2}$/));
  for (const gap of [20, 21, 50, 51])
    expect(reflex([200, 200, 200, 200, 200 + gap], 0).col).toBe(
      gap <= 20 ? 0 : gap <= 50 ? 1 : 2,
    );
  const a = Array<number>(20).fill(0);
  for (let n = 0; n <= 20; n++) {
    const b = a.map((_, i) => Number(i < n));
    expect(choices(cards, a, b).id).toBe(choices(cards, b, a).id);
  }
});
it("registers only reviewed guides with equivalent sitemap entries", () => {
  const entries = appendTraditionalEntertainmentSitemapEntries(
    appendFunSitemapEntries([]),
  );
  expect(guides.length).toBe(8);
  for (const g of guides)
    for (const l of ["en", "zh", "zh-TW"] as const) {
      const path = "/tests/explore/" + g.product + "/" + g.slug;
      expect(paths).toContain(path);
      const url = "/" + l + path;
      expect(registeredReleasePath(url)).toBe(
        url.replace("/explore/", "/play/"),
      );
      expect(registeredReleasePath(url + "/private")).toBeNull();
      expect(isMissingFunRoute(url)).toBe(false);
      expect(isMissingFunRoute(url + "/private")).toBe(true);
      expect(entries.some((x) => x.loc.endsWith(url))).toBe(true);
      expect(g[l].sections.length).toBeGreaterThan(3);
    }
});
it("never awards a preference for the deck itself", () => {
  const pool = [5, 17, 52, 56, 80, 94, 1, 2, 3, 4].map((n) => cards[n - 1]);
  for (let i = 0; i < 1024; i++) {
    const result = choices(
      pool,
      pool.map((_, j) => (i >> j) & 1),
      [],
    );
    expect(result.id).toBe("W6-0");
    expect(result.counts).toEqual([0, 0, 0, 0, 0, 0]);
  }
});
it("separates identical medians, ties, false starts and interrupted bursts", () => {
  expect(reflex([250, 250, 250, 250, 250], 0).id).toBe("R5-0");
  expect(reflex([250, 280, 280, 240, 250], 0).id).toBe("R5-1");
  expect(reflex([250, 500, 490, 200, 260], 0).id).toBe("R5-2");
  expect(reflex([250, 200, 240, 500, 250], 1).id).toBe("R4-5");
  const run = (cells: number[]) =>
    clicks(
      cells.flatMap((n, i) =>
        Array.from({ length: n }, (_, j) => i * 1000 + j * 50),
      ),
      cells.length,
    );
  expect(run([1]).id).toBe("C7-0");
  expect(run([5, 5, 0, 7, 8]).id).toBe("C1-0");
  expect(run([5, 5, 0, 7, 0]).id).toBe("C0-0");
  expect(run([5, 5, 5, 6, 6]).id).toBe("C2-0");
  expect(run([5, 5, 5, 4, 4]).id).toBe("C3-0");
  expect(run([5, 5, 5, 5, 6]).id).toBe("C5-0");
});
