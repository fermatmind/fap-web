import { describe, expect, it } from "vitest";
import { alignmentSamples } from "@/lib/entertainment/flagship/alignment-config";
import { scoreArchetypeQuestionnaire } from "@/lib/questionnaires/scoring";
import type { Questionnaire } from "@/lib/questionnaires/types";
import animal from "@/lib/questionnaires/data/spirit-animal.json";
import aura from "@/lib/questionnaires/data/aura-color.json";
import alignment from "@/lib/questionnaires/data/moral-alignment.json";

describe("Landing sample answer witnesses", () => {
  it.each([
    [animal, "ACCBDCAADBCAABBBCD", ["wolf", "owl"], 4],
    [aura, "ABDBBADAAACABAADCAABB", ["red", "violet"], 5],
  ] as const)("reproduces both leaders for $slug", (source, options, ids, count) => {
    const quiz = source as Questionnaire;
    const result = scoreArchetypeQuestionnaire(quiz, Object.fromEntries(
      quiz.questions.map((q, i) => [q.id, options[i]]),
    ));
    if (result.status !== "complete") throw new Error(quiz.slug);
    expect(new Set(result.profileIds)).toEqual(new Set(ids));
    for (const id of ids) expect(result.counts[id]).toBe(count);
  });

  it("highlights only the cells supported by the two axes", () => {
    const samples = alignmentSamples(alignment as Questionnaire, "en", "en");
    expect(samples.map(s => s.cells.filter(c => c.matched).map(c => c.id))).toEqual([
      ["true-neutral"],
      ["lawful-good", "neutral-good"],
      ["neutral-good", "chaotic-good", "true-neutral", "chaotic-neutral"],
    ]);
  });
});
