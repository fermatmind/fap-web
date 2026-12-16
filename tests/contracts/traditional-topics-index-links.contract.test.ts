import { describe, expect, it, vi } from "vitest";
import { traditionalTopicLinks } from "@/components/topics/traditionalTopicLinks";

const iq = "iq-test-score-and-limits-explained";
const path = "/articles/" + iq + "#article-body-markdown-block-35";
const make = (currentPage: number, slugs: string[], total = 201) => ({
  items: slugs.map((slug) => ({ slug, locale: "zh-TW" })),
  pagination: { currentPage, total, lastPage: Math.ceil(total / 100), perPage: 100 },
});

describe("traditional topics index reading links", () => {
  it("keeps curation on page one and resolves repeated targets on later pages in one batch", async () => {
    const first = make(1, ["mbti-growth-guide"]);
    const load = vi.fn(async (p: number) => make(p, [p === 2 ? iq : "eq60-score-and-results-guide"]));
    const links = await traditionalTopicLinks(first, load);
    expect(first.items).toHaveLength(1);
    expect(links.href("/articles/mbti-growth-guide")).toBe("/zh-TW/articles/mbti-growth-guide");
    expect(links.href("/articles/eq60-score-and-results-guide#kept")).toBe("/zh-TW/articles/eq60-score-and-results-guide#kept");
    expect(links.href(path)).toBe("/zh-TW/articles/" + iq + "#article-body-markdown-block-24");
    expect(links.unresolved(path)).toBe(false);
    expect(links.href("/personality/enfp#relationships")).toBe("/zh-TW/personality/enfp#relationships");
    expect(load.mock.calls).toEqual([[2], [3]]);
  });
  it("distinguishes an absent translation from failed or mismatched pages", async () => {
    const absent = await traditionalTopicLinks(make(1, ["other"], 1), vi.fn());
    expect(absent.unresolved(path)).toBe(false);
    expect(absent.href(path)).toBe("/zh" + path);
    const incomplete = await traditionalTopicLinks(make(1, ["other"]), async (p) => {
      if (p === 2) throw new Error("timeout");
      return make(1, [iq]);
    });
    expect(incomplete.unresolved(path)).toBe(true);
    expect(incomplete.unresolved("/articles/other")).toBe(false);
    expect((await traditionalTopicLinks(undefined, vi.fn())).unresolved(path)).toBe(true);
  });
  it("bounds growth and does not accept wrong-language records", async () => {
    const load = vi.fn(async (p: number) => ({ ...make(p, [], 5000), items: [{ slug: iq, locale: "zh-CN" }] }));
    const links = await traditionalTopicLinks(make(1, [], 5000), load);
    expect(load).toHaveBeenCalledTimes(9);
    expect(links.unresolved(path)).toBe(true);
  });
});
