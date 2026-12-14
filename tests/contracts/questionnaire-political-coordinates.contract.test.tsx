import { describe, it, expect } from "vitest";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import {
  scorePoliticalCoordinatesQuestionnaire as score,
  nicknameIndex,
  isPoliticalCoordinatesConfigurationValid,
} from "@/lib/questionnaires/politicalCoordinates";
import { isQuestionnaireConfigurationValid, scoreQuestionnaire } from "@/lib/questionnaires/scoring";
import type { Questionnaire } from "@/lib/questionnaires/types";
const quiz = bank as Questionnaire;
const signs = [
  1, -1, -1, 1, 1, 1, -1, -1, -1, 1, 1, -1, -1, 1, 1, -1, 1, 1, -1, -1, -1, 1, 1, -1, -1, 1, 1, -1, -1, 1, 1, 1, -1,
  -1, 1, -1,
];
const ids = ["a2", "a1", "neutral", "b1", "b2"];
function answers(x: number, y: number) {
  return Object.fromEntries(
    bank.questions.map(({ id }, i) => {
      const v = i % 2 ? y : x,
        n = Math.max(0, Math.min(2, Math.abs(v) - 2 * Math.floor(i / 2))) * Math.sign(v);
      return [id, ids[2 - n * signs[i]]];
    }),
  );
}
describe("Political coordinates v23", () => {
  it("accepts the signed five-choice form and rejects legacy or altered keys", () => {
    expect(isQuestionnaireConfigurationValid(quiz)).toBe(true);
    expect(scoreQuestionnaire(quiz, answers(2, 4))).toMatchObject({
      status: "complete",
      nicknameIndex: 1,
      politicalCoordinateProfileIds: ["right-liberal"],
    });
    for (const k of ["na", "right", "", true, 0, null]) expect(score(quiz, { POL_001: k }).status).toBe("invalid");
    expect(score(quiz, {}).status).toBe("incomplete");
    expect(score(quiz, { ...answers(0, 0), other: "neutral" }).status).toBe("invalid");
    const changed = structuredClone(quiz);
    changed.questions[2].options[0].score = 2;
    expect(isPoliticalCoordinatesConfigurationValid(changed)).toBe(false);
    expect(score(changed, answers(3, 4)).status).toBe("unavailable");
  });
  it("checks every integer point, all quadrants, cardinal boundaries, all 32 names and the tie", () => {
    const seen = new Set<number>();
    for (let x = -36; x <= 36; x++)
      for (let y = -36; y <= 36; y++) {
        const result = score(quiz, answers(x, y));
        if (result.status !== "complete") throw Error("Invalid form");
        const { economic, social } = result.politicalCoordinates;
        const m = Math.max(Math.abs(x), Math.abs(y)),
          n = Math.min(Math.abs(x), Math.abs(y));
        const dir =
          m >= 2 * n
            ? m === Math.abs(x)
              ? x > 0
                ? 2
                : 6
              : y > 0
                ? 0
                : 4
            : x > 0
              ? y > 0
                ? 1
                : 3
              : y > 0
                ? 7
                : 5;
        const expected = m ? dir * 4 + [3, 8, 16, 36].findIndex((max) => m <= max) : -1;
        if (
          economic.difference !== x ||
          social.difference !== y ||
          result.nicknameIndex !== expected ||
          result.politicalCoordinateProfileIds.length !== Number(!!(x * y))
        )
          throw Error([x, y].join(","));
        seen.add(expected);
      }
    expect(seen.size).toBe(33);
    expect([nicknameIndex(2, 4), nicknameIndex(2, 3), nicknameIndex(4, 2)]).toEqual([1, 4, 9]);
  });
});
