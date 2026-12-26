import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { IqResultEditorial } from "@/components/result/iq/IqResultEditorial";
import { aiRoute } from "@/components/ai-suite/route";
import { CareerRiasecExploreLink } from "@/components/career/CareerRiasecExploreLink";
import { traditionalTopicLinks } from "@/components/topics/traditionalTopicLinks";
import { SelfUnderstandingResources } from "@/components/topics/SelfUnderstandingResources";
import { VISION_TOOL_SLUGS } from "@/lib/ai-suite/registry/tools";
import { canonicalUrl } from "@/lib/site";

const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
const jobs = [
  "data-scientists", "human-resources-specialists", "industrial-engineers", "logisticians",
  "occupational-therapists", "operations-research-analysts", "physical-therapists", "technical-writers",
];

describe.each(["zh", "zh-TW", "en"] as const)("localized discovery in %s", (locale) => {
  it("keeps the three questions and links both Jung assessments", async () => {
    const readingLinks = locale === "zh-TW" ? await traditionalTopicLinks(undefined, async () => { throw new Error("Unexpected CMS pagination"); }) : undefined;
    const doc = parse(renderToStaticMarkup(<SelfUnderstandingResources locale={locale} readingLinks={readingLinks} />));
    expect(doc.querySelectorAll("#jung ol li")).toHaveLength(3);
    for (const test of ["jung-test", "jung-cognitive-functions-test"]) {
      expect(doc.querySelectorAll(`#jung a[href="/${locale}/tests/${test}"]`)).toHaveLength(1);
    }
    expect(doc.querySelector(`#jung a[href="/${locale}/learn/jung-archetypes"]`)).not.toBeNull();
  });

  it("names the destination in the IQ sample and leaves private copy alone", () => {
    for (const sample of [true, false]) {
      const doc = parse(renderToStaticMarkup(<IqResultEditorial locale={locale} accuracy={75}
        referenceScore={null} sample={sample} benchmark={false} form="IQ52" rows={[]} />));
      const link = doc.querySelector(`#career-exploration a[href="/${locale}/tests/career-planning-and-work-style-test"]`);
      expect(link).not.toBeNull();
      if (sample) {
        expect(link!.textContent).toBe({ en: "Take the career planning test", zh: "做职业规划测试", "zh-TW": "做職涯規劃測驗" }[locale]);
      } else {
        expect(link!.textContent).toContain("Career94");
      }
    }
  });

  it.each([...jobs, "accountants-and-auditors"])("scopes the DISC reflection to the planned jobs: %s", (job) => {
    const doc = parse(renderToStaticMarkup(<CareerRiasecExploreLink locale={locale === "zh-TW" ? "zh" : locale}
      traditionalCopy={locale === "zh-TW" ? (s) => s : undefined}
      careerName={job} subjectSlug={job} href="/career" interestAlreadyShown />));
    const links = doc.querySelectorAll('a[href*="disc-behavioral-style-test"]');
    expect(links).toHaveLength(jobs.includes(job) ? 1 : 0);
    if (links.length) expect(links[0].getAttribute("href")).toBe(`/${locale}/tests/disc-behavioral-style-test`);
  });

  it.each(VISION_TOOL_SLUGS)("describes the visible tool without adding a breadcrumb or price: %s", (slug) => {
    const { Page } = aiRoute(locale, slug);
    const doc = parse(renderToStaticMarkup(<Page />));
    const url = canonicalUrl(`/${locale}/tests/explore/${slug}`);
    const nodes = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'), (e) => JSON.parse(e.textContent || ""));
    expect(nodes.filter(n => n["@type"] === "WebPage")).toHaveLength(1);
    expect(nodes.some(n => n["@type"] === "BreadcrumbList")).toBe(false);
    const page = nodes.find(n => n["@type"] === "WebPage");
    expect(page).toMatchObject({ url, mainEntity: { "@type": "WebApplication", url, name: doc.querySelector("h1")?.textContent } });
    expect(page.mainEntity).not.toHaveProperty("offers");
    for (const other of VISION_TOOL_SLUGS.filter(s => s !== slug)) {
      expect(doc.querySelector(`a[href="/${locale}/tests/explore/${other}"]`)).not.toBeNull();
    }
  });
});
