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
    expect(root.querySelectorAll("#take-test [role=radio]")).toHaveLength(5);
    const anchors = root.querySelectorAll("[data-assessment-slot-nav] a");
    if (locale === "zh") {
      const sections = Array.from(root.querySelectorAll("[data-assessment-slot]"));
      expect(anchors).toHaveLength(15);
      expect(Array.from(anchors, a => a.getAttribute("href"))).toEqual(sections.map(section => "#" + section.id));
      expect(Array.from(anchors).every(a => /^.{1,18}$/u.test(a.textContent ?? ""))).toBe(true);
      const definition = sections[1];
      expect(definition.id).toBe("questionnaire-purpose");
      expect(definition.querySelectorAll("figure li a")).toHaveLength(6);
      const profiles = [...definition.querySelectorAll("[data-reading-comparison] article")];
      expect(profiles.map(profile => [...profile.querySelectorAll("strong")].map(n => n.textContent))).toEqual([
        ["83.3", "63.3", "46.7", "60.0"], ["83.3", "78.3", "46.7", "60.0"],
      ]);
      expect(profiles.map(profile => profile.querySelector("footer")?.textContent)).toEqual([
        "D 和 I 相差 20 分", "D 和 I 相差 5 分",
      ]);
      const first = sections[0];
      expect(first.id).toBe("questionnaire-results");
      expect(first.querySelectorAll("ul > li")).toHaveLength(4);
      expect(first.querySelectorAll("figure[data-disc-example='tied-d-i'] svg")).toHaveLength(1);
      expect(first.querySelectorAll("details, aside, dl")).toHaveLength(0);
      expect(Array.from(first.querySelectorAll("a"), a => a.getAttribute("href"))).toEqual([
        "#disc-steps", "#questionnaire-reading-scope", "#disc-directions", "/zh/reports/samples/disc?version=2",
      ]);
    } else {
      expect(anchors).toHaveLength(15);
      expect(Array.from(anchors,a=>a.getAttribute("href"))).toEqual(Array.from(root.querySelectorAll("[data-assessment-slot]"),s=>"#"+s.id));
      const panels = [...root.querySelectorAll("#questionnaire-purpose [data-reading-comparison] article")];
      expect(panels.map(panel => [...panel.querySelectorAll("strong")].map(n => n.textContent))).toEqual([
        ["83.3", "63.3", "46.7", "60.0"], ["83.3", "78.3", "46.7", "60.0"],
      ]);
      expect(panels.map(panel => panel.querySelector("footer")?.textContent)).toEqual(locale === "en"
        ? ["Gap between D and I · 20 points", "Gap between D and I · 5 points"]
        : ["D 和 I 相差 20 分", "D 和 I 相差 5 分"]);
      const max = locale==="en" ? 34 : 20;
      for (const a of anchors) {
        expect(a.textContent?.trim()).toBeTruthy();
        expect(a.textContent!.length).toBeLessThanOrEqual(max);
        expect(root.querySelector(a.getAttribute("href") + " h2")?.textContent).toBeTruthy();
      }
    }
    for (const id of Object.keys(samples)) expect(root.querySelector(`a[href="/${locale}/tests/explore/disc/results/${id}"]`)).not.toBeNull();
    expect(root.querySelectorAll(`a[href^="/${locale}/articles/disc-"]`)).toHaveLength(4);
    expect(root.querySelectorAll(`[data-flagship-portrait] a[href^="/${locale}/tests/explore/global-history-quiz/results/"][href*="#e"]`)).toHaveLength(8);
    for (const [slot, minimum] of [["01",4],["04",3],["05",12],["07",3],["08",8],["11",1],["12",4]]) {
      expect(root.querySelectorAll(`[data-assessment-slot="${slot}"] svg`).length).toBeGreaterThanOrEqual(Number(minimum));
    }
    const schema = JSON.parse(root.querySelector("#questionnaire-faq")!.textContent!);
    expect(schema.mainEntity).toHaveLength(copy.faq.length);
    expect(root.querySelectorAll('[data-assessment-slot="15"] details[open]')).toHaveLength(2);
    expect(root.querySelectorAll('[data-assessment-slot="15"] details a')).toHaveLength(8);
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
