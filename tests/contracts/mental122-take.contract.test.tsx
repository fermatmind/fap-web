import { StrictMode } from "react";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Mental122 } from "@/components/questionnaires/mental122/Mental122";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/entertainment/activity", () => ({ recordEntertainmentActivity: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

it.each(["zh", "zh-TW", "en"])("uses the shared scale and advances once in %s", async locale => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const tracking = { slug: "mental-age", version: "test", source: { formCode: "test" } };
  const { container } = render(
    <StrictMode><Mental122 locale={locale} tracking={tracking} take /></StrictMode>,
  );
  const scale = () => container.querySelectorAll<HTMLButtonElement>(
    '[data-questionnaire-take] [role="radiogroup"] [role="radio"]',
  );
  expect(Array.from(scale(), button => button.dataset.tone)).toEqual(["4", "3", "2", "1", "0"]);
  const next = container.querySelector<HTMLButtonElement>("[data-questionnaire-next]")!;
  expect(next.disabled).toBe(true);
  await waitFor(() => expect(scale()[0].disabled).toBe(false));
  fireEvent.click(scale()[0]);
  await waitFor(() => expect(scale()[0].closest("[data-question-id]")?.getAttribute("data-question-id")).toBe("MAC_02"));
  fireEvent.click(scale()[4]);
  fireEvent.click(next);
  await new Promise(resolve => setTimeout(resolve, 300));
  expect(scale()[0].closest("[data-question-id]")?.getAttribute("data-question-id")).toBe("MAC_03");
  fireEvent.click(next.previousElementSibling!);
  expect(scale()[4].getAttribute("aria-checked")).toBe("true");
  expect(recordEntertainmentActivity).toHaveBeenCalledTimes(1);
  expect(recordEntertainmentActivity).toHaveBeenCalledWith("mental-age", "test", locale, "start");
});

it.each(["zh", "zh-TW", "en"])("continues the three inline answers exactly once in %s", async locale => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const path = `/${locale}/tests/explore/mental-age/take`;
  const key = "fm.mental122.inline.v1";
  const tracking = { slug: "mental-age", version: "test", source: { formCode: "test" } };
  const previousUrl = location.href;
  try {
    history.replaceState(null, "", path + "#continue");
    sessionStorage.setItem(key, JSON.stringify({ path, time: Date.now(), answers: ["0", "3", "4"] }));
    const { container } = render(
      <StrictMode><Mental122 locale={locale} tracking={tracking} take /></StrictMode>,
    );
    await waitFor(() => expect(container.querySelectorAll("[data-question-id=MAC_04] [role=radio]")).toHaveLength(5));
    expect(sessionStorage.getItem(key)).toBeNull();
    expect(location.hash).toBe("");
    expect(recordEntertainmentActivity).toHaveBeenCalledTimes(1);
    for (const value of ["4", "3", "0"]) {
      fireEvent.click(container.querySelector("[data-questionnaire-next]")!.previousElementSibling!);
      expect(Array.from(container.querySelectorAll("[role=radio]")).findIndex(el => el.getAttribute("aria-checked") === "true")).toBe(Number(value));
    }
  } finally {
    history.replaceState(null, "", previousUrl);
    sessionStorage.removeItem(key);
  }
});
