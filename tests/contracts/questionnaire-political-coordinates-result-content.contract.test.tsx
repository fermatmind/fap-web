import { it, expect } from "vitest";
import { createHash } from "node:crypto";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import profiles from "@/lib/questionnaires/data/coordinateProfiles.json";
import { politicalCoordinatesResultProfile } from "@/lib/questionnaires/result-content/political-coordinates";
const hash = (object: unknown) => createHash("sha256").update(JSON.stringify(object)).digest("hex");
it("binds signed questions and three-language profiles to the published form", () => {
  expect(hash(bank.questions)).toBe(bank.source.itemBankSha256);
  expect(hash([bank.profiles, profiles])).toBe(bank.source.resultContentSha256);
});
for (const l of ["en", "zh", "zh-TW"] as const)
  it("preserves the six topics and geometric guides " + l, () => {
    const { names, units, cases } = profiles[l];
    expect(new Set(names.map((row) => row[0])).size).toBe(32);
    expect(cases).toHaveLength(32);
    expect(units).toHaveLength(6);
    const numbers = new Set<number>();
    units.forEach(([, items], j) => {
      expect(items).toHaveLength(6);
      for (const n of items as number[]) {
        expect(n % 2).toBe(j < 3 ? 1 : 0);
        numbers.add(n);
      }
    });
    expect(numbers.size).toBe(36);
    for (const p of bank.profiles) {
      const view = politicalCoordinatesResultProfile(p);
      expect(view.sections[0].paragraphs).toHaveLength(2);
      expect(JSON.stringify(view)).not.toMatch(/\bNA\b|原始次数|原始次數/);
      expect(p.scoreReading[l]).toContain("−36");
      expect(p.sections[2].paragraphs[0][l]).toContain("17–36");
    }
  });
