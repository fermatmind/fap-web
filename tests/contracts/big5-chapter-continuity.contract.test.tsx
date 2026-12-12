import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { Big5FlagshipLanding, big5Localized } from "@/components/tests/flagship/Big5FlagshipLanding";
import { editions } from "@/content/tests/flagship/big5";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe.each(["zh", "en", "zh-TW"] as const)("Big Five chapter continuity in %s", locale => {
  const Landing = locale === "zh" ? Big5FlagshipLanding : big5Localized[locale];
  const { slots, modelDiagram } = editions[locale];
  const primaryCta = {
    href: "/" + locale + "/tests/big-five-personality-test-ocean-model/take?form=big5_90",
    label: "Start", unavailableLabel: "Unavailable", eventProperties: {},
  };
  const doc = new DOMParser().parseFromString(
    renderToStaticMarkup(<Landing primaryCta={primaryCta} faqAllowed />), "text/html",
  );

  it("connects the sourced timeline and both boundaries to scoring", () => {
    const section = doc.querySelector("#why-choose")!;
    const sources = [...section.querySelectorAll("[data-evidence-timeline] li a")];
    expect(sources.map(link => link.getAttribute("href"))).toEqual(slots[2].nodes.map(node => node.source.href));
    expect(sources).toHaveLength(6);
    for (const part of [slots[2].measures, slots[2].limits, slots[2].design]) {
      expect(section.textContent).toContain(part.text);
    }
    expect(section.querySelector('a[href="#big5-scoring"]')?.textContent).toContain(slots[2].scoring.label);
  });

  it("follows the selected trait to its own six facets and matching examples", () => {
    const levels = doc.querySelectorAll("#big5-model figure ol li");
    expect(levels).toHaveLength(3);
    const groups = slots[3].groups;
    const labels = (el: Element, selector: string) =>
      [...el.querySelectorAll(selector)].map(node => node.textContent);
    // Independently check membership before using the shared guide as the diagram oracle.
    const axes = ["O", "C", "E", "A", "N"];
    expect(groups.map(group => group.title.split(" ")[0])).toEqual(axes);
    groups.forEach((group, index) => {
      const codes = [1, 2, 3, 4, 5, 6].map(n => axes[index] + n);
      expect(group.rows.map(row => row.id).sort()).toEqual(codes);
      for (const row of group.rows) expect(row.label.split(" ")[0]).toBe(row.id);
    });
    expect(labels(levels[0], "span")).toEqual(groups.map(group => group.title));
    const trait = groups.find(group => group.rows.some(row => row.id === "E2"))!;
    expect(labels(levels[0], '[data-selected="true"]')).toEqual([trait.title]);
    expect(labels(levels[1], "span")).toEqual(trait.rows.map(row => row.label));
    const selected = ["E2", "E5"].map(id => trait.rows.find(row => row.id === id)!.label);
    expect(labels(levels[1], '[data-selected="true"]')).toEqual(selected);
    expect(labels(levels[2], "div")).toEqual([
      selected[0] + modelDiagram.company, selected[1] + modelDiagram.adventure,
    ]);
    expect(doc.querySelector("#big5-model figcaption")?.textContent).toBe(modelDiagram.caption);
    expect(doc.querySelector('#big5-model a[href="#trio-insight"]')).not.toBeNull();
  });
});
