import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import worksheet from "@/lib/marketing/riasecWorksheet.json";
import { buildCareerDisplayCtaHref } from "@/lib/career/displaySurface";
import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";
import { CareerRiasecExploreLink } from "@/components/career/CareerRiasecExploreLink";
import CareerTestsPage, { generateMetadata as hubMetadata } from "@/app/(localized)/[locale]/career/tests/page";
import HollandPdfPage, { generateMetadata as pdfMetadata } from "@/app/(localized)/[locale]/holland-test/pdf-download/page";
import { RIASEC_RESULT_EXAMPLES } from "@/components/tests/RiasecResultExamples";
import { RiasecResultShell } from "@/components/result/riasec/RiasecResultShell";
import { assembleRiasecResultViewModel } from "@/lib/riasec/resultAssembler";
import type { ReportResponse } from "@/lib/api/v0_3";
import { rankRiasecCareers } from "@/lib/career/riasecProfileMatch";
import backendSamples from "@/app/(localized)/[locale]/(app)/dev/riasec-reading/backend-samples.json";
import { metadata as resultMetadata } from "@/app/(localized)/[locale]/(app)/result/[id]/page";

vi.mock("next/link", () => ({ default: ({ href, children, prefetch: _prefetch, ...props }: { href: string; children: ReactNode; prefetch?: boolean }) => { void _prefetch; return <a href={href} {...props}>{children}</a>; } }));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn(), trackObservableFunnelEvent: vi.fn() }));
vi.mock("@/app/(localized)/[locale]/(app)/result/[id]/ResultClient", () => ({ default: () => null }));

beforeEach(() => { vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); });
afterEach(() => { vi.unstubAllEnvs(); });

function documentFrom(html: string): Document {
  return new DOMParser().parseFromString(html, "text/html");
}

describe.each(["zh", "en", "zh-TW"] as const)("Holland support pages: %s", locale => {
  it("renders six linked task cards, the local guide and the canonical assessment", () => {
    const hub = documentFrom(renderToStaticMarkup(<EncyclopediaPage locale={locale} suffix="/learn/riasec" />));
    const cards = [...hub.querySelectorAll("#evidence li > h3 > a")];
    expect(cards.map(card => card.getAttribute("href"))).toEqual(
      [..."riasec"].map(code => `/${locale}/career/interests/${code}`),
    );
    const guide = locale === "en" ? "what-is-riasec-holland-code-career-interest-test" : "riasec-holland-career-interest-test-explained";
    expect(hub.querySelector(`a[href="/${locale}/articles/${guide}"]`)).toBeTruthy();
    expect(hub.querySelector(`a[href="/${locale}/tests/holland-career-interest-test-riasec"]`)).toBeTruthy();
    expect(encyclopediaMetadata(locale, "/learn/riasec").alternates?.canonical)
      .toBe(`https://fermatmind.com/${locale}/learn/riasec`);
  });

  it("presents a printable worksheet and a separate online assessment link", async () => {
    const html = await HollandPdfPage({ params: Promise.resolve({ locale }) });
    const doc = documentFrom(renderToStaticMarkup(html));
    const hero = doc.querySelector("main header")!;
    expect(hero.querySelector("h1")?.textContent).toMatch(/PDF/);
    expect(hero.textContent).toMatch(locale === "en" ? /no test questions or scoring/ : locale === "zh-TW" ? /沒有測驗題，也不計分/ : /没有测试题，也不计分/);
    expect(hero.querySelector(`a[href="/${locale}/tests/holland-career-interest-test-riasec"]`)).toBeTruthy();
    expect(hero.querySelector("a[download]")?.getAttribute("href"))
      .toBe(`/resources/riasec/fermatmind-career-exploration-${locale}.pdf`);
  });
});

describe.each<Locale>(["zh", "en"])("RIASEC growth sprint: %s", locale => {
  const params = () => Promise.resolve({ locale });

  it("renders the selection choices, comparison table and resource link", async () => {
    const document = documentFrom(renderToStaticMarkup(await CareerTestsPage({ params: params() })));
    expect(document.querySelectorAll("h1")).toHaveLength(1);
    const selection = document.querySelector('[data-testid="career-tests-selection-map"]')!;
    expect(selection.querySelectorAll("h2")).toHaveLength(5);
    expect([...selection.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual([
      `/${locale}/tests/holland-career-interest-test-riasec`,
      `/${locale}/tests/career-planning-and-work-style-test`,
      `/${locale}/tests/will-ai-replace-my-job`,
      `/${locale}/tests/mbti-personality-test-16-personality-types`,
      `/${locale}/tests/big-five-personality-test-ocean-model`,
    ]);
    expect(document.querySelectorAll('[data-testid="career-tests-holland-mbti-comparison"] tbody tr')).toHaveLength(4);
    expect(document.querySelector(`a[href="/${locale}/career/interest-worksheet"]`)).not.toBeNull();
    const reading = document.querySelector('[data-testid="career-tests-comparison-reading"]')!;
    expect([...reading.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual([
      `/${locale}/articles/${locale === "zh" ? "mbti-vs-holland-career-choice" : "mbti-vs-holland-code-career-choice"}`,
      `/${locale}/articles/big-five-vs-riasec-personality-traits-and-career-interests`,
    ]);
    const comparison = document.querySelector('[data-testid="career-tests-holland-mbti-comparison"]')!;
    expect(comparison.querySelectorAll("thead th")).toHaveLength(6);
    expect(comparison.textContent).toContain(locale === "zh" ? "AI 职业替代" : "AI job impact");
    expect(document.querySelector(`a[href="/${locale}/learn/career-planning/work-style-conditions-field-guide"]`)).not.toBeNull();
    expect(comparison.textContent).toContain(locale === "zh" ? "不能换算成兴趣代码" : "do not convert to interest codes");
    expect(document.querySelector('[aria-labelledby="career-tests-comparison"]')!.textContent).toContain(locale === "zh" ? "按当前问题选一项即可" : "Choose one tool for your current question");
    const samples = document.querySelector('[data-testid="career-code-samples"]')!;
    expect([...samples.querySelectorAll("a")].map(a => a.getAttribute("href"))).toEqual([
      `/${locale}/articles/ric-holland-code-career-exploration`,
      `/${locale}/articles/iar-holland-code-career-exploration`,
      `/${locale}/articles/sae-holland-code-career-exploration`,
    ]);
    expect(samples.textContent).toContain(locale === "zh" ? "不是个人匹配排名" : "rather than treating these as a personal fit ranking");
    const meta = await hubMetadata({ params: params() });
    expect(meta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/career/tests`);
    expect(meta.description).toMatch(locale === "zh" ? /五种工具/ : /five tools/);
  });

  it("renders the entire worksheet as HTML and links to an actual static PDF", async () => {
    const document = documentFrom(renderToStaticMarkup(await HollandPdfPage({ params: params() })));
    const preview = document.querySelector('[data-testid="riasec-pdf-preview"]')!;
    for (const page of worksheet[locale].pages) for (const section of page.sections) {
      expect(preview.textContent).toContain(section.body);
      for (const prompt of section.prompts) expect(preview.textContent).toContain(prompt);
    }
    const download = document.querySelector('[data-testid="riasec-pdf-download"]')!;
    expect(download.hasAttribute("download")).toBe(true);
    const file = fs.readFileSync(path.join(process.cwd(), "public", download.getAttribute("href")!));
    expect(file.subarray(0, 5).toString()).toBe("%PDF-");
    const meta = await pdfMetadata({ params: params() });
    expect(meta.alternates?.canonical).toBe(`https://fermatmind.com/${locale}/career/interest-worksheet`);
    expect(meta.alternates?.languages).toMatchObject({
      en: "https://fermatmind.com/en/career/interest-worksheet",
      "zh-CN": "https://fermatmind.com/zh/career/interest-worksheet",
    });
    const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent!));
    expect(schemas.map(schema => schema["@type"])).toEqual(["WebPage", "BreadcrumbList"]);
  });

  it("renders an escaped career name and a clean test link", () => {
    const href = buildCareerDisplayCtaHref({ locale, subjectSlug: "materials-scientists", landingPath: localizedPath("/career/jobs/materials-scientists", locale) });
    const document = documentFrom(renderToStaticMarkup(<CareerRiasecExploreLink locale={locale} careerName={'Materials <script>alert(1)</script>'} href={href} subjectSlug="materials-scientists" />));
    expect(document.querySelector("script")).toBeNull();
    const link = document.querySelector('[data-test-slug="holland-career-interest-test-riasec"]')!;
    const url = new URL(link.getAttribute("href")!, "https://fermatmind.com");
    expect(url.pathname).toBe(`/${locale}/tests/holland-career-interest-test-riasec`);
    expect(url.search).toBe("");
    expect(link.textContent).toContain("Materials <script>alert(1)</script>");
  });

  it("labels all three synthetic examples and preserves six-dimension score and tie semantics", async () => {
    const document = documentFrom(renderToStaticMarkup(await HollandPdfPage({ params: params() })));
    const examples = document.querySelector('[data-testid="riasec-result-examples"]')!;
    expect(examples.textContent).toContain(locale === "zh" ? "不是真实用户报告" : "not real user reports");
    expect(examples.textContent).toContain(locale === "zh" ? "不是百分位、能力分或职业成功率" : "not percentiles, ability scores, or career success rates");
    expect(examples.textContent).toContain(locale === "zh" ? "60 题与 140 题不可直接比较分差" : "Do not compare numeric score differences across");
    expect(examples.textContent).toContain(locale === "zh" ? "判定阈值" : "not thresholds");
    for (const example of RIASEC_RESULT_EXAMPLES) {
      const card = examples.querySelector(`[data-example="${example.key}"]`)!;
      expect([...card.querySelectorAll("dt")].map(el => el.textContent?.charAt(0))).toEqual(["R", "I", "A", "S", "E", "C"]);
      expect([...card.querySelectorAll("dd")].map(el => Number(el.textContent))).toEqual([...example.scores]);
      expect(card.textContent).toContain(example.codes.join(" / "));
      expect(example.scores[1]).toBeGreaterThan(example.scores[2]);
      expect(example.scores[2]).toBeGreaterThanOrEqual(example.scores[3]);
      for (const code of example.codes) expect([...code].sort()).toEqual(["A", "I", "S"]);
    }
    expect(RIASEC_RESULT_EXAMPLES[1].scores[2] - RIASEC_RESULT_EXAMPLES[1].scores[3]).toBe(2);
    expect(RIASEC_RESULT_EXAMPLES[2].scores[2]).toBe(RIASEC_RESULT_EXAMPLES[2].scores[3]);
    expect(examples.querySelector('a[href*="/result/"]')).toBeNull();
  });

  it.each([60, 140] as const)("links a real %i-question report to local reading and career exploration without leaking result data", async (form) => {
    const key = `${locale === "zh" ? "zh-CN" : "en"}-${form}` as keyof typeof backendSamples;
    const vm = assembleRiasecResultViewModel({ scale_code: "RIASEC", type_code: "IAS", riasec_public_projection_v2: backendSamples[key] } as unknown as ReportResponse, locale);
    const before = structuredClone(vm);
    const document = documentFrom(renderToStaticMarkup(<RiasecResultShell locale={locale} viewModel={vm} attemptId="private-attempt" />));
    expect(vm).toEqual(before);
    expect(document.querySelector('[data-testid="riasec-result-summary"]')?.textContent).toContain(vm.resultSummary!.rankingDisplay);
    const steps = document.querySelector('[data-testid="riasec-career-next-steps"]')!;
    const suggestions = steps.querySelector('[data-testid="riasec-profile-careers"]')!;
    const suggestedHrefs = [...suggestions.querySelectorAll("a")].map(a => a.getAttribute("href"));
    expect(suggestedHrefs).toHaveLength(5);
    expect(new Set(suggestedHrefs).size).toBe(5);
    for (const href of suggestedHrefs) {
      expect(href).toMatch(new RegExp(`^/${locale}/career/jobs/[a-z0-9-]+$`));
    }
    if (locale === "zh") {
      expect(steps.getAttribute("data-curated-state")).toBe("ranked");
      expect(steps.querySelector('a[href="/zh/career"]')).not.toBeNull();
      const careers = [...suggestions.querySelectorAll("li[data-scene]")];
      expect(new Set(careers.map(career => career.getAttribute("data-scene"))).size).toBe(5);
      expect(careers.slice(0, 4).every(career => career.getAttribute("data-tier") === "broad_mainstream")).toBe(true);
    } else if (form === 140) {
      const hrefs = [...steps.querySelectorAll("a")].filter(a => !suggestions.contains(a)).map(a => a.getAttribute("href"));
      expect(hrefs).toEqual(["/en/career/interest-worksheet#interpret-results", "/en/career", "/en/career/guides", "/en/career/tests", "/en/career/jobs/industrial-designers", "/en/career/jobs/graphic-designers", "/en/career/jobs/architects-except-landscape-and-naval", "/en/career/compare", "/en/career/interest-worksheet"]);
    }
    if (locale === "zh") {
      const { container, unmount } = render(<RiasecResultShell locale={locale} displayLocale="zh-TW" viewModel={vm} attemptId="private-attempt" />);
      const steps = await screen.findByTestId("riasec-career-next-steps");
      const careers = steps.querySelector('[data-testid="riasec-profile-careers"]')!;
      const careerLinks = [...careers.querySelectorAll("a")].map(link => link.getAttribute("href"));
      const links = [...steps.querySelectorAll("a")].map(link => link.getAttribute("href")!);
      expect(steps.textContent).toContain(form === 60 ? "職業興趣相似度一覽" : "探索興趣輪廓相近的職業");
      expect(steps).not.toHaveAttribute("data-curated-state");
      expect(careerLinks).toEqual(rankRiasecCareers(vm.dimensions, "zh-TW").jobs.map(job => `/zh-TW/career/jobs/${job.slug}`));
      expect(links).toContain(form === 60 ? "/zh-TW/career" : "/zh-TW/career/tests");
      for (const href of links) {
        if (href.startsWith("#")) {
          expect(container.querySelector(href)).not.toBeNull();
        } else {
          expect(href).toMatch(/^\/zh-TW\//);
        }
        expect(href).not.toContain("private-attempt");
      }
      expect(vm).toEqual(before);
      unmount();
    }
    expect(document.querySelector('a[href="#riasec-career-next"]')).not.toBeNull();
    expect([...document.querySelectorAll("a")].every(link => !link.getAttribute("href")?.includes("private-attempt"))).toBe(true);
    const guide = documentFrom(renderToStaticMarkup(await HollandPdfPage({ params: params() })));
    const reading = guide.getElementById("interpret-results")!;
    expect(reading.querySelector(`a[href="/${locale}/career"]`)).not.toBeNull();
    expect(reading.querySelector(`a[href="/${locale}/career/guides"]`)).not.toBeNull();
    expect(reading.textContent).toContain(locale === "zh" ? "无搜索结果" : "empty search");
    expect(reading.textContent).toContain(locale === "zh" ? "不以示例补齐个人分数" : "do not fill missing scores");
    expect(resultMetadata.robots).toMatchObject({ index: false, follow: false });
  });
});
