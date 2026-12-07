import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MbtiComparisonFaq } from "@/components/personality/MbtiReaderLayout";
import { getPersonalityProjectionDetailBySlugOrType } from "@/lib/cms/personality";
import { renderProjectionSections, renderTraditionalPersonalityProjectionSections } from "@/lib/cms/personality-sections";

const faq = {
  question: "What does INTJ mean?",
  answer: "Four preferences.\n\nRead the [INTJ profile](/en/personality/intj).",
};

afterEach(() => vi.unstubAllGlobals());

function stubProfileFaq(payload: unknown, locale = "en", slug = "intj") {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({
    ok: true,
    profile: {
      slug,
      type_code: slug.toUpperCase(),
      title: "INTJ",
      locale,
      status: "published",
      is_public: true,
      is_indexable: true,
    },
    seo_meta: { canonical_url: `https://fermatmind.com/${locale}/personality/${slug}` },
    sections: [],
    mbti_public_projection_v1: {
      canonical_type_code: "INTJ",
      sections: [
        { key: "faq", title: "FAQ", render: "faq", payload },
        { key: "overview", title: "Overview", render: "rich_text", payload: [faq] },
      ],
    },
  })));
}

describe("public MBTI reader SSR", () => {
  it.each([{ payload: [faq] }, { payload: { items: [faq] } }])("accepts both Current FAQ shapes in the public reader", async ({ payload }) => {
    stubProfileFaq(payload);
    const detail = await getPersonalityProjectionDetailBySlugOrType("intj", "en");
    expect(detail?.projection.sections[0]?.payload).toEqual({ items: [faq] });

    const { container } = render(<>{renderProjectionSections(detail!.projection.sections, "en")}</>);
    expect(container.querySelectorAll("#faq")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: faq.question })).toBeVisible();
    expect(container.querySelectorAll("#faq article p")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "INTJ profile" })).toHaveAttribute("href", "/en/personality/intj");
  });

  it.each(["en", "zh", "zh-TW"])("preserves variant FAQ arrays only for FAQ sections in %s", async (locale) => {
    stubProfileFaq([faq], locale, "intj-a");
    const detail = await getPersonalityProjectionDetailBySlugOrType("intj-a", locale);
    expect(detail?.projection.sections[0]?.payload).toEqual({ items: [faq] });
    expect(detail?.projection.sections[1]?.payload).toBeNull();
  });

  it("ignores invalid FAQ entries with no visible body", async () => {
    stubProfileFaq([null, {}, { question: "Missing answer", answer: 14 }], "zh-TW");
    const detail = await getPersonalityProjectionDetailBySlugOrType("intj", "zh-TW");
    const { container } = render(<>{renderTraditionalPersonalityProjectionSections(detail!.projection.sections)}</>);
    expect(container.querySelector("#faq")).toBeNull();
  });

  it("preserves comparison answer paragraphs and renders the public link", () => {
    const { container } = render(<MbtiComparisonFaq id="comparison-faq" title="FAQ" items={[faq]} />);
    expect(container.querySelectorAll("#comparison-faq article p")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "INTJ profile" })).toHaveAttribute("href", "/en/personality/intj");
  });
});
