import { describe, expect, it } from "vitest";
import { chapters, faq } from "@/content/tests/flagship/eq60/zh";
import { validateEqLanding } from "@/lib/tests/flagshipValidation";

describe("EQ60 Simplified Chinese landing", () => {
  it("checks all 13 slots, fixed public scores and complete FAQ", () => {
    expect(() => validateEqLanding(chapters, faq)).not.toThrow();
    expect(() => validateEqLanding(chapters, faq.slice(1))).toThrow();
  });
  it.each([
    "timeline",
    "keyBalance",
    "reportLayers",
    "pairedReading",
    "portraits",
    "scorePaths",
    "evidenceIntervals",
    "referenceScale",
    "table",
    "guidance",
    "trust",
  ])("requires %s", (type) => {
    const damaged = chapters.map((c) => ({ ...c, blocks: c.blocks.filter((b) => b.type !== type) }));
    expect(() => validateEqLanding(damaged, faq)).toThrow();
  });
  it("pairs each observation with a question and keeps the four original self-check links", () => {
    const [wall, checks] = chapters[5].blocks;
    expect(wall.items).toHaveLength(8);
    for (const person of wall.items) {
      expect(person.displayName.length).toBeGreaterThanOrEqual(2);
      expect(person.displayName.length).toBeLessThanOrEqual(5);
      expect(person.reflection).toMatch(/？$/);
      expect((person.activity + person.reflection).length).toBeGreaterThanOrEqual(55);
      expect((person.activity + person.reflection).length).toBeLessThanOrEqual(75);
    }
    expect(checks.items.map(item => item.link.href)).toEqual([
      "#trio-exploration", "#trio-insight", "/zh/articles/emotional-awareness-regulation-and-relationship-practice", "#eq-application",
    ]);
    const changed = JSON.parse(JSON.stringify(chapters));
    changed[5].blocks[0].items[2].interest = "情绪觉察";
    expect(() => validateEqLanding(changed, faq)).toThrow(/EQ story/);
  });
  it("rejects drift from the public example", () => {
    const changed = JSON.parse(JSON.stringify(chapters));
    changed[0].blocks[0].axes[0].score = 110;
    expect(() => validateEqLanding(changed, faq)).toThrow(/EQ sample/);
  });
});
