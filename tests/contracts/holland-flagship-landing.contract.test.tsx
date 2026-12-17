import { cleanup, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HollandFlagshipLanding } from "@/components/tests/flagship/HollandFlagshipLanding";
import { hollandLandingContent } from "@/content/tests/flagship/holland";
import { hollandEditorialFaq, hollandEditorialSlots } from "@/lib/tests/hollandFlagshipEditorial";

afterEach(cleanup);

describe("Holland 60 flagship", () => {
  it.each(["zh", "zh-TW", "en"] as const)("serves the localized chapter order and navigation for %s", (locale) => {
    const href = `/${locale}/tests/holland-career-interest-test-riasec/take?form=riasec_60&utm_source=contract`;
    const { container } = render(<HollandFlagshipLanding copy={hollandLandingContent[locale]} start={{ href, testId: "entry", eventProperties: { form_code: "riasec_60" } }} />);
    const hero = container.querySelector("header")!;
    expect(within(hero).getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(within(hero).getByTestId("entry")).toHaveAttribute("href", href);
    expect(hero.querySelector("details,[data-holland-inline]")).toBeNull();
    const inline = container.querySelector<HTMLElement>("[data-holland-inline]")!;
    expect(inline).toHaveAttribute("data-simplified-inline");
    expect(within(inline).queryByRole("link")).toBeNull();
    expect(within(inline).queryByRole("heading")).toBeNull();
    const nav = container.querySelector<HTMLElement>("[data-assessment-slot-nav]")!;
    const links = within(nav).getAllByRole("link");
    expect(links.map(link => link.getAttribute("href"))).toEqual([
      "#holland-deliverables", "#holland-history", "#holland-careers", "#holland-comparison",
      "#holland-method", "#holland-role-stories", "#holland-life-stages", "#reading-choice",
      "#holland-flow", "#holland-measurement-evidence", "#reading-fermat", "#holland-fit",
      "#holland-evidence", "#faq-riasec-code", "#holland-faq",
    ]);
    expect(container.querySelector('#holland-sample-report, a[href="#holland-sample-report"]')).toBeNull();
    expect(container.querySelector(`#holland-deliverables a[href="/${locale}/reports/samples/holland"]`)).not.toBeNull();
    for (const link of links) {
      const targets = container.querySelectorAll(link.getAttribute("href")!);
      expect(targets).toHaveLength(1);
      expect(targets[0].querySelector("h2")?.textContent).toBeTruthy();
      expect(link.textContent).toMatch(locale==="en" ? /^.{1,38}$/u : /^.{1,18}$/u);
    }
    if (locale === "zh") {
      expect([...container.querySelectorAll("[data-assessment-slot]")].map(el => "#" + el.id))
        .toEqual(links.map(link => link.getAttribute("href")));
      const first = container.querySelector("#holland-deliverables")!;
      expect(first.querySelectorAll("li a")).toHaveLength(4);
      expect(first.querySelector("li:last-child a")).toHaveAttribute("href", "/zh/reports/samples/holland");
      expect(first.querySelectorAll("a")).toHaveLength(4);
      expect(first.querySelectorAll("figure")).toHaveLength(1);
      expect(first.querySelector("details,aside")).toBeNull();
      const careers = container.querySelector("#holland-careers")!;
      expect(Array.from(careers.querySelectorAll("li button"), button => button.textContent))
        .toEqual(["R · 现实型 · 70 分", "I · 研究型 · 75 分", "A · 艺术型 · 75 分",
          "S · 社会型 · 57.5 分", "E · 企业型 · 22.5 分", "C · 常规型 · 0 分"]);
      expect(careers.querySelectorAll('li a[href^="/zh/career/jobs/"]')).toHaveLength(6);
      expect(careers.querySelectorAll("li p")).toHaveLength(12);
      expect(careers.querySelector("figure [aria-live]")).toHaveTextContent("数据科学家");
      expect(careers.querySelector("#holland-careers-takeaway")).toHaveTextContent("同为 75 分");
    } else {
      expect([...container.querySelectorAll("[data-assessment-slot]")].map(el => "#" + el.id)).toEqual(links.map(link => link.getAttribute("href")));
      expect(container.querySelector("#reading-choice #holland-close-scores-heading")).toBeTruthy();
      const reasons = container.querySelector("#reading-fermat")!;
      expect(reasons).toHaveTextContent("743");
      expect(reasons.querySelectorAll("article h3")).toHaveLength(3);
      expect([...reasons.querySelectorAll("figure button b")].map(cell => cell.textContent))
        .toEqual(["75", "75", "70", "57.5", "22.5", "0"]);
      expect(reasons.querySelector('a[href$="/reports/samples/holland"]')).toHaveAttribute("href", "/"+locale+"/reports/samples/holland");
      for (const slot of hollandEditorialSlots(locale)) {
        expect(container.querySelector("#"+slot.id)).toHaveAttribute("data-assessment-slot",slot.id==="holland-faq"?"15":slot.number);
      }
    }
    expect(container.querySelectorAll("[data-assessment-placeholder]")).toHaveLength(0);
    for (const [year, doi] of [["1959", "10.1037/h0040767"], ["1996", "10.1037/0022-0167.43.3.310"]]) {
      const reference = container.querySelector(`#holland-reference-${year}`);
      expect(reference).toHaveTextContent(doi);
      expect(reference?.querySelector("a")).toBeNull();
      expect(container.querySelector(`a[href="#holland-reference-${year}"]`)).not.toBeNull();
    }
    expect(container.querySelectorAll("#holland-role-stories [data-holland-role-person]")).toHaveLength(8);
    expect(container.querySelectorAll("#faq-riasec-code [data-holland-code-example]")).toHaveLength(3);
    expect(container.querySelectorAll("#holland-comparison table")).toHaveLength(3);
    if (locale === "zh") {
      expect(container.querySelectorAll("#holland-history figure ol li")).toHaveLength(6);
      expect(container.querySelectorAll("#holland-history figure figcaption a")).toHaveLength(8);
      expect(container.querySelectorAll('#holland-history [data-holland-history-scope] article svg[role="img"]')).toHaveLength(2);
      expect(container.querySelector("#holland-timeline-caption")).not.toBeNull();
    }
    const scrollRegions = within(container).getAllByRole("region").filter(region => region.hasAttribute("aria-describedby"));
    expect(scrollRegions.map(region => region.getAttribute("aria-labelledby"))).toEqual([
      "holland-timeline-caption", "holland-decision-caption", "holland-analyst-table-caption",
      "holland-design-table-caption", "holland-tool-table-caption", "holland-scoring-table-caption",
      "holland-science-table-caption", "holland-advising-heading",
    ]);
    for (const region of scrollRegions) {
      expect(region).toHaveAttribute("tabindex", "0");
      expect(region).toHaveAccessibleName();
      expect(region).toHaveAccessibleDescription();
    }
    const scrollTables = scrollRegions.flatMap(region => Array.from(region.querySelectorAll("table")));
    expect(scrollTables).toHaveLength(5);
    for (const table of scrollTables) {
      expect(table.caption?.id).toBe(table.parentElement?.getAttribute("aria-labelledby"));
      expect(table.querySelector("th[scope='col']")).not.toBeNull();
    }
    expect(container.querySelector("#holland-evidence #holland-advising")).not.toBeNull();
    expect(container.querySelector("#holland-careers #holland-advising")).toBeNull();
    expect(container.querySelector("#holland-faq #holland-start")).not.toBeNull();
    const faq = container.querySelector("#holland-faq")!;
    const items = [...faq.querySelectorAll("details")];
    expect(items.map(item => item.open)).toEqual([true, true, false, false, false]);
    expect(items.map(item => ({ question: item.querySelector("summary")!.textContent, answer: item.querySelector("p")!.textContent })))
      .toEqual(hollandEditorialFaq(locale));
    expect(faq.querySelectorAll("details a")).toHaveLength(5);
    if (locale === "zh-TW") {
      expect(items[0].querySelector("summary")?.textContent)
        .toBe("Holland 六型人格測驗（霍蘭德職業興趣測驗）在測什麼？");
    }
    expect(container.querySelectorAll("[data-holland-scoring] tbody tr")).toHaveLength(4);
    expect(container.querySelectorAll("#holland-history [data-holland-history-scope] article")).toHaveLength(2);
    expect(container.querySelector('#holland-history [data-holland-history-scope] a[href="#holland-method"]')).not.toBeNull();
    expect(container.querySelector('#holland-flow a[href="#holland-method"]')).not.toBeNull();
    expect(container.querySelector("#holland-measurement-evidence figure figcaption")).toHaveTextContent(/70.*72.5.*2.5/);
    expect(container.querySelector("#holland-method svg[role='img']")).not.toBeNull();
  });

  it("keeps the inline test unavailable when there's no formal entry", () => {
    const { container } = render(<HollandFlagshipLanding copy={hollandLandingContent.en} start={undefined} />);
    expect(container.querySelector("[data-holland-inline]")).toBeNull();
    expect(container.querySelectorAll("[data-assessment-placeholder]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(15);
    expect(container.querySelector('a[href="#holland-role-stories"]')).not.toBeNull();
  });
});
