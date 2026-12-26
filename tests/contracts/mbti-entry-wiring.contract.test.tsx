import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CTASticky } from "@/components/business/CTASticky";
import { TestCard } from "@/components/business/TestCard";
import { HighlightedTestsSection } from "@/components/marketing/HighlightedTestsSection";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children?: ReactNode;
  }) => <a href={href} {...props}>{children}</a>,
}));

vi.mock("@/components/assessment-cards/DataGlyph", () => ({
  DataGlyph: () => <div data-testid="mock-data-glyph" />,
}));

function expectHref(name: string, href: string) {
  expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
}

function read(relPath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relPath), "utf8");
}

describe("mbti entry wiring contract", () => {
  it.each(["zh", "zh-TW", "en"])("uses seven J/P items in the %s quick-form example", (locale) => {
    const copy = JSON.parse(fs.readFileSync(path.join(process.cwd(), "components/tests/mbti/copy", locale + ".json"), "utf8"));
    const example = copy.notes?.score?.text ?? copy.body.formula;
    const j = Math.round(50 + 25 * 3 / 7);
    expect(example).toContain("50 + 25 × 3 ÷ 7");
    expect(example).toContain(j + "%");
    expect(example).toContain(100 - j + "%");
    expect(example).toContain(String(2 * j - 100));
  });

  it("renders dual mbti CTAs in the tests grid card", () => {
    render(
      <TestCard
        slug="mbti-personality-test-16-personality-types"
        title="MBTI 性格测试"
        description="desc"
        coverImage=""
        questions={144}
        timeMinutes={15}
        scaleCode="MBTI"
        locale="zh"
      />
    );

    expectHref(
      "开始深度版",
      "/zh/tests/mbti-personality-test-16-personality-types/take?form=mbti_144"
    );
    expectHref(
      "开始快速版",
      "/zh/tests/mbti-personality-test-16-personality-types/take?form=mbti_36"
    );
  });

  it("keeps the outlined quick action on the current flagship form only", () => {
    const style = document.createElement("style");
    // jsdom cannot parse the full page's modern CSS. Exercise the version rules in isolation.
    const css = fs.readFileSync("public/mbti/flagship.css", "utf8");
    style.textContent = (css.match(/[^{}]*\[data-versions\][^{}]*\{[^{}]*\}/g) ?? []).join("\n");
    document.head.append(style);
    try {
      const { container } = render(
        <div className="fm-mbti-main-page">
          <div data-iq-master="mbti">
            <div data-versions="">
              {["mbti_36", "mbti_144", "mbti_93"].map((form) => (
                <a key={form} href={"/zh/tests/mbti-personality-test-16-personality-types/take?form=" + form}>{form}</a>
              ))}
            </div>
          </div>
        </div>
      );
      const [quick, deep, legacy] = Array.from(container.querySelectorAll("a"));
      expect(getComputedStyle(quick).boxShadow).toContain("inset 0 0 0 1px");
      expect(getComputedStyle(deep).backgroundColor).toBe("rgb(36, 90, 255)");
      expect(getComputedStyle(legacy).boxShadow).not.toContain("inset 0 0 0 1px");
    } finally {
      style.remove();
    }
  });

  it("renders dual mbti CTAs in the home highlighted card", () => {
    render(
      <HighlightedTestsSection
        locale="zh"
        cards={[
          {
            kind: "live",
            slug: "mbti-personality-test-16-personality-types",
            title: "MBTI 性格测试",
            description: "desc",
            category: "人格与领导决策",
            tags: ["主导风格", "沟通模式", "协作角色"],
            questionsCount: 144,
            timeMinutes: 15,
            footnote: "144 items / 15 min / role-fit",
          },
        ]}
      />
    );

    expectHref(
      "开始深度版",
      "/zh/tests/mbti-personality-test-16-personality-types/take?form=mbti_144"
    );
    expectHref(
      "开始快速版",
      "/zh/tests/mbti-personality-test-16-personality-types/take?form=mbti_36"
    );
  });

  it("uses the 93-question denominator when resuming a cached mbti_93 draft on the home card", () => {
    window.localStorage.setItem(
      "fm_quiz_v4_mbti-personality-test-16-personality-types_anon-home_mbti_93",
      JSON.stringify({
        version: 4,
        state: {
          version: 4,
          state: {
            slug: "mbti-personality-test-16-personality-types",
            anonId: "anon-home",
            formCode: "mbti_93",
            currentIndex: 9,
            answers: {
              q1: "A",
              q2: "A",
              q3: "A",
              q4: "A",
              q5: "A",
              q6: "A",
              q7: "A",
              q8: "A",
              q9: "A",
            },
          },
        },
      })
    );

    render(
      <HighlightedTestsSection
        locale="zh"
        cards={[
          {
            kind: "live",
            slug: "mbti-personality-test-16-personality-types",
            title: "MBTI 性格测试",
            description: "desc",
            category: "人格与领导决策",
            tags: ["主导风格", "沟通模式", "协作角色"],
            questionsCount: 144,
            timeMinutes: 15,
            footnote: "144 items / 15 min / role-fit",
          },
        ]}
      />
    );

    expect(screen.getByText("继续上次 10%")).toBeInTheDocument();
  });

  it("renders dual mbti CTAs in the landing sticky CTA surface", () => {
    render(
      <CTASticky
        slug="mbti-personality-test-16-personality-types"
        title="MBTI 性格测试"
        questions={144}
        minutes={15}
        scaleCode="MBTI"
        locale="zh"
      />
    );

    const mbtiFreeTestLinks = screen.getAllByRole("link", { name: /开始 MBTI 免费测试/ });

    expect(
      mbtiFreeTestLinks.some((link) => {
        const href = link.getAttribute("href") ?? "";
        return href.startsWith("/zh/tests/mbti-personality-test-16-personality-types/take?")
          && href.includes("form=mbti_144")
          && href.includes("entry_surface=mbti_test_landing");
      })
    ).toBe(true);
    expect(
      mbtiFreeTestLinks.some((link) => {
        const href = link.getAttribute("href") ?? "";
        return href.startsWith("/zh/tests/mbti-personality-test-16-personality-types/take?")
          && href.includes("form=mbti_36")
          && href.includes("entry_surface=mbti_test_landing");
      })
    ).toBe(true);
  });

  it("preserves paid attribution in sticky MBTI CTA landing_path and click IDs", () => {
    render(
      <CTASticky
        slug="mbti-personality-test-16-personality-types"
        title="MBTI Personality Test"
        questions={144}
        minutes={15}
        scaleCode="MBTI"
        locale="en"
        attributionParams={{
          utm_source: "zhihu",
          utm_medium: "community",
          utm_campaign: "launch_0506",
          gclid: "test-gclid",
        }}
        attributionPayload={{
          utm_source: "zhihu",
          utm_medium: "community",
          utm_campaign: "launch_0506",
          gclid: "test-gclid",
          landing_path:
            "/en/tests/mbti-personality-test-16-personality-types?utm_source=zhihu&utm_medium=community&utm_campaign=launch_0506&gclid=test-gclid",
        }}
      />
    );

    const hrefs = screen
      .getAllByRole("link", { name: /Start Deep Profile/ })
      .map((link) => link.getAttribute("href") ?? "");

    expect(
      hrefs.some((href) =>
        href.includes("utm_source=zhihu")
        && href.includes("utm_medium=community")
        && href.includes("utm_campaign=launch_0506")
        && href.includes("gclid=test-gclid")
        && href.includes(
          "landing_path=%2Fen%2Ftests%2Fmbti-personality-test-16-personality-types%3Futm_source%3Dzhihu%26utm_medium%3Dcommunity%26utm_campaign%3Dlaunch_0506%26gclid%3Dtest-gclid"
        )
      )
    ).toBe(true);
  });

  it("wires the highlighted home section directly to MBTI form-aware take routes", () => {
    const source = read("components/marketing/HighlightedTestsSection.tsx");

    expect(source).toContain('buildMbtiTakeHref(card.slug, locale, form.formCode)');
    expect(source).toContain('getMbtiStartLabel(form.formCode, locale)');
  });

  it("keeps the Big Five sticky CTA on the active 90-question form", () => {
    render(
      <CTASticky
        slug="big-five-personality-test-ocean-model"
        title="大五人格测试"
        questions={90}
        minutes={11}
        forms={[{ form_code: "big5_120" }, { form_code: "big5_90" }]}
        scaleCode="BIG5_OCEAN"
        locale="zh"
      />
    );

    const big5FreeTestLinks = screen.getAllByRole("link", { name: /开始大五人格免费测试/ });

    expect(big5FreeTestLinks.some((link) => link.getAttribute("href") === "/zh/tests/big-five-personality-test-ocean-model/take?form=big5_120")).toBe(false);
    expect(big5FreeTestLinks.some((link) => link.getAttribute("href") === "/zh/tests/big-five-personality-test-ocean-model/take?form=big5_90")).toBe(true);
  });

  it("exposes only the public 60-question form in the Holland sticky CTA", () => {
    render(
      <CTASticky
        slug="holland-career-interest-test-riasec"
        title="霍兰德职业兴趣测试"
        questions={60}
        minutes={8}
        scaleCode="RIASEC"
        locale="zh"
      />
    );

    const riasecFreeTestLinks = screen.getAllByRole("link", { name: /开始霍兰德职业兴趣免费测试/ });

    expect(riasecFreeTestLinks.some((link) => link.getAttribute("href") === "/zh/tests/holland-career-interest-test-riasec/take?form=riasec_60")).toBe(true);
    expect(screen.queryAllByRole("link").some((link) => link.getAttribute("href")?.includes("riasec_140"))).toBe(false);
  });

  it("keeps homepage free of direct big5 version-entry wiring", () => {
    const source = read("components/marketing/HomePageExperience.tsx");

    expect(source).not.toContain("buildBig5TakeHref");
    expect(source).not.toContain("getBig5VariantLabel");
    expect(source).not.toContain("listBig5FormMetas");
  });
});
