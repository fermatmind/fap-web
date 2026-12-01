import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderContentPage } from "@/app/(localized)/[locale]/contentPageRoute";
import { renderTraditionalContentPage } from "@/lib/cms/traditional-content-page-route";
import type { ContentPage } from "@/lib/cms/content-pages";
import { SITE_URL } from "@/lib/site";

const read = vi.hoisted(() => vi.fn());
vi.mock("@/lib/cms/content-pages", async () => ({
  ...await vi.importActual("@/lib/cms/content-pages"),
  getContentPageWithLastKnownGood: read,
}));
vi.mock("next/navigation", () => ({
  notFound: () => { throw new Error("NOT_FOUND"); },
}));

const cmsBody = "Published CMS body";
const cases = [
  { locale: "zh", slug: "science", title: "测评如何计分，职业资料从哪里来", citations: 4 },
  { locale: "en", slug: "science", title: "How we score assessments and source career information", citations: 4 },
  { locale: "zh-TW", slug: "science", title: "測驗怎麼計分？職涯資訊從哪裡來？", citations: 4 },
  { locale: "zh", slug: "reliability-validity", title: "怎样判断一项证据支持什么结论", citations: 1 },
  { locale: "en", slug: "reliability-validity", title: "What evidence can support a score interpretation?", citations: 1 },
  { locale: "zh-TW", slug: "reliability-validity", title: "手上的證據能支持哪些解讀？", citations: 1 },
] as const;

function renderRoute(slug: string, locale: ContentPage["locale"]) {
  return locale === "zh-TW"
    ? renderTraditionalContentPage(slug)
    : renderContentPage({ params: Promise.resolve({ locale }), slug });
}

beforeEach(() => {
  read.mockReset();
  read.mockImplementation(async (slug: string, locale: ContentPage["locale"]) => ({
    value: {
      slug, locale, kind: "policy", template: "policy", animationProfile: "none",
      path: `/${locale}/${slug}`, title: "Published title", summary: "Published summary",
      isPublic: true, isIndexable: true, headings: [], contentMd: cmsBody, contentHtml: "",
      faqItems: [], schemaEnabled: false,
    } satisfies Partial<ContentPage>,
  }));
});

describe("trust hub disclosure", () => {
  it.each(cases)("renders the native $locale/$slug disclosure with matching schema", async ({ locale, slug, title, citations }) => {
    const html = renderToStaticMarkup(await renderRoute(slug, locale));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const section = doc.querySelector('main article section[aria-labelledby="trust-hub-disclosure"]');
    const schema = JSON.parse(doc.querySelector(`#content-page-webpage-${slug}`)?.textContent ?? "null");
    const links = [...section!.querySelectorAll("a")].map((link) => link.getAttribute("href"));

    expect(section?.querySelector("h2")?.textContent).toBe(title);
    expect(doc.querySelector("main article")?.textContent).toContain(cmsBody);
    expect(links).toHaveLength(citations);
    expect(schema).toMatchObject({
      "@type": "WebPage",
      url: `${SITE_URL}/${locale}/${slug}`,
      description: "Published summary",
      abstract: section?.querySelector("p")?.textContent,
      citation: links,
    });
  });

  it("does not publish a disclosure as a fallback or apply it to other policy pages", async () => {
    const html = renderToStaticMarkup(await renderRoute("method-boundaries", "zh-TW"));
    expect(html).not.toContain("trust-hub-disclosure");
    expect(html).not.toContain('"citation"');

    read.mockResolvedValue({ value: null });
    await expect(renderRoute("science", "zh-TW")).rejects.toThrow("NOT_FOUND");
    await expect(renderRoute("reliability-validity", "en")).rejects.toThrow("NOT_FOUND");
  });
});
