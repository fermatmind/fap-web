import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AttributedCmsLinkHydrator } from "@/components/content/AttributedCmsLinkHydrator";
import { AttributedSanitizedCmsHtml } from "@/components/content/AttributedSanitizedCmsHtml";
import { Career94EntryLink, SeoTrackedCtaLink } from "@/components/cta/SeoTrackedCtaLink";
import { trackEvent } from "@/lib/analytics";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { career94PublicEntryHref } from "@/lib/career/entryAttribution";
import { setAnalyticsConsent } from "@/lib/consent/store";
import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/tracking/internalTraffic", () => ({ shouldAllowBrowserAnalyticsRuntime: () => ({ allowed: true }) }));

const source = {
  sourcePath: "/en/articles/career-source",
  sourceSlug: "career-source",
  sourceRouteFamily: "article_detail" as const,
};
const entry = `/en${CAREER_ASSESSMENT_LANDING_PATH}`;
const legacy = "/en/career/assessment?entry_surface=article_detail_seo_cta&utm_source=embedded#report";

describe("Career94 entry URL and consent", () => {
  beforeEach(() => {
    const cancelNavigation = (event: MouseEvent) => event.preventDefault();
    window.addEventListener("click", cancelNavigation);
    return () => window.removeEventListener("click", cancelNavigation);
  });

  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    window.history.replaceState({}, "", `${source.sourcePath}?utm_source=campaign`);
  });

  it("normalizes only public same-site landings and retains unrelated functional query and fragment", () => {
    expect(career94PublicEntryHref(`https://www.fermatmind.com${legacy}`, "zh-TW")).toBe(`/zh-TW${CAREER_ASSESSMENT_LANDING_PATH}#report`);
    expect(career94PublicEntryHref(`${entry}?form=example&source_slug=a&next=x#report`, "en")).toBe(`${entry}?form=example&next=x#report`);
    expect(career94PublicEntryHref(`https://example.com${legacy}`, "en")).toBeNull();
    expect(career94PublicEntryHref(`https://user@fermatmind.com${legacy}`, "en")).toBeNull();
    expect(career94PublicEntryHref(`${entry}/take?form=x`, "en")).toBeNull();
    expect(career94PublicEntryHref("/en/career/assessment/result/example", "en")).toBeNull();
    expect(career94PublicEntryHref("/en/tests/holland-career-interest-test-riasec?entry_surface=article_detail", "en")).toBeNull();
  });

  it("normalizes Markdown, sanitized HTML and tracked CTA SSR before effects", () => {
    const markdown = renderSimpleMarkdown(`[Career94](${legacy})`, { locale: "en", linkDestination: href => career94PublicEntryHref(href, "en") ?? href });
    expect(renderToStaticMarkup(markdown)).toContain(`href="${entry}#report"`);
    const html = renderToStaticMarkup(<AttributedSanitizedCmsHtml locale="en" {...source} editorialHeadingAnchors
      html={`<h2>Heading</h2><a title="source" href="${legacy}">Career94</a><a href="https://example.com${legacy}">External</a>`} />);
    expect(html).toContain(`href="${entry}#report"`);
    expect(html).toContain("article-html-section-1");
    expect(html).toContain("https://example.com/en/career/assessment?");
    expect(renderToStaticMarkup(<SeoTrackedCtaLink locale="en" {...source} href={legacy} ctaId="article_action">Career94</SeoTrackedCtaLink>))
      .toContain(`href="${entry}#report"`);
  });

  it.each(["unknown", "denied", "revoked"] as const)("does not read or write source storage in the %s state", state => {
    if (state === "revoked") setAnalyticsConsent("granted");
    setAnalyticsConsent(state === "revoked" ? "denied" : state);
    const readStorage = vi.spyOn(Storage.prototype, "getItem");
    const writeStorage = vi.spyOn(Storage.prototype, "setItem");
    render(<AttributedCmsLinkHydrator locale="en" {...source}>
      <a href={legacy}>Body link</a>
      <SeoTrackedCtaLink locale="en" {...source} href={legacy} ctaId="related">Explicit link</SeoTrackedCtaLink>
    </AttributedCmsLinkHydrator>);
    for (const name of ["Body link", "Explicit link"]) {
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("href", `${entry}#report`);
      fireEvent.click(link, { ctrlKey: true });
    }
    expect(trackEvent).not.toHaveBeenCalled();
    expect(readStorage.mock.calls.filter(([key]) => key !== "fm_consent_v1")).toEqual([]);
    expect(writeStorage).not.toHaveBeenCalled();
  });

  it("tracks a delayed CMS edge once, retains inbound campaign and leaves its href clean", async () => {
    setAnalyticsConsent("granted");
    const child = (visible: boolean) => (
      <AttributedCmsLinkHydrator locale="en" {...source}>
        {visible ? <a href={legacy}>Live edge</a> : null}
      </AttributedCmsLinkHydrator>
    );
    const view = render(child(false));
    view.rerender(child(true));
    const link = screen.getByRole("link", { name: "Live edge" });
    await waitFor(() => expect(link).toHaveAttribute("href", `${entry}#report`));
    fireEvent.click(link);
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("article_to_test_click", expect.objectContaining({
      article_slug: "career-source", destination_path: entry, utm_source: "campaign",
    }));
    const bridge = JSON.parse(window.sessionStorage.getItem("fm_career94_entry_v1") ?? "null");
    expect(bridge).toMatchObject({ destination_path: entry, utm_source: "campaign" });
    expect(bridge.expiresAt).toBeGreaterThan(Date.now());
    setAnalyticsConsent("denied");
    const writes = vi.spyOn(Storage.prototype, "setItem");
    fireEvent.click(link, { ctrlKey: true });
    expect(trackEvent).toHaveBeenCalledTimes(1);
    expect(writes).not.toHaveBeenCalled();
  });

  it("tracks a Traditional Chinese related assessment with its projection once, inside a delegated surface", () => {
    setAnalyticsConsent("granted");
    const path = "/zh-TW/articles/career-source";
    window.history.replaceState({}, "", path);
    render(<AttributedCmsLinkHydrator career94Only locale="zh-TW" {...source} sourcePath={path}>
      <Career94EntryLink locale="zh-TW" {...source} sourcePath={path} href={legacy} ctaId="related_assessment">Related test</Career94EntryLink>
    </AttributedCmsLinkHydrator>);
    const link = screen.getByRole("link", { name: "Related test" });
    expect(link).toHaveAttribute("href", `/zh-TW${CAREER_ASSESSMENT_LANDING_PATH}#report`);
    fireEvent.click(link, { ctrlKey: true });
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("article_to_test_click", expect.objectContaining({
      locale: "zh-TW", cta_id: "related_assessment", utm_source: "embedded", destination_path: `/zh-TW${CAREER_ASSESSMENT_LANDING_PATH}`,
    }));
    expect(window.sessionStorage.getItem("fm_career94_entry_v1")).toBeNull();
  });
});
