import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MbtiComparisonFaq } from "@/components/personality/MbtiReaderLayout";
import { getPersonalityProjectionDetailBySlugOrType } from "@/lib/cms/personality";
import { renderProjectionSections, renderTraditionalPersonalityProjectionSections } from "@/lib/cms/personality-sections";
import { usesMbtiRichReader } from "@/lib/personality/mbtiReaderRelease";

const faq = {
  question: "What does INTJ mean?",
  answer: "Four preferences.\n\nRead the [INTJ profile](/en/personality/intj).",
};

afterEach(() => vi.unstubAllGlobals());

function stubProfileFaq(payload: unknown, locale = "en") {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({
    ok: true,
    profile: {
      slug: "intj",
      type_code: "INTJ",
      title: "INTJ",
      locale,
      status: "published",
      is_public: true,
      is_indexable: true,
    },
    seo_meta: { canonical_url: `https://fermatmind.com/${locale}/personality/intj` },
    sections: [],
    mbti_public_projection_v1: {
      canonical_type_code: "INTJ",
      sections: [{ key: "faq", title: "FAQ", render: "faq", payload }],
    },
  })));
}

describe("six-route MBTI reader release", () => {
  it.each(["zh", "zh-TW", "en"])("uses the exact route and page type in %s", (locale) => {
    const profile = `/${locale}/personality/intj`;
    const comparison = `/${locale}/personality/intp-a-vs-intp-t`;
    expect(usesMbtiRichReader(profile, "profile")).toBe(true);
    expect(usesMbtiRichReader(comparison, "comparison")).toBe(true);
    expect(usesMbtiRichReader(profile, "comparison")).toBe(false);
    expect(usesMbtiRichReader(comparison, "profile")).toBe(false);

    for (const path of [
      `/${locale}/personality/infj`,
      `/${locale}/personality/INTJ`,
      `/${locale}/personality/intj-a-vs-intj-t`,
      `/${locale}/personality/infp-a-vs-infp-t`,
      `/${locale}/personality/enfj-vs-enfp`,
      `${comparison}/other`,
      `${profile}/`,
      "/fr/personality/intj",
    ]) {
      expect(usesMbtiRichReader(path, "profile")).toBe(false);
      expect(usesMbtiRichReader(path, "comparison")).toBe(false);
    }
  });

  it.each([{ payload: [faq] }, { payload: { items: [faq] } }])("accepts both Current FAQ shapes in the opted-in reader", async ({ payload }) => {
    stubProfileFaq(payload);
    const detail = await getPersonalityProjectionDetailBySlugOrType("intj", "en", "/en/personality/intj");
    expect(detail?.projection.sections[0]?.payload).toEqual({ items: [faq] });

    const { container } = render(<>{renderProjectionSections(detail!.projection.sections, "en", undefined, true)}</>);
    expect(container.querySelectorAll("#faq")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: faq.question })).toBeVisible();
    expect(container.querySelectorAll("#faq article p")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "INTJ profile" })).toHaveAttribute("href", "/en/personality/intj");
  });

  it("keeps the default and a mismatched route on the legacy normalizer", async () => {
    stubProfileFaq([faq]);
    for (const path of [undefined, "/zh/personality/intj", "/en/personality/infj"]) {
      const detail = await getPersonalityProjectionDetailBySlugOrType("intj", "en", path);
      expect(detail?.projection.sections[0]?.payload).toBeNull();
    }
  });

  it("ignores invalid FAQ entries with no visible body", async () => {
    stubProfileFaq([null, {}, { question: "Missing answer", answer: 14 }], "zh-TW");
    const detail = await getPersonalityProjectionDetailBySlugOrType("intj", "zh-TW", "/zh-TW/personality/intj");
    const { container } = render(<>{renderTraditionalPersonalityProjectionSections(detail!.projection.sections, true)}</>);
    expect(container.querySelector("#faq")).toBeNull();
  });

  it("preserves comparison paragraph and link markup only with reader opt-in", () => {
    const { container } = render(<>
      <MbtiComparisonFaq id="updated" title="Updated FAQ" items={[faq]} richAnswers />
      <MbtiComparisonFaq id="legacy" title="Legacy FAQ" items={[faq]} />
    </>);
    const updated = container.querySelector<HTMLElement>("#updated")!;
    const legacy = container.querySelector<HTMLElement>("#legacy")!;
    expect(updated.querySelectorAll("article p")).toHaveLength(2);
    expect(within(updated).getByRole("link", { name: "INTJ profile" })).toHaveAttribute("href", "/en/personality/intj");
    expect(legacy.querySelectorAll("article p")).toHaveLength(1);
    expect(within(legacy).queryByRole("link")).not.toBeInTheDocument();
  });
});
