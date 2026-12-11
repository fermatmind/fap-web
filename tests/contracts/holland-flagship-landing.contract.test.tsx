import { cleanup, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HollandLanding } from "@/components/tests/HollandLanding";
import { canShowAssessmentSlotGaps } from "@/lib/tests/assessmentSlotReview";
import { hollandEditorialFaq, hollandEditorialSlots } from "@/lib/tests/hollandFlagshipEditorial";

afterEach(cleanup);

describe("Holland 60 flagship", () => {
  it.each(["zh", "zh-TW", "en"] as const)("serves the same thirteen-section landing for %s", (locale) => {
    const href = `/${locale}/tests/holland-career-interest-test-riasec/take?form=riasec_60&utm_source=contract`;
    const { container } = render(<HollandLanding locale={locale} showSlotGaps start={{ href, testId: "entry", eventProperties: { form_code: "riasec_60" } }} />);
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
      "#holland-deliverables", "#holland-history", "#holland-careers", "#holland-fit",
      "#faq-riasec-code", "#holland-role-stories", "#holland-method", "#holland-life-stages",
      "#holland-comparison", "#holland-flow", "#holland-measurement-evidence", "#holland-evidence", "#holland-faq",
    ]);
    expect(container.querySelector('#holland-sample-report, a[href="#holland-sample-report"]')).toBeNull();
    expect(container.querySelector(`#holland-deliverables a[href="/${locale}/reports/samples/holland"]`)).not.toBeNull();
    for (const link of links) {
      const targets = container.querySelectorAll(link.getAttribute("href")!);
      expect(targets).toHaveLength(1);
      expect(targets[0].querySelector("h2")?.textContent).toEqual(link.textContent);
    }
    expect([...container.querySelectorAll("[data-assessment-slot]")].map(el => el.getAttribute("data-assessment-slot")))
      .toEqual(hollandEditorialSlots(locale).map(slot => slot.number));
    expect(container.querySelectorAll("[data-assessment-placeholder]")).toHaveLength(0);
    expect(container.querySelectorAll("#holland-role-stories [data-holland-role-person]")).toHaveLength(8);
    expect(container.querySelectorAll("#faq-riasec-code [data-holland-code-example]")).toHaveLength(3);
    expect(container.querySelectorAll("#holland-comparison table")).toHaveLength(3);
    expect(container.querySelector("#holland-evidence #holland-advising")).not.toBeNull();
    expect(container.querySelector("#holland-careers #holland-advising")).toBeNull();
    expect(container.querySelector("#holland-faq #holland-start")).not.toBeNull();
    const faq = container.querySelector("#holland-faq")!;
    const items = [...faq.querySelectorAll("details")];
    expect(items.map(item => item.open)).toEqual([true, true, true, false, false]);
    expect(items.map(item => ({ question: item.querySelector("summary")!.textContent, answer: item.querySelector("p")!.textContent })))
      .toEqual(hollandEditorialFaq(locale));
    expect(container.querySelectorAll("[data-holland-scoring] tbody tr")).toHaveLength(4);
    expect(container.querySelectorAll("#holland-history [data-holland-history-scope] article")).toHaveLength(2);
    expect(container.querySelector('#holland-history [data-holland-history-scope] a[href="#holland-method"]')).not.toBeNull();
    expect(container.querySelector('#holland-flow a[href="#holland-method"]')).not.toBeNull();
    expect(container.querySelector("#holland-measurement-evidence figure figcaption")).toHaveTextContent(/70.*72.5.*2.5/);
    expect(container.querySelector("#holland-method svg[role='img']")).not.toBeNull();
  });

  it("keeps the inline test unavailable when there's no formal entry", () => {
    const { container } = render(<HollandLanding locale="en" start={undefined} />);
    expect(container.querySelector("[data-holland-inline]")).toBeNull();
    expect(container.querySelectorAll("[data-assessment-placeholder]")).toHaveLength(0);
    expect(container.querySelectorAll("[data-assessment-slot-nav] a")).toHaveLength(13);
    expect(container.querySelector('a[href="#holland-role-stories"]')).not.toBeNull();
  });
});
it("requires the explicit review switch and loopback runtime and request", () => {
  const env: NodeJS.ProcessEnv = { NODE_ENV: "test", FM_ASSESSMENT_SLOT_REVIEW: "1", HOSTNAME: "127.0.0.1", NEXT_PUBLIC_API_URL: "http://127.0.0.1:4322" };
  expect(canShowAssessmentSlotGaps(env, "127.0.0.1:4321")).toBe(true);
  expect(canShowAssessmentSlotGaps(env, "fermatmind.com")).toBe(false);
  expect(canShowAssessmentSlotGaps({ ...env, FM_ASSESSMENT_SLOT_REVIEW: undefined }, "127.0.0.1:4321")).toBe(false);
  expect(canShowAssessmentSlotGaps({ ...env, HOSTNAME: "0.0.0.0" }, "127.0.0.1:4321")).toBe(false);
  expect(canShowAssessmentSlotGaps({ ...env, NEXT_PUBLIC_API_URL: "https://api.fermatmind.com" }, "127.0.0.1:4321")).toBe(false);
  expect(canShowAssessmentSlotGaps({ ...env, VERCEL_ENV: "production" }, "127.0.0.1:4321")).toBe(false);
});
