import { existsSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import {
  pilots,
  pilot,
  formats,
} from "@/components/entertainment/landing/foundation/modes";
import { contentFor } from "@/components/entertainment/landing/foundation/content";
import {
  quizInfo,
  activityPlan,
} from "@/components/entertainment/landing/foundation/Representative";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { validate } from "@/components/entertainment/landing/foundation/plan";
import { canResumeChoice } from "@/components/entertainment/landing/firstChoice";
afterEach(() => { vi.unstubAllEnvs(); });
it("registers each example only in the selected locale", () => {
  expect(new Set(Object.values(pilots).map(([kind]) => kind))).toEqual(
    new Set(Object.keys(formats)),
  );
  for (const [slug] of Object.entries(pilots)) {
    expect(pilot(slug, "en")).toBeUndefined();
    expect(pilot(slug, "zh-TW")).toBeUndefined();
    expect(contentFor(slug, "zh").samples).toHaveLength(3);
    const content = contentFor(slug, "zh");
    expect(content.steps).toHaveLength(3);
    expect(content.topics).toHaveLength(4);
    expect(content.reading).toHaveLength(3);
    expect(content.highlight).not.toBe(content.prompt);
    expect(existsSync("public" + content.cover)).toBe(true);
  }
  expect(pilot("__proto__", "zh")).toBeUndefined();
  expect(pilot("seven-sins-virtues-test", "zh")).toBeUndefined();
});
for (const [slug, [kind, count]] of Object.entries(pilots)) {
  if (!formats[kind]) continue;
  it(
    slug + " validates the public projection without leaking scoring keys",
    async () => {
      const quiz = await loadQuestionnaire(slug);
      if (!quiz) throw Error(slug);
      expect(quiz.questions).toHaveLength(count);
      vi.stubEnv("NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW","1");
      expect(canResumeChoice(slug, "zh")).toBe(true);
      const page = activityPlan(quizInfo(quiz));
      validate(page);
      expect(() => validate({ ...page, atlas: undefined })).toThrow();
      const first = page.entry.questions[0];
      expect(first.options.map((o: { code: string }) => o.code)).toEqual(
        quiz.questions[0].options.map((o) => o.id),
      );
      expect(JSON.stringify(first)).not.toMatch(
        /correctOptionId|directionId|explanation/,
      );
      if (kind === "palette") {
        first.options[0].colors = [];
        expect(() => validate(page)).toThrow();
      }
      first.options.pop();
      expect(() => validate(page)).toThrow();
    },
  );
}
