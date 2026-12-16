/* eslint-disable @next/next/no-html-link-for-pages -- These fixtures exercise native CMS anchors, not Next Link. */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AttributedCmsLinkHydrator } from "@/components/content/AttributedCmsLinkHydrator";
import { extractPublicReadingPathFromHref } from "@/lib/tracking/seoCtaAttribution";
import { trackEvent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/locales";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));

describe("Blog public reading and assessment source paths", () => {
  beforeEach(() => { window.localStorage.clear(); vi.mocked(trackEvent).mockClear(); });

  it.each(["en", "zh"] as Locale[])("carries %s article identity to chosen career/topic/test, including delayed curated edges", async (locale) => {
    window.history.replaceState({}, "", `/${locale}/articles/source?utm_source=controlled_qa&email=private%40example.com`);
    const wrapper = (links: boolean) => <AttributedCmsLinkHydrator locale={locale} sourceRouteFamily="article_detail" sourceSlug="source"
      sourcePath={`/${locale}/articles/source`} contentId={40}>
      {links ? <><a href={`/${locale}/career/guides/choose-career`}>Career</a><a href={`/${locale}/topics/learning`}>Topic</a>
        <a href={`/${locale}/tests/holland-career-interest-test-riasec`}>Assessment</a></> : null}
    </AttributedCmsLinkHydrator>;
    const view = render(wrapper(false));
    view.rerender(wrapper(true));
    for (const name of ["Career", "Topic"]) {
      const link = screen.getByRole("link", { name });
      await waitFor(() => expect(link).toHaveAttribute("data-seo-cta-attributed", "true"));
      expect(link.getAttribute("href")).toBe(`/${locale}/${name === "Career" ? "career/guides/choose-career" : "topics/learning"}`);
      // Prevent jsdom navigation after the delegated listener has run.
      document.addEventListener("click", e => e.preventDefault(), { once: true });
      fireEvent.click(link);
      expect(trackEvent).toHaveBeenCalledExactlyOnceWith("continue_exploration", expect.objectContaining({
        source_slug: "source", content_id: 40, landing_path: `/${locale}/articles/source`,
        cta_id: "cms_content_reading_link", target_path: link.getAttribute("href"),
      }));
      expect(JSON.stringify(vi.mocked(trackEvent).mock.calls)).not.toContain("private");
      vi.mocked(trackEvent).mockClear();
    }
    const assessment = screen.getByRole("link", { name: "Assessment" });
    assessment.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent.click(assessment);
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("article_to_test_click", expect.objectContaining({
      locale, article_slug: "source", utm_source: "controlled_qa", target_test_slug: "holland-career-interest-test-riasec",
    }));
    const href = `/${locale}/tests/holland-career-interest-test-riasec`;
    expect(assessment).toHaveAttribute("href", href);
    view.unmount();
    render(wrapper(true));
    expect(screen.getByRole("link", { name: "Assessment" })).toHaveAttribute("href", href);
  });

  it.each(["https://evil.example/en/topics/learning", "/zh/topics/learning", "/en/topics/learning?email=x", "/en/result/private",
    "/en/career/resolve", "/en/career/recommendations", "/en/career/jobs/x/result", "https://user:password@fermatmind.com/en/topics/learning", "/en/topics/%2e%2e"])("excludes unsafe/private/unapproved cross-language reading destination %s", (href) => {
    expect(extractPublicReadingPathFromHref(href, "en")).toBeNull();
  });

  it("preserves anchors/private result/external links and does not emit assessment clicks for reading", async () => {
    window.history.replaceState({}, "", "/en/articles/source");
    render(<AttributedCmsLinkHydrator locale="en" sourceRouteFamily="article_detail" sourceSlug="source" sourcePath="/en/articles/source">
      <a href="#section">Anchor</a><a href="/en/result/private">Private</a><a href="/en/tests/test/take">Take</a>
      <a href="https://evil.example/en/topics/x">External</a><a href="/en/topics/learning">Topic</a>
    </AttributedCmsLinkHydrator>);
    for (const name of ["Anchor", "Private", "Take", "External"]) expect(screen.getByRole("link", { name })).not.toHaveAttribute("data-seo-cta-attributed");
    const topic = screen.getByRole("link", { name: "Topic" });
    topic.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent.click(topic);
    expect(trackEvent).not.toHaveBeenCalled();
  });
});

it("cleans only eligible anchors on the same page, including stored CMS URLs in SSR", async () => {
  const { AttributedSanitizedCmsHtml } = await import("@/components/content/AttributedSanitizedCmsHtml");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const target = "/en/tests/big-five-personality-test-ocean-model";
  const display = <AttributedSanitizedCmsHtml locale="en" sourceRouteFamily="article_detail"
    sourceSlug="source" sourcePath="/en/articles/source" contentId={40}
    html={`<a href="${target}?entry_surface=article_detail_seo_cta&amp;form=long#intro">Big Five</a>
      <a href="/en/tests/mbti-personality-test-16-personality-types">Protected MBTI</a>
      <a href="/en/tests/jung-test">Protected archetype</a>`} />;
  const ssr = renderToStaticMarkup(display);
  expect(ssr).toContain(`href="${target}?form=long#intro"`);
  expect(ssr).not.toContain("entry_surface=");
  render(display);
  expect(screen.getByText("Big Five")).toHaveAttribute("href", target + "?form=long#intro");
  for (const label of ["Protected MBTI","Protected archetype"]) {
    await waitFor(() => expect(screen.getByText(label).getAttribute("href")).toContain("entry_surface=article_detail_seo_cta"));
  }
});
