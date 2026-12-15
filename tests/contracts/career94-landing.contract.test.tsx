import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FreeAssessmentLanding, freeAssessmentMetadata } from "@/components/tests/FreeAssessmentLanding";
import { trackEvent } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("Career94 landing page", () => {
  it("carries a Taiwan first answer across the document boundary without creating a draft", async () => {
    sessionStorage.clear();
    const before = await import("@/lib/career/career94Draft");
    before.handoffCareer94FirstAnswer("career_v1_001", 4, true);
    expect(before.hasCareer94Draft()).toBe(false);
    vi.resetModules();
    const after = await import("@/lib/career/career94Draft");
    expect(after.consumeCareer94FirstAnswer()).toEqual({ id: "career_v1_001", answer: 4 });
    expect(after.consumeCareer94FirstAnswer()).toBeUndefined();
    expect(after.hasCareer94Draft()).toBe(false);
  });

  it("keeps the mainland CTA, chapter order, clean links, first item and FAQ in the public HTML", () => {
    const { container } = render(<FreeAssessmentLanding assessment="career" locale="zh" />);
    const main = container.querySelector("main")!;
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("免费职业测试：测职业兴趣、工作方式和现实条件");
    const start = screen.getByTestId("free-assessment-start");
    for (const cta of [start, screen.getByTestId("free-assessment-start-mid"), screen.getByTestId("free-assessment-start-closing")]) {
      expect(cta).toHaveAttribute("href", "/zh/career/assessment/take");
      cta.addEventListener("click", event => event.preventDefault());
      fireEvent.click(cta);
      expect(trackEvent).toHaveBeenLastCalledWith("start_click", {});
    }
    const hero = main.querySelector<HTMLElement>("[data-career-hero]")!;
    const first = main.querySelector<HTMLElement>("[data-career-first]")!;
    const directory = main.querySelector<HTMLElement>("[data-assessment-slot-nav]")!;
    const report = within(hero).getByRole("region", { name: "结果样例" });
    const tabs = within(report).getAllByRole("tab");
    expect(tabs.map(tab => tab.textContent)).toEqual(["研创分析向", "组织协作向", "设计造物向"]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(within(report).getByRole("tabpanel")).toHaveTextContent("工业工程师");
    fireEvent.click(tabs[2]);
    expect(within(report).getByRole("tabpanel")).toHaveTextContent("平面设计师");
    expect(report).toHaveTextContent("免费基础可见");
    expect(report).toHaveTextContent("深度报告展开（可选）");
    expect(hero.querySelector("h1")?.previousElementSibling).toBeNull();
    const trust = within(hero).getByText("约 12–15 分钟").parentElement!;
    expect(Array.from(trust.children, item => item.textContent)).toEqual(["约 12–15 分钟", "无需注册", "完整兴趣报告免费"]);
    expect(hero.querySelector("svg[data-holland-radar]")).not.toBeInTheDocument();
    expect(hero).not.toContainElement(first);
    expect(hero.nextElementSibling).toBe(first);
    expect(first.compareDocumentPosition(directory) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(first).getByText("用手动工具修好一扇关不严的门")).toBeVisible();
    expect(within(first).getAllByRole("radio")).toHaveLength(5);
    expect(first.querySelector("[data-holland-inline-instruction]")?.nextElementSibling).toBeNull();
    expect(first).not.toHaveTextContent("不确定或跳过");

    const headings = Array.from(main.querySelectorAll("[data-assessment-slot] h2"));
    expect(headings).toHaveLength(13);
    const toc = within(screen.getByRole("navigation", { name: "本页导览" })).getAllByRole("link");
    expect(toc.map(link => link.getAttribute("href"))).toEqual(headings.map(heading => `#${heading.closest("section")?.id}`));
    expect(main.querySelectorAll("[data-career-scroll]")).toHaveLength(1);
    expect(main.querySelectorAll("table")).toHaveLength(1);
    expect(main.querySelectorAll("[data-career-spectra] ul > li")).toHaveLength(5);
    expect(main.querySelectorAll("[data-career-modules] ul > li")).toHaveLength(4);
    expect(main.querySelectorAll("[data-career-funnel] ol > li")).toHaveLength(3);
    expect(main.querySelector("[data-career-formula]")).toHaveTextContent("6 − 1 = 5");
    expect(main.querySelector("[data-career-formula]")).toHaveTextContent("有效均值 4.0轴分 75");
    expect(main.querySelectorAll('[data-variant="steps"] > li')).toHaveLength(4);
    expect(main.querySelectorAll('#career-jobs [data-flagship-portrait]')).toHaveLength(8);
    expect(main.querySelectorAll('#sample-comparison [data-variant="jobs"] > li')).toHaveLength(8);
    expect(main.querySelectorAll('[data-career-condition-grid] li')).toHaveLength(6);
    expect(main.querySelectorAll('#career-tradeoffs [data-flagship-chart]')).toHaveLength(3);
    expect(main.querySelector('#career-scenario-title [data-flagship-chart="trend"]')).toBeInTheDocument();
    expect(main.querySelector('#career-evidence [data-flagship-chart="score-bands"]')).toBeInTheDocument();
    expect(main.querySelectorAll('#career-seven-days [data-flagship-chart="bars"]')).toHaveLength(2);
    const internal = Array.from(main.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'), a => a.getAttribute("href")!);
    expect(internal.every(href => href === "/" || href.startsWith("/zh/") && !href.includes("?"))).toBe(true);
    expect(new Set(internal).size).toBeLessThanOrEqual(30);
    const scores = Array.from(main.querySelectorAll("[data-career-result-overview] li[data-letter]"), li => li.querySelector("b")?.textContent);
    expect(scores).toEqual(["75", "100", "50", "25", "25", "50"]);
    const deep = main.querySelector("[data-career-deep-preview]");
    expect(deep?.querySelectorAll("ul:first-of-type li")).toHaveLength(12);
    expect(main.querySelector("[data-career-trials]")).toHaveTextContent("运筹分析师");
    expect(main.querySelector("[data-career-trials]")).toHaveTextContent("工业工程师");
    for (const text of ["方法自主75", "任务切换25", "工时可预期 100", "收入稳定 100", "避开固定夜班", "行动计划预览"]) {
      expect(deep).toHaveTextContent(text);
    }
    expect(Array.from(main.querySelectorAll("[data-career-interest-code]"), badge => badge.textContent)).toEqual(
      ["C·I·R", "I·C", "C·E·I", "I·C", "C·A·I", "E·C·S", "S·I", "S·I·R"],
    );
    const stages = main.querySelector('#career-scenario-title [data-variant="darkAccent"]');
    expect(stages).toHaveTextContent("校招 / 初入职场");
    expect(stages).toHaveTextContent("工作 3–5 年转行");
    expect(main.querySelector("#career-start a[href='#career-faq-8']")).not.toBeInTheDocument();

    const closing = screen.getByTestId("free-assessment-start-closing").parentElement!;
    expect(Array.from(closing.children, element => element.tagName)).toEqual(["H3", "P", "A", "UL"]);
    expect(closing.querySelector("p")).toHaveTextContent("94 道题，约 12–15 分钟");

    const structuredFaq = JSON.parse(container.querySelector("#free-assessment-faq")!.textContent!);
    const visibleFaq = Array.from(container.querySelectorAll("details"));
    expect(visibleFaq).toHaveLength(8);
    expect(visibleFaq.map(detail => detail.open)).toEqual([true, true, true, false, false, false, false, false]);
    expect(structuredFaq.mainEntity).toEqual(visibleFaq.map(detail => ({
      "@type": "Question",
      name: detail.querySelector("summary")?.textContent,
      acceptedAnswer: { "@type": "Answer", text: detail.querySelector("p")?.textContent },
    })));
  });

  it.each([
    {
      domain: "CI localhost fallback",
      siteUrl: undefined,
      homepage: "http://localhost:3000/",
      publisherId: "http://localhost:3000/#organization",
    },
    {
      domain: "production domain",
      siteUrl: "https://fermatmind.com",
      homepage: "https://fermatmind.com/",
      publisherId: "https://fermatmind.com/#organization",
    },
  ])("publishes the Career94 publisher schema for the $domain", async ({ siteUrl, homepage, publisherId }) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", siteUrl);
    vi.resetModules();
    try {
      const { FreeAssessmentLanding: Landing } = await import("@/components/tests/FreeAssessmentLanding");
      const { container } = render(<Landing assessment="career" locale="zh" />);
      const readSchema = (id: string) => JSON.parse(container.querySelector<HTMLScriptElement>(`#${id}`)!.textContent!);
      expect(readSchema("career94-organization")).toMatchObject({
        url: homepage,
        "@id": publisherId,
      });
      expect(readSchema("free-assessment-page").publisher).toEqual({ "@id": publisherId });
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });

  it("preserves the Career94 publisher profile without a separate editorial block", () => {
    const { container } = render(<FreeAssessmentLanding assessment="career" locale="zh" />);
    const readSchema = (id: string) => JSON.parse(container.querySelector<HTMLScriptElement>(`#${id}`)!.textContent!);
    const organization = readSchema("career94-organization");
    expect(organization).toMatchObject({
      "@type": "Organization",
      name: "FermatMind / 费马测试",
      sameAs: ["https://x.com/fermatmind", "https://youtube.com/@fermatmind", "https://www.instagram.com/fermatmind"],
    });
    expect(readSchema("free-assessment-breadcrumb")["@type"]).toBe("BreadcrumbList");

    expect(container.querySelector("[data-career94-editorial]")).not.toBeInTheDocument();
    expect(screen.queryByText(/编制与审校/)).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "职业探索指南" })[0]).toHaveAttribute("href", "/zh/articles/career-confusion-test-map");
  });

  it("preserves canonical and cross-language metadata", () => {
    expect(freeAssessmentMetadata("career", "zh").title).toEqual({ absolute: "免费职业测试 94 题｜职业规划与工作方式｜费马测试" });
    for (const locale of ["zh", "en", "zh-TW"] as const) {
      const metadata = freeAssessmentMetadata("career", locale);
      expect(metadata.alternates?.canonical).toContain(`/${locale}/tests/career-planning-and-work-style-test`);
      expect(metadata.alternates?.languages).toMatchObject({
        en: expect.stringContaining("/en/tests/career-planning-and-work-style-test"),
        "zh-CN": expect.stringContaining("/zh/tests/career-planning-and-work-style-test"),
        "zh-TW": expect.stringContaining("/zh-TW/tests/career-planning-and-work-style-test"),
      });
    }
  });

  it.each(["en", "zh-TW"] as const)("keeps the correct Career94 and sole Jung form in %s", locale => {
    const takeLocale = locale;
    const career = render(<FreeAssessmentLanding assessment="career" locale={locale} />);
    expect(career.getByTestId("free-assessment-start")).toHaveAttribute("href", `/${takeLocale}/career/assessment/take`);
    expect(career.container.querySelector('[data-career-hero] a[href$="/reports/samples/career94"]'))
      .toHaveAttribute("href", `/${locale}/reports/samples/career94`);
    if (locale === "zh-TW") {
      expect(traditionalPath("/zh-TW/career/assessment/take")).toBe("/zh-TW/career/assessment/take");
      expect(career.getByTestId("free-assessment-start")).toHaveTextContent("免費開始職涯測驗");
      expect(career.container).toHaveTextContent("用手動工具修好一扇關不嚴的門");
      expect(career.container).not.toHaveTextContent(/簡中|簡體中文/);
    }
    career.unmount();

    const jung = render(<FreeAssessmentLanding assessment="jung" locale={locale} />);
    const targets = [...jung.container.querySelectorAll('main a[href*="/take"]')].map(a => a.getAttribute("href"));
    expect(targets.length).toBeGreaterThanOrEqual(3);
    expect([...new Set(targets)]).toEqual([`/${locale}/tests/jung-archetypes/take`]);
    expect(jung.container.querySelector("#jung-first")).toHaveTextContent(locale === "en" ? "the challenge itself" : "有挑戰的任務");
    jung.unmount();
  });
});
