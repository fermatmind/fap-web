import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { discZh } from "@/content/tests/flagship/disc/zh";
import { discEn } from "@/content/tests/flagship/disc/en";
import { discTw } from "@/content/tests/flagship/disc/zh-TW";
import { validateDiscLanding } from "@/components/tests/flagship/DiscFlagshipLanding";
import { samples } from "@/components/disc60/samples";
import items from "@/components/disc60/questions.json";
import Page, { generateMetadata } from "@/app/(localized)/[locale]/tests/disc-behavioral-style-test/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe.each([discZh, discEn, discTw])("DISC60 flagship $locale", copy => {
  it("retains all chapter links, first item, report examples, visual evidence and FAQ in initial HTML", async () => {
    const locale = copy.locale;
    const props = { params: Promise.resolve({ locale }) };
    const metadata = await generateMetadata(props);
    expect(metadata.alternates?.canonical).toContain(`/${locale}/tests/disc-behavioral-style-test`);
    expect(Object.keys(metadata.alternates?.languages ?? {}).sort()).toEqual(["en","x-default","zh-CN","zh-TW"]);
    const root = document.createElement("div");
    root.innerHTML = renderToStaticMarkup(await Page(props));
    expect(root.querySelectorAll("h1")).toHaveLength(1);
    expect(root.querySelector("[data-item=DISC_L60_001]")?.textContent).toContain(items[0].text[locale]);
    expect(root.querySelectorAll("#take-test input[type=radio]")).toHaveLength(5);
    const anchors = root.querySelectorAll("[data-assessment-slot-nav] a");
    expect(anchors).toHaveLength(13);
    anchors.forEach(a => expect(root.querySelector(a.getAttribute("href") + " h2")?.textContent).toBe(a.textContent));
    for (const id of Object.keys(samples)) expect(root.querySelector(`a[href="/${locale}/tests/explore/disc/results/${id}"]`)).not.toBeNull();
    expect(root.querySelectorAll(`a[href^="/${locale}/articles/disc-"]`)).toHaveLength(4);
    expect(root.querySelectorAll(`[data-flagship-portrait] a[href^="/${locale}/tests/explore/global-history-quiz/results/"][href*="#e"]`)).toHaveLength(8);
    for (const [slot, minimum] of [["01",4],["04",3],["05",12],["07",3],["08",8],["11",1],["12",4]]) {
      expect(root.querySelectorAll(`[data-assessment-slot="${slot}"] svg`).length).toBeGreaterThanOrEqual(Number(minimum));
    }
    const schema = JSON.parse(root.querySelector("#questionnaire-faq")!.textContent!);
    expect(schema.mainEntity).toHaveLength(copy.faq.length);
    for (const [i, question] of schema.mainEntity.entries()) {
      const details = root.querySelector("#disc-faq-" + (i+1))!;
      expect(details.querySelector("summary")?.textContent).toBe(question.name);
      expect(details.querySelector("p")?.textContent).toBe(question.acceptedAnswer.text);
    }
  });
  it("rejects missing visuals, missing sourcing and wrong editions", () => {
    for (const chapter of copy.chapters.slice(0,12)) {
      const altered = structuredClone(copy);
      altered.chapters.find(c => c.id === chapter.id)!.blocks = [];
      expect(() => validateDiscLanding(altered)).toThrow(/DISC chapter/);
    }
    const invalid = structuredClone(copy);
    invalid.hero.secondaryCta.href = "/en/reports/samples/disc";
    expect(() => validateDiscLanding(invalid)).toThrow(/identity/);
  });
});
