import { expect, it } from "vitest";
import copy from "@/lib/entertainment/flagship/political-coordinates.json";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import { entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
import { shouldSuppressAnalyticsForUrl } from "@/lib/tracking/privacy";
for (const l of ["en", "zh", "zh-TW"] as const)
  it("publishes nine chapters, five FAQs and all four guides, without sensitive ad slots " + l, () => {
    const page = copy[l].before + copy[l].after,
      path = "/" + l + "/tests/explore/political-coordinates";
    expect(page.match(/<section class="chapter/g)).toHaveLength(9);
    expect(page).not.toMatch(/#\/take|\.html#|onclick=|oninput=|file:\/\//);
    expect(bank.faq).toHaveLength(5);
    for (const faq of bank.faq) expect(page).toContain(faq.question[l]);
    for (const suffix of ["", "/take", ...bank.profiles.map((p) => "/results/" + p.id)]) {
      expect(entertainmentAdPlacement(path + suffix, new URLSearchParams())).toBeNull();
      expect(shouldSuppressAnalyticsForUrl(path + suffix)).toBe(true);
      expect(page).toContain(path + suffix);
    }
  });
