import type { ReactNode } from "react";
import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestsHubExperience } from "@/components/marketing/tests/TestsHubExperience";
import { getTestsHubContent } from "@/lib/marketing/testsHubContent";

vi.mock("@/lib/cms/landing-surfaces", async () => {
  const fixture = await import("./fixtures/cmsLandingSurfaceMock");

  return {
    getCmsLandingSurface: vi.fn(fixture.getMockCmsLandingSurface),
    getCmsLandingSurfaceWithLastKnownGood: vi.fn(
      fixture.getMockCmsLandingSurfaceWithLastKnownGood,
    ),
  };
});

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    prefetch,
    ...props
  }: {
    href: string;
    children?: ReactNode;
    prefetch?: boolean;
  }) => (
    <a href={href} data-prefetch={prefetch ? "true" : undefined} {...props}>
      {children}
    </a>
  ),
}));

function read(relPath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relPath), "utf8");
}

describe("tests hub PR-UX-01 render contract", () => {
  it("keeps tests hub cards on the public CMS catalog and visible-entry filter", () => {
    const source = read("components/marketing/tests/TestsHubExperience.tsx");

    expect(source).toContain("content.families.items");
    expect(source).toContain("filterVisiblePublicTestEntries(ordered)");
    expect(source).toContain("listCoreTests");
    expect(source).not.toContain("depression-screening-test-standard-edition");
    expect(source).not.toContain(
      "clinical-depression-anxiety-assessment-professional-edition",
    );
  });

  it.each(["en", "zh", "zh-TW"] as const)("lists AI job risk once after Career94 and makes it searchable in %s", async locale => {
    const content = await getTestsHubContent(locale === "en" ? "en" : "zh");
    const { container } = render(<TestsHubExperience locale={locale} content={content} />);
    const grid = container.querySelector("#core-tests .catalog-core-grid")!;
    const selector = `a[href="/${locale}/tests/will-ai-replace-my-job"]`;
    expect(grid.querySelectorAll(selector)).toHaveLength(1);
    const card = grid.querySelector(".catalog-core-career + .catalog-core-ai-job")!;
    expect(card.querySelector(selector)).not.toBeNull();
    expect(card).toHaveTextContent("16");
    if (locale === "zh-TW") expect(card.querySelector(selector)).toHaveAttribute("hreflang", "zh-TW");
    const search = within(container.querySelector(".catalog-workspace") as HTMLElement).getByRole("searchbox");
    fireEvent.change(search, { target: { value: card.querySelector("h3")!.textContent } });
    expect(grid.querySelectorAll("article")).toHaveLength(1);
    expect(grid.querySelector(selector)).not.toBeNull();
  });

  it.each(["en", "zh", "zh-TW"] as const)("features four photo tools and twelve quizzes without changing the %s catalog", async locale => {
    const content = await getTestsHubContent(locale === "en" ? "en" : "zh");
    const { container } = render(<TestsHubExperience locale={locale} content={content} />);
    const prefix = `/${locale}/tests/explore/`;
    const expected = [
      "seven-sins-virtues-test", "tsundere-dere-type", "reaction-time-test", "cps-test",
      "would-you-rather", "friendship-quiz", "spirit-animal", "mental-age",
      "political-coordinates", "moral-alignment", "aura-color", "8-values-political",
    ];
    const photos = ["ai-attractiveness-test", "ai-face-shape-detector", "ai-color-analysis", "ai-age-guesser"];
    const section = container.querySelector("#core-tests + #popular-tests:has(+ #more-tests)");
    expect(container.querySelector('nav button:first-child + a[href="#popular-tests"] small')).toHaveTextContent("16");
    expect(Array.from(section!.querySelectorAll(".catalog-item-start"), link => link.getAttribute("href")))
      .toEqual([...photos, ...expected].map(slug => prefix + slug));
    expect(section!.querySelectorAll("[data-vision-cover]")).toHaveLength(4);
    expect(section!.querySelector('a[href*="will-ai-replace"]')).toBeNull();
    expect(container.querySelector(`a[href="${prefix}global-history-quiz"]`)).not.toBeNull();
    expect(container.querySelector(`#fun-fantasy a[href="${prefix}gta-6-character-quiz"]`)).not.toBeNull();
    for (const slug of ["chiikawa", "cyberpunk-edgerunners", ...expected.slice(0, 2), ...expected.slice(5)]) {
      expect(container.querySelectorAll(`#more-tests a.catalog-item-start[href="${prefix}${slug}"]`)).toHaveLength(1);
    }
    fireEvent.change(within(container.querySelector("[aria-labelledby=tests-hub-title]") as HTMLElement).getByRole("searchbox"), { target: { value: "tsundere-dere-type" } });
    expect(container.querySelector("#popular-tests")).toBeNull();
    expect(container.querySelectorAll("#more-tests .catalog-item")).toHaveLength(1);
  });

  it("presents the DISC work-style assessment in Traditional Chinese core tests", async () => {
    const content = await getTestsHubContent("zh");
    const { container } = render(<TestsHubExperience locale="zh-TW" content={content} />);
    const card = container.querySelector("#core-tests .catalog-core-disc") as HTMLElement;
    const link = within(card).getByRole("link", { name: "查看 DISC 測驗" });
    expect(card).toHaveTextContent("四類行為傾向");
    expect(link).toHaveAttribute("href", "/zh-TW/tests/disc-behavioral-style-test");
    expect(link).toHaveAttribute("hreflang", "zh-TW");
    expect(container.querySelector('#more-tests a[href="/zh-TW/tests/disc-behavioral-style-test"]')).toBeNull();
  });

  it.each([
    ["zh", "费马职业测试", "查看费马职业测试", "94 题"],
    ["zh-TW", "費馬職涯測驗", "查看費馬職涯測驗", "94 題"],
    ["en", "FermatMind Career Assessment", "View Career Assessment", "94 questions"],
  ] as const)("shows the distinct Career94 entry in the %s core grid", async (locale, title, label, questions) => {
    const content = await getTestsHubContent(locale === "en" ? "en" : "zh");
    const { container } = render(<TestsHubExperience locale={locale} content={content} />);
    const grid = container.querySelector("#core-tests .catalog-core-grid") as HTMLElement;
    const card = within(grid).getByRole("heading", { name: title }).closest("article")!;
    expect(card).toHaveTextContent(questions);
    const link = within(card).getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", `/${locale}/tests/career-planning-and-work-style-test`);
    if (locale === "zh-TW") expect(link).toHaveAttribute("hreflang", "zh-TW");
    expect(grid.querySelector('.catalog-core-riasec a[href*="/tests/career-riasec"]')).not.toBeNull();

    const directory = within(container.querySelector(".catalog-workspace") as HTMLElement);
    fireEvent.change(directory.getByRole("searchbox"), { target: { value: title } });
    expect(within(grid).getByRole("link", { name: label })).toBeInTheDocument();
    expect(grid.querySelector(".catalog-core-riasec")).toBeNull();
  });

  it.each([
    ["zh", "90 题", "约 11 分钟", "约 30 分钟"],
    ["en", "90 questions", "About 11 min", "About 30 minutes"],
  ] as const)("shows current Big Five and IQ card facts in %s", async (locale, questions, big5Time, iqTime) => {
    const content = await getTestsHubContent(locale);
    const { container } = render(<TestsHubExperience locale={locale} content={content} />);
    const big5 = container.querySelector("#core-tests .catalog-core-ocean");
    const iq = container.querySelector("#core-tests .catalog-core-iq");

    expect(big5).toHaveTextContent(questions);
    expect(big5).toHaveTextContent(big5Time);
    expect(big5).not.toHaveTextContent("120");
    const big5Slug = "big-five-personality-test-ocean-model";
    const big5Card = content.families.items.flatMap((group) => group.tests).find((card) => card.key === big5Slug);
    const takeHref = `/${locale}/tests/${big5Slug}/take?form=big5_90`;
    expect(big5Card?.href).toBe(takeHref);
    expect(big5Card?.primaryActions).toEqual([{ href: takeHref, label: big5Card?.primaryLabel }]);
    expect(big5?.querySelector("a")).toHaveAttribute("href", `/${locale}/tests/${big5Slug}`);
    expect(iq).toHaveTextContent(iqTime);
  });

  it("prioritizes MBTI, Big Five, and RIASEC while keeping clinical entries hidden", async () => {
    const content = await getTestsHubContent("zh");

    render(<TestsHubExperience locale="zh" content={content} />);

    const bodyText = document.querySelector("#core-tests")?.textContent ?? "";
    const bodyHtml = document.body.innerHTML;
    const mbtiIndex = bodyText.indexOf("MBTI 性格测试");
    const bigFiveIndex = bodyText.indexOf("大五人格测试");
    const riasecIndex = bodyText.indexOf("霍兰德职业兴趣测试");
    const iqIndex = bodyText.indexOf("智商测试");

    expect(mbtiIndex).toBeGreaterThanOrEqual(0);
    expect(bigFiveIndex).toBeGreaterThan(mbtiIndex);
    expect(riasecIndex).toBeGreaterThan(bigFiveIndex);
    expect(iqIndex).toBeGreaterThan(riasecIndex);

    expect(screen.getAllByText("MBTI 性格测试").length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getAllByText(/大五人格测试/).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(
      screen.getAllByText(/^霍兰德职业兴趣测试/).length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("heading", { level: 1, name: content.hero.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: content.hero.title }),
    ).not.toHaveClass("sr-only");
    expect(
      screen.queryByText(
        "选择合适的测试，了解你的性格特质、兴趣倾向与能力潜能。",
      ),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "为什么选择我们的测试" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("searchbox", { name: "搜索测试" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /^主要测评/ }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: "开始 MBTI 免费测试" }).length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByRole("link", { name: "开始大五人格免费测试" }).length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByRole("link", { name: "开始霍兰德职业兴趣免费测试" })
        .length,
    ).toBeGreaterThanOrEqual(1);

    expect(bodyText).not.toContain("情绪与状态");
    expect(bodyHtml).not.toContain(
      "depression-screening-test-standard-edition",
    );
    expect(bodyHtml).not.toContain(
      "clinical-depression-anxiety-assessment-professional-edition",
    );
  });
  it("searches core and exploration entries despite casing, spacing, punctuation and an existing category", async () => {
    const content = await getTestsHubContent("zh");
    const { container } = render(
      <TestsHubExperience locale="zh" content={content} />,
    );
    const initialCoreCount =
      container.querySelectorAll(".catalog-core-card").length;
    fireEvent.click(screen.getByRole("button", { name: /^主要测评/ }));
    expect(container.querySelectorAll(".catalog-core-card")).toHaveLength(
      initialCoreCount,
    );
    expect(container.querySelectorAll("#more-tests .catalog-item")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: /^主要测评/ }));
    fireEvent.change(screen.getByRole("searchbox", { name: "搜索测试" }), {
      target: { value: "打字速度" },
    });
    expect(container.querySelectorAll(".catalog-core-card")).toHaveLength(0);
    expect(container.querySelectorAll("#more-tests .catalog-item")).toHaveLength(1);
    const input = screen.getByRole("searchbox", { name: "搜索测试" });
    for (const keyword of [
      "mBtI",
      "ＭＢＴＩ",
      "MBTI性格",
      "big five",
      "RIASEC",
    ]) {
      fireEvent.change(input, { target: { value: keyword } });
      expect(
        container.querySelectorAll(".catalog-core-card").length,
      ).toBeGreaterThan(0);
    }
    fireEvent.click(within(container.querySelector(".catalog-category-bar") as HTMLElement).getByRole("button", { name: /^幻想与故事/ }));
    fireEvent.change(input, { target: { value: "打 字 速 度" } });
    expect(container.querySelectorAll("#more-tests .catalog-item")).toHaveLength(1);
    expect(
      screen.getByRole("heading", { name: "打字速度测试" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "5 分钟以内" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("浏览测试")).not.toBeInTheDocument();
    expect(screen.queryByText("做测试之前")).not.toBeInTheDocument();
    expect(container.querySelectorAll("#interactive-stories [data-story-slug]")).toHaveLength(101);
    expect(container.querySelector('#interactive-stories [data-story-slug="global-history-quiz"]')).not.toBeNull();
  });
});
