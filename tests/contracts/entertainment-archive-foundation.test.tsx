import { expect, it } from "vitest";
import questions from "@/lib/questionnaires/catalog.json";
import stories from "@/lib/entertainment/catalog.json";
import { isArchivedEntertainmentPath } from "@/lib/seo/discoverabilityExposurePolicy";
import { archiveLandingEnabled } from "@/components/entertainment/landing/foundation/archiveScope";
import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { isEditionTarget } from "@/components/entertainment/landing/foundation/admission";
import prompts from "@/components/entertainment/landing/foundation/copy/archivePrompts.json";
import { nativeRoute } from "@/components/entertainment/landing/foundation/Native";
import { validate } from "@/components/entertainment/landing/foundation/plan";

const entries = Object.keys(prompts);
const enabled = ({ slug }: { slug: string }) =>
  archiveLandingEnabled(slug, "zh");
it("keeps the three-language archive separate from gallery releases and discovery", () => {
  expect(questions.filter(enabled)).toHaveLength(153);
  expect(stories.filter(enabled)).toHaveLength(97);
  expect(
    [...questions, ...stories]
      .filter(enabled)
      .map((x) => x.slug)
      .sort(),
  ).toEqual(entries.slice().sort());
  for (const [slug, copy] of Object.entries(prompts)) {
    expect(archiveLandingEnabled(slug, "ja")).toBe(false);
    expect(isEditionTarget(slug, "en")).toBe(false);
    for (const lang of ["zh", "zh-TW", "en"] as const) {
      expect(foundationEnabled(slug, lang)).toBe(true);
      expect(
        isArchivedEntertainmentPath("/" + lang + "/tests/explore/" + slug),
      ).toBe(true);
      expect(copy[lang].trim()).not.toBe("");
    }
  }
});
it("keeps guide URLs and standalone entries for both story modes, practice and self-report", async () => {
  for (const slug of [
    "beachcomber",
    "enchanted-library",
    "ai-literacy",
    "self-esteem",
    "weton-story-preferences",
  ]) {
    for (const lang of ["zh", "en", "zh-TW"]) {
      const landing = await nativeRoute(slug, lang);
      const { page, operation, deck } = landing!.props;
      validate(page);
      expect(page.start).toBe("#ent-activity");
      expect(operation).toBeTruthy();
      expect(deck.props.samples).toHaveLength(4);
      expect(page.faq.items.length).toBeGreaterThan(1);
      expect(page.atlas.rows.length).toBeGreaterThan(0);
      for (const { cells } of page.atlas.rows)
        expect(cells.at(-1).href).toContain(
          "/" + lang + "/tests/explore/" + slug + "/results/",
        );
      if (slug === "enchanted-library") expect(page.entry.total).toBe(0);
    }
  }
}, 60000);

it("keeps score examples scoped and localized previews distinct", async () => {
  for (const slug of [
    "capacity-to-love-test",
    "inner-critic-voice-test",
    "java-test",
    "focus-energy-context-reflection",
    "sake-type",
  ]) {
    for (const lang of ["en", "zh", "zh-TW"]) {
      const { page, deck } = (await nativeRoute(slug, lang))!.props;
      const slides: string[][] = deck.props.samples;
      for (const [, heading, text] of slides)
        expect(text.trim()).not.toBe(heading.trim());
      if (slug === "inner-critic-voice-test")
        expect(page.scoring.example).toContain(
          page.atlas.rows[0].cells[0].text,
        );
      if (slug === "sake-type")
        expect(JSON.stringify(page)).not.toMatch(
          /题本、结果读法与使用范围|題本、結果讀法與使用範圍|Questionnaire, reading guide and scope/,
        );
    }
  }
}, 60000);
