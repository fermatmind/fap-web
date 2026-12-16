import { describe, expect, it } from "vitest";
import { careerSectionHref } from "@/components/career/display/careerSectionHref";

const subject = { canonicalSlug: "chemical-engineers", name: "Chemical Engineers", summary: null };
const tw = { subject, locale: "zh", displayLocale: "zh-TW" } as const;
const path = "/career/jobs/chemical-engineers";
const origin = "https://fermatmind.com";

describe("career dossier self-citations", () => {
  it.each(["content-path", "content-sources", "content-ai-impact", "visual-group-risk", "visual-group-path"])("keeps the %s anchor in the displayed language", section => {
    const target = path + "#career-" + section;
    expect(careerSectionHref("/zh" + target, tw)).toBe("/zh-TW" + target);
    expect(careerSectionHref(origin + "/zh" + target, { subject, locale: "en" })).toBe("/en" + target);
  });

  it.each([
    "https://other.test/zh" + path + "#career-content-path",
    "/zh/career/jobs/other#career-content-path",
    "/zh" + path + "?form=93#career-content-path",
    "/zh" + path + "#unknown",
    "/zh" + path,
    "/en" + path + "#career-content-path",
    "#career-content-path",
  ])("preserves %s", href => {
    expect(careerSectionHref(href, tw)).toBe(href);
  });
});
