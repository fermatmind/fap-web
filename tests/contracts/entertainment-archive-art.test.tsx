import { readFileSync, readdirSync } from "node:fs";
import { expect, it } from "vitest";
import { connectionCheckInCategories, recordConnectionCheckIn21 } from "@/lib/questionnaires/connectionCheckIn21";
import connection from "@/lib/questionnaires/data/connection-belonging-check-in.json";
import { recordSupportReflection18, supportReflectionCategories } from "@/lib/questionnaires/supportReflection18";
import support from "@/lib/questionnaires/data/considering-support-reflection.json";
import coping from "@/lib/questionnaires/data/coping-rhythm-test.json";
import { scoreMiniCopingQuestionnaire } from "@/lib/questionnaires/miniCoping";
import meaning from "@/lib/questionnaires/data/connection-meaning-reflection.json";
import competency from "@/lib/questionnaires/data/competency-test.json";
import { scoreArchetypeQuestionnaire, scoreLikertQuestionnaire } from "@/lib/questionnaires/basicScoring";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { scoreCompassQuestionnaire } from "@/lib/questionnaires/compass";
import compass from "@/lib/questionnaires/data/arabic-personality-compass.json";
import { scoreAfqt32 } from "@/lib/questionnaires/afqt32";
import afqt from "@/lib/questionnaires/data/asvab-practice-test.json";
import { scoreTechnical30 } from "@/lib/questionnaires/technical30";
import technical from "@/lib/questionnaires/data/asvab-science-mechanical-practice-test.json";
import bending from "@/lib/questionnaires/data/avatar-bender-quiz.json";
import { caregiverContextCategories, recordCaregiverContext20 } from "@/lib/questionnaires/caregiverContext20";
import caregiver from "@/lib/questionnaires/data/child-focus-activity-observations.json";
import { communicationRoutinesCategories, recordCommunicationRoutines20 } from "@/lib/questionnaires/communicationRoutines20";
import routines from "@/lib/questionnaires/data/communication-routines-context.json";
import { careFeelingsCategories, recordCareFeelings20 } from "@/lib/questionnaires/careFeelings20";
import care from "@/lib/questionnaires/data/care-feelings-reflection.json";
import { scorePracticeQuestionnaire } from "@/lib/questionnaires/practice";
import service from "@/lib/questionnaires/data/customer-service-aptitude.json";
import ethics from "@/lib/questionnaires/data/digital-ethics-citizenship.json";
import excel from "@/lib/questionnaires/data/excel-skills.json";
import cyber from "@/lib/questionnaires/data/cybersecurity-awareness.json";
import { scoreCbiQuestionnaire } from "@/lib/questionnaires/cbi";
import cbi from "@/lib/questionnaires/data/burnout-risk.json";
import delulu from "@/lib/questionnaires/data/delulu-test.json";
import decades from "@/lib/questionnaires/data/decade-aesthetic-test.json";
import zine from "@/lib/questionnaires/data/ginny-and-georgia-character-quiz.json";
import family from "@/lib/questionnaires/data/found-family-role-test.json";
import ocean from "@/lib/questionnaires/data/big-fish-energy-test.json";
import camp from "@/lib/questionnaires/data/apocalypse-survival-type-test.json";
import { nativeRoute } from "@/components/entertainment/landing/foundation/Native";
import { attachArchiveArt } from "@/components/entertainment/landing/foundation/archiveArt";
import galleries from "@/components/entertainment/landing/foundation/copy/archiveArt.json";
import prompts from "@/components/entertainment/landing/foundation/copy/archivePrompts.json";
import { archiveLandingEnabled } from "@/components/entertainment/landing/foundation/archiveScope";

it.each(Object.entries(galleries))(
  "binds %s artwork to shared files and localized cards",
  async (slug, config) => {
    const ids = Object.keys(config.atlas);
    expect(Object.hasOwn(prompts, slug)).toBe(true);
    const dir = "public/images/entertainment/" + slug + "/shared/";
    expect(readdirSync(dir).sort()).toEqual(
      Object.keys(config.images)
        .filter((k) => k !== "directory-cover")
        .sort(),
    );
    for (const lang of ["zh", "zh-TW", "en"] as const) {
      const { page, deck } = (await nativeRoute(slug, lang))!.props;
      expect(page.assets?.answers).toBeUndefined();
      expect(page.assets?.closing).toBeUndefined();
      const paths = new Set<string>();
      function check(
        art: { type: string; src: string; alt: string },
        key: string,
      ) {
        const file =
          key === "directory-cover"
            ? "/images/test-covers/" + slug + ".webp"
            : dir.slice(6) + key;
        expect(art).toMatchObject({
          type: "image",
          src: file,
          alt: (config.images as Record<string, Record<string, string>>)[key][
            lang
          ],
        });
        expect(readFileSync("public" + file).toString("ascii", 8, 12)).toBe(
          "WEBP",
        );
        paths.add(file);
      }
      expect(deck.props.illustrated).toBe(true);
      expect(deck.props.items).toHaveLength(4);
      for (let i = 0; i < 4; i++) {
        const item = deck.props.items[i];
        expect([item.label, item.title, item.text]).toEqual(
          deck.props.samples[i],
        );
        check(item.art, config.samples[i]);
      }
      expect(paths.size).toBe(4);
      for (let i = 0; i < 3; i++)
        check(page.benefits.features[i].art, config.benefits[i]);
      expect(page.atlas.rows).toHaveLength(ids.length);
      for (const { cells } of page.atlas.rows) {
        const id = cells.at(-1).href.split("/").pop();
        check(cells[0].art, (config.atlas as Record<string, string>)[id]);
      }
      if ("charts" in config) {
        const bar = page.assets.method;
        expect(bar).toEqual(config.charts[lang]);
        const counts = bar.rows.map((row: [string, number]) => row[1]);
        const bank = [camp, compass, bending, ocean, decades, delulu, family, zine].find((q) => q.slug === slug);
        const practice = [service, cyber, ethics, excel].find((q) => q.slug === slug);
        if (practice) {
          const quiz = practice as Questionnaire;
          expect(ids).toEqual(quiz.profiles.map((p) => p.id));
          expect(counts).toHaveLength(quiz.directions.length);
          expect(bar.unit).toBe(` / ${bar.max}`);
          const answers: Record<string, string> = {};
          quiz.directions.forEach((d, i) => {
            const questions = quiz.questions.filter((q) => q.options[0].directionId === d.id);
            expect(questions).toHaveLength(bar.max);
            questions.forEach((q, j) => {
              answers[q.id] = j < counts[i]
                ? q.correctOptionId!
                : q.options.find((o) => o.id !== q.correctOptionId)!.id;
            });
          });
          expect(scorePracticeQuestionnaire(quiz, {}).status).toBe("incomplete");
          const result = scorePracticeQuestionnaire(quiz, answers);
          if (result.status !== "complete") throw new Error(slug);
          expect(result.practice.items).toHaveLength(quiz.questions.length);
          expect(result.practice.total).toBe(quiz.questions.length);
          expect(result.practice.correct).toBe(counts.reduce((a: number, b: number) => a + b, 0));
          quiz.directions.forEach((d, i) => {
            expect(result.practice.sections[d.id]).toEqual({ correct: counts[i], total: bar.max });
          });
        } else if (bank) {
          expect(ids).toEqual(bank.profiles.map((p) => p.id));
          expect(counts).toHaveLength(bank.directions.length);
          for (const direction of bank.directions) {
            const appearances = bank.questions.filter((q) =>
              q.options.some((o) => o.directionId === direction.id),
            ).length;
            expect(bar.max).toBe(appearances);
            expect(appearances).toBe(direction.comparisons);
          }
          for (const position of bank.questions[0].options.keys()) {
            const answers = Object.fromEntries(
              bank.questions.map((q) => [q.id, q.options[position].id]),
            );
            const result =
              slug === compass.slug
                ? scoreCompassQuestionnaire(bank as Questionnaire, answers)
                : scoreArchetypeQuestionnaire(bank as Questionnaire, answers);
            if (result.status !== "complete") throw Error(result.status);
            if ("compassProfileIds" in result) {
              expect(result.compassProfileIds).toEqual(compass.directions.map((d) => d.id));
              expect(Object.values(result.neighbours)).toEqual([null, null, null, null]);
            } else {
              expect(result.profileIds).toEqual(ids);
            }
            expect(counts).toEqual(
              bank.directions.map((d) => result.counts[d.id]),
            );
            expect(counts.reduce((a: number, b: number) => a + b, 0)).toBe(
              bank.questions.length,
            );
          }
        } else if (slug === coping.slug) {
          expect(ids).toEqual(coping.profiles.map((p) => p.id));
          expect(bar.max).toBe(6);
          expect(bar.unit).toBe(lang === "en" ? " / 6" : " 次");
          for (const choice of ["A", "B"]) {
            const answers = Object.fromEntries(
              coping.questions.map(({ id }) => [id, choice]),
            );
            const result = scoreMiniCopingQuestionnaire(coping, answers);
            if (result.status !== "complete") throw Error(result.status);
            expect(result.interactionPairs.map((pair) => pair.profileId)).toEqual(ids);
            for (const [i, pair] of result.interactionPairs.entries()) {
              const poles = coping.profiles[i].directionIds;
              expect(pair.leaders).toEqual([...poles].sort());
              expect(poles.map((id) => pair.counts[id])).toEqual([3, 3]);
              if (i === 0) expect(counts).toEqual(poles.map((id) => pair.counts[id]));
            }
          }
        } else if (slug === support.slug) {
          expect(ids).toEqual(support.profiles.map((p) => p.id));
          expect(bar.max).toBe(4);
          expect(bar.unit).toBe({ zh: " 条", "zh-TW": " 則", en: " / 4" }[lang]);
          const choices = [
            "not-now", "partly", "fits", "unsure",
            "partly", "partly", "fits", "na",
            "unsure", "na", "withheld", "na", "unsure",
            "not-now", "partly", "fits", "withheld", "fits",
          ];
          const result = recordSupportReflection18(
            support as Questionnaire,
            Object.fromEntries(support.questions.map(({ id }, i) => [id, choices[i]])),
          );
          if (result.status !== "complete") throw Error(result.status);
          expect(result.records[0].id).toBe("concerns-carried");
          expect(counts).toEqual(
            supportReflectionCategories.map(({ id }) => result.records[0].counts[id]),
          );
          expect(result.records.map((r) => Object.values(r.counts).reduce((a, b) => a + b))).toEqual([4, 4, 5, 5]);
          expect(result.records[2].counts).toMatchObject({ unsure: 2, na: 2, withheld: 1 });
        } else if (slug === competency.slug || slug === meaning.slug) {
          const quiz = slug === competency.slug ? competency : meaning;
          expect(ids).toEqual(quiz.profiles.map((p) => p.id));
          expect(bar.max).toBe(5);
          expect(bar.unit).toBe(" / 5");
          const values = slug === meaning.slug
            ? [2, 3, 5, 4, 4, 3, 2, 3, 2, 4, 4, 5, 3, 3, 2]
            : [
              3, 4, 3, 2, 4, 3,
              2, 3, 2, 3, 2, 3,
              3, 4, 3, 4, 3, 4,
              5, 4, 4, 4, 4, 4,
              2, 3, 3, 3, 3, 3,
              3, 4, 4, 4, 4, 4,
            ];
          const score = (omit = -1) => {
            const answers = Object.fromEntries(
              quiz.questions.map(({ id }, i) => [
                id, i === omit ? "na" : String(values[i]),
              ]),
            );
            const result = scoreLikertQuestionnaire(quiz as Questionnaire, answers);
            if (result.status !== "complete") throw Error(result.status);
            return quiz.directions.map(({ id }) => result.facets[id]);
          };
          const example = score();
          expect(example.map((f) => f.sum)).toEqual(
            slug === competency.slug ? [19, 15, 21, 25, 17, 23] : [10, 11, 7, 13, 8],
          );
          expect(example.every((f) => f.rated === (slug === competency.slug ? 6 : 3))).toBe(true);
          expect(counts).toEqual(example.map((f) => f.mean));
          const partial = score(values.length - 1);
          expect(partial.slice(0, -1)).toEqual(example.slice(0, -1));
          expect(partial.at(-1)).toMatchObject({ rated: slug === competency.slug ? 5 : 2, mean: null });
        } else if ([care.slug, caregiver.slug, routines.slug, connection.slug].includes(slug)) {
          const [quiz, recordAnswers, categories, firstTheme] =
            slug === connection.slug
              ? [connection, recordConnectionCheckIn21, connectionCheckInCategories, "felt-distance"] as const
              : slug === routines.slug
                ? [routines, recordCommunicationRoutines20, communicationRoutinesCategories, "joining-an-exchange"] as const
                : slug === caregiver.slug
                  ? [caregiver, recordCaregiverContext20, caregiverContextCategories, "shared-activity-attention"] as const
                  : [care, recordCareFeelings20, careFeelingsCategories, "remembered-emotional-attention"] as const;
          const pattern = slug === connection.slug
            ? ["0", "2", "3", "3", "1", "4", "na"]
            : slug === routines.slug
              ? ["0", "2", "3", "na"]
              : ["0", "2", "3", "3", "na"];
          const size = pattern.length;
          expect(ids).toEqual(quiz.profiles.map((p) => p.id));
          expect(bar.max).toBe(size);
          expect(bar.unit).toBe({ zh: " 条", "zh-TW": " 則", en: " / " + size }[lang]);
          const answers = Object.fromEntries(
            quiz.questions.map(({ id }, i) => [
              id,
              Math.floor(i / size) === 2 ? "na" : pattern[i % size],
            ]),
          );
          const result = recordAnswers(quiz as Questionnaire, answers);
          if (result.status !== "complete") throw Error(result.status);
          expect(result.records[0].id).toBe(firstTheme);
          expect(counts).toEqual(
            categories.map(({ id }) => result.records[0].counts[id]),
          );
          for (const record of result.records) {
            expect(Object.values(record.counts).reduce((a, b) => a + b)).toBe(size);
          }
          expect(result.records[2].counts.na).toBe(size);
        } else if (slug === cbi.slug) {
          expect(ids).toEqual(["personal", "work"]);
          expect(bar.max).toBe(100);
          const score = (personal: number[], work: number[]) => {
            const answers = Object.fromEntries(
              cbi.questions.map(({ id }) => {
                const group = id.startsWith("CBI_P_") ? personal : work;
                return [id, String(group[Number(id.slice(-2)) - 1] ?? "na")];
              }),
            );
            const result = scoreCbiQuestionnaire(cbi as Questionnaire, answers);
            if (result.status !== "complete") throw Error(result.status);
            return result.cbiDomains;
          };
          const example = score(
            [100, 75, 50, 75, 25, 75],
            [75, 50, 25, 100, 75, 0, 100],
          );
          expect(example.personal).toMatchObject({ sum: 400, rated: 6 });
          expect(example.work).toMatchObject({ sum: 325, rated: 7 });
          expect(counts).toEqual(
            [example.personal, example.work].map(({ mean }) =>
              Number(mean?.toFixed(2)),
            ),
          );
          const partial = score([0, 25, 50], [0, 0, 0, 0]);
          expect(partial.personal.mean).toBe(25);
          expect(partial.work.mean).toBe(0);
          const missing = score([0, 25], [0, 0, 0]);
          expect(missing.personal.mean).toBeNull();
          expect(missing.work.mean).toBeNull();
        } else if (slug === afqt.slug || slug === technical.slug) {
          const bank = slug === afqt.slug ? afqt : technical;
          const size = slug === afqt.slug ? 8 : 6;
          const parts = "afqt32" in bank ? bank.afqt32 : bank.technical30;
          expect(ids).toEqual(bank.profiles.map((p) => p.id));
          const sections = parts.sections.map(({ id }) => ({
            id,
            reason: "finished",
            elapsedMs: 0,
          }));
          const answers = Object.fromEntries(
            bank.questions.map(({ id, correctOptionId, options }, i) => [
              id,
              i % size < size / 2
                ? correctOptionId
                : i % size < size / 2 + 2
                  ? options.find((o) => o.id !== correctOptionId)!.id
                  : "skip",
            ]),
          );
          const attempt = { mode: "study", sections, answers };
          const scored =
            slug === afqt.slug
              ? scoreAfqt32(bank, attempt)
              : scoreTechnical30(bank, attempt);
          if (scored.status !== "complete") throw Error(scored.status);
          const { correct, wrong, unanswered, total } = scored.result.overall;
          expect(counts).toEqual([correct, wrong, unanswered]);
          expect(correct + wrong + unanswered).toBe(bank.questions.length);
          expect(bar.max).toBe(total);
          for (const part of scored.result.parts) {
            expect(part).toMatchObject({
              correct: size / 2,
              wrong: 2,
              unanswered: size / 2 - 2,
              total: size,
            });
          }
        } else {
          expect(["leadership-style", "ai-literacy"]).toContain(slug);
          expect(counts.reduce((a: number, b: number) => a + b, 0)).toBe(
            slug === "leadership-style" ? 24 : 16,
          );
          expect(bar.max).toBe(slug === "leadership-style" ? 24 : 5);
        }
      }
    }
  },
  60000,
);
it("rejects missing, unrelated or ambiguous assets and preserves unconfigured pages", async () => {
  const { page, deck } = (await nativeRoute("self-esteem", "zh"))!.props;
  const before = JSON.stringify(page);
  const raw = galleries.beachcomber;
  for (const override of [
    { answers: [] },
    { closing: true },
    { samples: Array(4).fill("sample-1.webp") },
    { atlas: { wrong: "sample-1.webp" } },
    { images: {} },
    { images: { "sample-1.webp": { zh: "a" } } },
  ]) {
    expect(() =>
      attachArchiveArt(page, deck.props.samples, [], { ...raw, ...override }),
    ).toThrow();
  }
  // This route now has artwork. Exercise both the configured ID guard
  // and the missing-entry fallback in a synchronous, reversible fixture.
  const slug = "self-esteem";
  const saved = galleries[slug];
  expect(archiveLandingEnabled(slug, "zh")).toBe(true);
  expect(() => attachArchiveArt(page, deck.props.samples, [])).toThrow(
    "Unknown archive result ID",
  );
  try {
    expect(Reflect.deleteProperty(galleries, slug)).toBe(true);
    expect(Object.hasOwn(galleries, slug)).toBe(false);
    expect(attachArchiveArt(page, deck.props.samples, [])).toBeUndefined();
  } finally {
    galleries[slug] = saved;
  }
  expect(galleries[slug]).toBe(saved);
  for (const [slug, lang] of [
    ["self-esteem", "ja"],
    ["spirit-animal", "zh"],
    ["seven-sins-virtues-test", "en"],
    ["mental-age", "zh-TW"],
  ]) {
    expect(archiveLandingEnabled(slug, lang)).toBe(false);
    expect(
      attachArchiveArt({ ...page, slug, lang }, [], [], raw),
    ).toBeUndefined();
  }
  expect(JSON.stringify(page)).toBe(before);
});
it("can bind a shared benefit on every archive route without changing its text", async () => {
  expect(Object.keys(prompts)).toHaveLength(250);
  for (const slug of Object.keys(prompts)) {
    for (const lang of ["zh", "zh-TW", "en"] as const) {
      const { page, deck } = (await nativeRoute(slug, lang))!.props;
      const labels = { zh: "封面", "zh-TW": "封面", en: "Cover" };
      const before = { ...page.benefits.features[0] };
      attachArchiveArt(page, deck.props.samples, [], {
        images: { "directory-cover": labels },
        benefits: ["directory-cover", null, null],
      });
      expect(page.benefits.features[0]).toEqual({
        ...before,
        art: {
          type: "image",
          src: "/images/test-covers/" + slug + ".webp",
          alt: labels[lang],
        },
      });
    }
  }
}, 120000);

it("maps all eight compass pairs to the perpendicular neighbour even when the opposite ranks second", () => {
  for (const { id, directionIds } of compass.profiles.filter(p => p.directionIds.length === 2)) {
    const [leader, adjacent] = directionIds;
    const axis = (d: string) => ["north", "south"].includes(d);
    const choices = compass.directions.flatMap(({ id: d }) => Array<string>(d === leader ? 13 : axis(d) === axis(leader) ? 11 : d === adjacent ? 7 : 5).fill(d));
    const answers = Object.fromEntries(compass.questions.map((q, i) => [q.id, q.options.find(o => o.directionId === choices[i])!.id]));
    expect(scoreCompassQuestionnaire(compass as Questionnaire, answers)).toMatchObject({ status: "complete", compassProfileIds: [id] });
  }
});
