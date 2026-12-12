import { renderToReadableStream } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { questionnaireGuidePath, questionnairePath } from "@/lib/questionnaires/paths";

vi.mock("next/navigation", async importOriginal => ({
  ...await importOriginal<typeof import("next/navigation")>(), useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

describe("Focused DISC landing", () => {
  it.each(["en", "zh", "zh-TW"] as const)("offers the DISC60 form and original result guides in %s", async locale => {
    const focused = await import("@/app/(localized)/[locale]/tests/disc-behavioral-style-test/page");
    const quiz = await loadQuestionnaire("disc");
    const params = Promise.resolve({ locale });
    const landing = locale === "zh-TW"
      ? (await import("@/app/(traditional)/zh-TW/tests/disc-behavioral-style-test/page")).default()
      : await focused.default({ params });
    const stream = await renderToReadableStream(landing);
    const article = document.createElement("div");
    article.innerHTML = await new Response(stream).text();
    const path = questionnairePath(locale, "disc");
    const metadata = await focused.generateMetadata({ params });

    expect(article.querySelectorAll("main")).toHaveLength(1);
    expect(article.querySelectorAll("h1")).toHaveLength(1);
    expect(article.querySelector("[data-disc-landing]")).toHaveAttribute("data-disc-landing", "2");
    expect(article.querySelector(`a[href="/${locale}/reports/samples/disc?version=2"]`)).not.toBeNull();
    expect(article.querySelector(`a[data-testid="disc-entry"]`)).toHaveAttribute("href", `${path}/take?start=1`);
    for (const { id } of quiz!.profiles) {
      expect(article.querySelector(`a[href="${questionnaireGuidePath(locale, "disc", id)}"]`)).toBeTruthy();
    }
    expect(String(metadata.alternates?.canonical)).toContain(`/${locale}/tests/disc-behavioral-style-test`);
    const schema = [...article.querySelectorAll('script[type="application/ld+json"]')]
      .map(script => JSON.parse(script.textContent!)).flatMap(value => value["@graph"] ?? [value])
      .find(value => value["@type"] === "FAQPage");
    const visible = [...article.querySelectorAll("#disc-questions details")].map(item => [
      item.querySelector("summary")?.textContent,
      item.querySelector("p")?.textContent,
    ]);
    expect(visible.length).toBeGreaterThan(0);
    expect(visible).toEqual(schema.mainEntity.map((item: {name: string; acceptedAnswer: {text: string}}) =>
      [item.name, item.acceptedAnswer.text]));
  });
});
