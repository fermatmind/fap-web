import path from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

type RedirectRule = {
  source: string;
  destination: string;
  permanent?: boolean;
  statusCode?: number;
};

async function loadRedirects(): Promise<RedirectRule[]> {
  const configUrl = pathToFileURL(path.join(ROOT, "next.config.mjs")).href;
  const { default: nextConfig } = (await import(`${configUrl}?redirects=${Date.now()}`)) as {
    default: { redirects: () => Promise<RedirectRule[]> };
  };

  return nextConfig.redirects();
}

describe("legacy redirect hygiene contract", () => {
  it("keeps the reviewed legacy job paths exact, local and single-hop", async () => {
    const redirects = await loadRedirects();
    const jobRules = redirects.filter(rule => rule.source.includes("/career/jobs/"));
    const aliases = [
      ["/zh/career/jobs/operations-manager", "general-and-operations-managers", true],
      ["/en/career/jobs/ui-ux-designer", "web-and-digital-interface-designers", true],
      ["/en/career/jobs/operations-manager", "general-and-operations-managers", true],
      ["/en/career/jobs/audiovisual-equipment-technicians", "audio-and-video-technicians", true],
      ["/zh/career/jobs/grinding-lapping-polishing-and-buffing-machine-tool-operators", "grinding-lapping-polishing-and-buffing-machine-tool-setters-operators-and-tenders-metal-and-plastic", true],
      ["/zh/career/jobs/financial-planner", "personal-financial-advisors", true],
      ["/zh/career/jobs/claims-adjusters-examiners-and-investigators", "claims-adjusters-appraisers-examiners-and-investigators", true],
      ["/zh/career/jobs/bindery-workers", "print-binding-and-finishing-workers", true],
      ["/zh/career/jobs/backend-engineer", "web-developers", false],
      ["/zh/career/jobs/audiovisual-equipment-technicians", "audio-and-video-technicians", true],
      ["/en/career/jobs/investment-analyst", "financial-and-investment-analysts", true],
      ["/en/career/jobs/frontend-engineer", "web-developers", false],
      ["/en/career/jobs/electro-mechanical-and-mechatronics-technologists-and-technicians", "electro-mechanical-technicians", true],
    ] as const;
    for (const [source, slug, permanent] of aliases) {
      const destination = source.slice(0, source.lastIndexOf("/") + 1) + slug;
      expect(jobRules.filter(rule => rule.source === source)).toEqual([{ source, destination, permanent }]);
      expect(jobRules.some(rule => rule.source === destination)).toBe(false);
    }
    for (const path of [
      "/zh/career/jobs/surgeons",
      "/zh/career/jobs/healthcare-support-workers-all-other",
      "/zh/career/jobs/community-and-social-service-specialists-all-other",
      "/en/career/jobs/content-strategist",
      "/zh/career/jobs/welding-soldering-and-brazing-workers",
      "/zh/career/jobs/teacher",
      "/zh/career/jobs/surgeons-all-other",
      "/zh/career/jobs/psychologists-all-other",
      "/zh/career/jobs/production-workers-all-other",
      "/zh/career/jobs/medical-secretaries-and-administrative-assistants",
      "/zh/career/jobs/machine-tool-cutting-setters-operators-and-tenders-metal-and-plastic",
      "/zh/career/jobs/contact-lens-technicians",
      "/en/career/jobs/teacher",
      "/en/career/jobs/special-education-teachers-all-other",
      "/en/career/jobs/software-engineer",
      "/en/career/jobs/data-analyst",
      "/en/career/jobs/business-analyst",
    ]) {
      expect(jobRules.some(rule => rule.source === path)).toBe(false);
    }
  });

  it("maps only equivalent job aliases and routes old dataset links straight to available sections", async () => {
    const redirects = await loadRedirects();
    const rule = (source: string) => redirects.find(entry => entry.source === source);
    for (const locale of ["zh", "zh-TW", "en"]) {
      const jobs = `/${locale}/career/jobs/`;
      for (const alias of ["lawyer", "industrial-designer", "data-scientist", "sales-manager"]) {
        expect(rule(jobs + alias)).toMatchObject({ destination: jobs + alias + "s", permanent: true });
      }
      for (const slug of ["software-developers", "teacher", "surgeons", "adjacent-career-1"]) {
        expect(rule(jobs + slug)).toBeUndefined();
      }
    }
    for (const prefix of ["", "/en", "/zh", "/zh-TW"]) {
      const source = prefix + "/datasets/occupations";
      const hub = (prefix.startsWith("/zh") ? "/zh" : "/en") + "/datasets/occupations";
      expect(rule(source + "/download")).toMatchObject({ destination: hub + "#download", permanent: false });
      expect(rule(source + "/license")?.destination).toBe(hub + "#license");
      expect(rule(source + "/method")?.destination).toBe(source === hub ? undefined : hub + "/method");
      expect(rule(hub)).toBeUndefined();
    }
    expect(rule("/zh-TW/tests/iq-test-intelligence-quotient-test")?.destination)
      .toBe("/zh-TW/tests/iq-test-intelligence-quotient-assessment");
  });

  it("redirects only the two verified INTJ career readers to the localized work section", async () => {
    const redirects = await loadRedirects();
    expect(redirects.filter(rule => rule.source.includes("/career/recommendations/mbti/"))).toEqual([
      {
        source: "/zh/career/recommendations/mbti/intj",
        destination: "/zh/personality/intj#intj-career-exploration",
        statusCode: 301,
      },
      {
        source: "/en/career/recommendations/mbti/intj",
        destination: "/en/personality/intj#intj-career-exploration",
        statusCode: 301,
      },
    ]);
  });

  it("routes industry compatibility aliases directly to the same-locale canonical directory", async () => {
    const redirects = await loadRedirects();
    for (const [alias, canonical] of [
      ["design", "arts-and-design"],
      ["technology", "computer-and-information-technology"],
    ]) {
      const rules = redirects.filter((rule) => rule.source === `/:locale(en|zh)/career/industries/${alias}`);
      expect(rules).toEqual([{
        source: `/:locale(en|zh)/career/industries/${alias}`,
        destination: `/:locale/career/industries/${canonical}`,
        permanent: true,
      }]);
    }
  });

  it("routes refund aliases directly to the refund policy and other help aliases to support", async () => {
    const redirects = await loadRedirects();

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/support", destination: "/zh/support", permanent: true }),
        expect.objectContaining({ source: "/refund", destination: "/en/support/payment-refund", permanent: true }),
        expect.objectContaining({ source: "/en/refund", destination: "/en/support/payment-refund", permanent: true }),
        expect.objectContaining({ source: "/zh/refund", destination: "/zh/support/payment-refund", permanent: true }),
        expect.objectContaining({ source: "/help/about", destination: "/en/support", permanent: true }),
        expect.objectContaining({ source: "/help/team", destination: "/en/support", permanent: true }),
        expect.objectContaining({ source: "/help/used-and-mentioned", destination: "/en/support", permanent: true }),
      ])
    );

    const localizedHelp = redirects.find((rule) => rule.destination === "/:locale/support/:slug");
    expect(localizedHelp?.permanent).toBe(true);
    expect(localizedHelp?.source).toMatch(/^\/:locale\(en\|zh\|zh-TW\)\/help\/:slug\(/);
    for (const slug of ["about", "team", "used-and-mentioned"]) {
      expect(localizedHelp?.source.split(":slug(")[1]?.slice(0, -1).split("|")).toContain(slug);
    }
  });

  it("redirects public 30- and 40-question IQ examples to the 52-question sample", async () => {
    const redirects = await loadRedirects();
    expect(redirects.filter(rule => rule.destination === "/:locale/reports/samples/iq52"))
      .toEqual(["iq30", "iq40"].flatMap(sample => ["", "/report.pdf"].map(suffix => ({
        source: `/:locale(en|zh|zh-TW)/reports/samples/${sample}${suffix}`,
        destination: "/:locale/reports/samples/iq52",
        permanent: true,
      }))));
  });

  it("redirects only the legacy Career94 sample path to the same-language canonical sample", async () => {
    const redirects = await loadRedirects();
    expect(redirects.filter(rule => rule.destination.endsWith("/reports/samples/career94"))).toEqual([{
      source: "/:locale(en|zh|zh-TW)/career/assessment/sample",
      destination: "/:locale/reports/samples/career94",
      permanent: true,
    }]);
    expect(redirects.filter(rule => rule.source.endsWith("/reports/samples/career94"))).toEqual([]);
  });

  it("keeps GSC legacy redirects exact without cross-locale editorial substitution", async () => {
    const redirects = await loadRedirects();

    const retiredCrossLocaleEditorialSources = [
      "/en/articles/big-five-growth-guide",
      "/en/articles/mbti-basics",
      "/en/articles/iq-test-growth-guide",
      "/en/career/guides/from-mbti-to-job-fit",
      "/en/career/guides/cross-industry-move-strategy",
      "/en/career/guides/networking-that-actually-works",
    ];
    expect(
      redirects.filter((redirect) => retiredCrossLocaleEditorialSources.includes(redirect.source))
    ).toEqual([]);

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/en/career/tests/riasec",
          destination: "/en/tests/holland-career-interest-test-riasec",
          permanent: true,
        }),
        expect.objectContaining({
          source: "/zh/career/tests/riasec",
          destination: "/zh/tests/holland-career-interest-test-riasec",
          permanent: true,
        }),
        expect.objectContaining({
          source: "/zh/career/jobs/lawyer",
          destination: "/zh/career/jobs/lawyers",
          permanent: true,
        }),
      ])
    );
  });

  it("migrates only the seven verified historical test URLs directly with 301 before the root locale redirect", async () => {
    const redirects = await loadRedirects();
    const rootFallbackIndex = redirects.findIndex((rule) => rule.source === "/tests/:path*");
    for (const [source, slug] of [
      ["/en/tests/mbti-personality-test-16-personality-types-MBTI", "mbti-personality-test-16-personality-types"],
      ["/tests/mbti-personality-test-16-personality-types-MBTI", "mbti-personality-test-16-personality-types"],
      ["/tests/big-five-personality-test-ocean-model-大五人格", "big-five-personality-test-ocean-model"],
      ["/tests/enneagram-personality-test-nine-types-九型人格", "enneagram-personality-test-nine-types"],
      ["/tests/eq-test-emotional-intelligence-assessment-情商测试", "eq-test-emotional-intelligence-assessment"],
      ["/tests/holland-career-interest-test-riasec-霍兰德职业兴趣测试", "holland-career-interest-test-riasec"],
      ["/tests/iq-test-intelligence-quotient-assessment-智商测试", "iq-test-intelligence-quotient-assessment"],
    ]) {
      const encodedSource = encodeURI(source);
      expect(redirects.filter((rule) => rule.source === encodedSource)).toEqual([{
        source: encodedSource,
        destination: `/en/tests/${slug}`,
        statusCode: 301,
      }]);
      expect(redirects.findIndex((rule) => rule.source === encodedSource)).toBeLessThan(rootFallbackIndex);
    }
    expect(redirects.some((rule) => rule.source.includes("tests/") && rule.source.includes("大五人格"))).toBe(false);
    expect(redirects.some((rule) => rule.source === "/tests/:slug-:suffix")).toBe(false);
  });

  it("keeps the five historical RIASEC articles absent without an evidenced equivalent publication", async () => {
    const redirects = await loadRedirects();
    for (const slug of [
      "what-is-holland-code-career-interest-test",
      "what-is-riasec-holland-card-career-interest-test",
      "what-is-riasec-holland-code-career-interest-filter",
      "what-is-riasec-holland-code-career-interest-target",
      "what-riasec-holland-code-career-interest-test",
    ]) {
      expect(redirects.some((rule) => rule.source === `/en/articles/${slug}`)).toBe(false);
    }
  });

  it("does not redirect bot probe paths from GSC 404 samples", async () => {
    const redirects = await loadRedirects();

    expect(redirects).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/index.php" }),
        expect.objectContaining({ source: "/auth.php" }),
        expect.objectContaining({ source: "/free-test.php" }),
        expect.objectContaining({ source: "/resources.php" }),
        expect.objectContaining({ source: "/terms.php" }),
      ])
    );
  });

  it("keeps root quiz slug aliases on public test detail pages instead of noindex take pages", async () => {
    const redirects = await loadRedirects();

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/quiz", destination: "/en/tests", permanent: true }),
        expect.objectContaining({ source: "/quiz/:slug", destination: "/en/tests/:slug", permanent: true }),
        expect.objectContaining({ source: "/test", destination: "/en/tests", permanent: true }),
        expect.objectContaining({ source: "/test/:path*", destination: "/en/tests/:path*", permanent: true }),
      ])
    );
    expect(redirects).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: "/quiz/:slug", destination: "/en/quiz/:slug" }),
      ])
    );
  });

  it("redirects the indexed zh Enneagram test alias to its canonical detail in one hop", async () => {
    const redirects = await loadRedirects();

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/zh/tests/enneagram-personality-test",
          destination: "/zh/tests/enneagram-personality-test-nine-types",
          permanent: true,
        }),
      ])
    );
    expect(
      redirects.filter((redirect) => redirect.source === "/zh/tests/enneagram-personality-test")
    ).toHaveLength(1);
  });

  it("limits the retired SBTI experiment to its two public landing pages", async () => {
    const rules = (await loadRedirects()).filter(rule => rule.source.includes("/fun/sbti"));
    expect(rules).toEqual([{
      source: "/:locale(en|zh)/fun/sbti",
      destination: "/:locale/tests/explore/sbti-test",
      permanent: false,
    }]);
  });
});
