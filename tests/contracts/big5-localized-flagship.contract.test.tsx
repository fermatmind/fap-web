import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { big5Localized } from "@/components/tests/flagship/Big5FlagshipLanding";
import { editions } from "@/content/tests/flagship/big5";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe.each(["en", "zh-TW"] as const)("Big Five 90 flagship %s", locale => {
  const Landing = big5Localized[locale];
  const { faq, slots, stories } = editions[locale];
  const href = "/" + locale + "/tests/big-five-personality-test-ocean-model/take?form=big5_90";
  const primaryCta = { href, label: "Start", unavailableLabel: "Unavailable", eventProperties: {} };
  const render = (indexable: boolean) => new DOMParser().parseFromString(
    renderToStaticMarkup(<Landing primaryCta={primaryCta} faqAllowed={indexable} />), "text/html",
  );

  it("renders all chapters, facets and evidence links without hydration", () => {
    const doc = render(true);
    expect(doc.querySelectorAll("h1")).toHaveLength(1);
    expect(doc.querySelectorAll("h2")).toHaveLength(13);
    expect(doc.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(13);
    expect(doc.querySelectorAll("[data-facet]")).toHaveLength(30);
    const links = [...doc.querySelectorAll("a")].map(a => a.getAttribute("href")!);
    for (const url of links.filter(u => u.startsWith("/"))) {
      expect(url === "/" + locale || url.startsWith("/" + locale + "/"), url).toBe(true);
    }
    expect(links).toContain(href);
    expect(new Set(links.filter(u => u.startsWith("/" + locale + "/") && u !== href && u !== "/" + locale + "/tests")).size).toBe(27);
    expect(stories).toHaveLength(8);
    for (const { personId, evidenceId } of stories) {
      expect(links).toContain("/" + locale + "/tests/explore/global-history-quiz/results/" + personId + "#" + evidenceId);
    }
    expect(doc.querySelector('a[href="https://doi.org/10.1073/pnas.1908430116"]')?.textContent).toContain("31666330");
    for (const id of ["10668348", "34687041"]) {
      expect(links.some(link => link.startsWith("https://pubmed.ncbi.nlm.nih.gov/" + id))).toBe(true);
    }
  });

  it("binds the public profile to the appropriate reference group", () => {
    const doc = render(true);
    const en = locale === "en";
    expect(slots[1].readings.map(row => row.value)).toEqual(en ? [38,43,28,44,17] : [42,39,30,47,13]);
    expect(doc.querySelector("#scored-report-example")?.textContent).toContain(en ? "120,000" : "26,000");
    expect(doc.querySelector("#big5-first")?.textContent).toBe(en ? "I tend to worry a lot." : "我經常感到焦慮或莫名擔憂。");
    expect(doc.querySelector("#big5-retest #rank-title")?.textContent).toMatch(/0\.31.*0\.54.*0\.64.*0\.74/);
  });

  it("keeps the eight visible FAQs in sync with the single indexable FAQPage", () => {
    const doc = render(true);
    const details = [...doc.querySelectorAll("#faq details")];
    expect(details.map(d => d.hasAttribute("open"))).toEqual([true,true,true,false,false,false,false,false]);
    const actual = details.map(d => ({question:d.querySelector("summary")?.textContent, answer:d.querySelector("p")?.textContent}));
    expect(actual).toEqual(faq);
    const schemas = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent!)).filter(s => s["@type"] === "FAQPage");
    expect(schemas).toHaveLength(1);
    expect(schemas[0].mainEntity.map((e: {name:string; acceptedAnswer:{text:string}}) =>
      ({question:e.name, answer:e.acceptedAnswer.text}))).toEqual(actual);
    expect(render(false).querySelector("#assessment-landing-faq")).toBeNull();
  });
});
