import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  consumeMbtiAnswer,
  mbtiFirst,
  stageMbtiAnswer,
} from "@/lib/quiz/mbtiFirst";
import type { QuizQuestion } from "@/lib/quiz/types";

describe("MBTI first-answer handoff", () => {
  beforeEach(() => sessionStorage.clear());
  for (const lang of ["zh", "zh-TW", "en"] as const) {
    for (const form of ["mbti_93", "mbti_144"] as const) {
      const first = mbtiFirst[lang];
      const delivered: QuizQuestion = {
        id: first.id,
        title: first.text,
        options: first.options.map((o) => ({ id: o.code, text: o.text })),
      };
      const questions: QuizQuestion[] = Array(
        form === "mbti_93" ? 93 : 144,
      ).fill(delivered);
      const consume = (items = questions, busy = false, anon = "a") =>
        consumeMbtiAnswer(anon, items, busy, form, lang);
      it(
        lang +
          " " +
          form +
          " consumes only once and only for the matching form and language",
        () => {
          stageMbtiAnswer("a", "B", form, lang);
          expect(
            consumeMbtiAnswer(
              "a",
              questions,
              false,
              form === "mbti_93" ? "mbti_144" : "mbti_93",
              lang,
            ),
          ).toBeUndefined();
          expect(
            consumeMbtiAnswer(
              "a",
              questions,
              false,
              form,
              lang === "en" ? "zh" : "en",
            ),
          ).toBeUndefined();
          expect(consume()).toBe("B");
          expect(consume()).toBeUndefined();
        },
      );
      it(
        lang + " " + form + " leaves a draft or a different bank alone",
        () => {
          for (const check of [
            () => consume(questions, true),
            () => consume(questions, false, "b"),
            () => consume(questions.slice(1)),
            () =>
              consume([
                { ...delivered, title: "changed" },
                ...questions.slice(1),
              ]),
            () =>
              consume([
                { ...delivered, options: [...delivered.options].reverse() },
                ...questions.slice(1),
              ]),
          ]) {
            stageMbtiAnswer("a", "A", form, lang);
            expect(check()).toBeUndefined();
            expect(consume()).toBeUndefined();
          }
        },
      );
    }
  }
  it("expires after two minutes", () => {
    const f = mbtiFirst.en;
    const questions = Array(144).fill({
      id: f.id,
      title: f.text,
      options: f.options.map((o) => ({ id: o.code, text: o.text })),
    });
    vi.useFakeTimers();
    try {
      stageMbtiAnswer("a", "E", "mbti_144", "en");
      vi.advanceTimersByTime(120000);
      expect(
        consumeMbtiAnswer("a", questions, false, "mbti_144", "en"),
      ).toBeUndefined();
    } finally {
      vi.useRealTimers();
    }
  });
});
