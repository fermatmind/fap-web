import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { IqAnLanding } from "@/components/tests/trio/IqAnLanding";
import JobZh from "@/app/(ai-tools)/zh/tests/will-ai-replace-my-job/page";
import JobTw from "@/app/(ai-tools)/zh-TW/tests/will-ai-replace-my-job/page";
import JobEn from "@/app/(ai-tools)/en/tests/will-ai-replace-my-job/page";
import { canonicalUrl } from "@/lib/site";

const jobs = { zh: JobZh, "zh-TW": JobTw, en: JobEn };

describe.each(["zh", "zh-TW", "en"] as const)("landing discovery in %s", (locale) => {
  it.each(["iq-test-intelligence-quotient-assessment", "will-ai-replace-my-job"])(
    "matches the visible trail and canonical page for %s",
    (slug) => {
      const Job = jobs[locale];
      const isJob = slug === "will-ai-replace-my-job";
      const html = renderToStaticMarkup(isJob ? <Job /> : <IqAnLanding locale={locale} takeHref={null} />);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const nodes = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'),
        (node) => JSON.parse(node.textContent ?? ""));
      const types = nodes.map((node) => node["@type"]);
      // IQ's existing Quiz and FAQ are emitted by the parent route.
      expect(types.sort()).toEqual(isJob ? ["BreadcrumbList", "FAQPage", "WebPage"] : ["BreadcrumbList", "WebPage"]);
      const url = canonicalUrl(`/${locale}/tests/${slug}`);
      const page = nodes.find((node) => node["@type"] === "WebPage");
      expect(page).toMatchObject({ url, "@id": url + "#webpage", inLanguage: locale === "zh" ? "zh-CN" : locale });
      expect(page.name).toBeTruthy();
      expect(page.description).toBeTruthy();
      expect(page).not.toHaveProperty("isAccessibleForFree");
      const trail = doc.querySelector('[data-testid="entry-hero"] nav');
      const items = Array.from(trail!.querySelectorAll('a, [aria-current="page"]'));
      expect(items).toHaveLength(3);
      const home = locale === "zh" ? "/" : `/${locale}`;
      expect([home, `/${locale}/tests`, null]).toEqual(
        items.map((el) => {
          const href = el.getAttribute("href");
          return href === "/zh" ? "/" : href;
        }),
      );
      expect(nodes.find((node) => node["@type"] === "BreadcrumbList").itemListElement).toEqual(
        items.map((el, i) => ({
          "@type": "ListItem", position: i + 1, name: el.textContent,
          item: [canonicalUrl(home), canonicalUrl(`/${locale}/tests`), url][i],
        })),
      );
    },
  );
});
