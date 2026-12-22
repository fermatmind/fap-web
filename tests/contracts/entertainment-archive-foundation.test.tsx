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

it("describes the standalone take session without offering a legacy draft", async () => {
  for (const slug of [
    "beachcomber",
    "moon-market",
    "self-esteem",
    "learning-style",
    "leadership-style",
    "written-coordination-practice",
  ]) {
    for (const lang of ["zh", "zh-TW", "en"]) {
      const { page } = (await nativeRoute(slug, lang))!.props;
      const copy = JSON.stringify([page.faq, page.reading, page.scoring]);
      expect(copy).not.toMatch(
        /24[ -]?(?:hours?|小時|小时)|twenty-four hours|二十四小[时時]|optional tab saving|可选标签页保存|可選標籤頁儲存/i,
      );
      if (slug === "moon-market") {
        expect(copy).toContain(
          lang === "en"
            ? "Progress isn’t saved"
            : lang === "zh"
              ? "本次作答不保存进度"
              : "本次作答不會儲存進度",
        );
      }
    }
  }
}, 60000);

it("preserves answer changes and retakes without promising optional storage", async () => {
  for (const slug of [
    "digital-ethics-citizenship",
    "browser-tabs",
    "celebration-planner",
    "freelance-ready",
    "burnout-risk",
    "culture-fit",
    "competency-test",
    "self-compassion",
    "skills-audit",
    "work-ethics",
  ]) {
    for (const lang of ["zh", "zh-TW", "en"]) {
      const { page } = (await nativeRoute(slug, lang))!.props;
      const text = JSON.stringify(page.faq.items);
      expect(text, slug + lang).not.toMatch(
        /自[选選愿願](?:保存|儲存)|(?:保存|儲存)(?:草稿|[进進]度)?(?:是|仍|另行|为|為|是另行|仍为|仍為)*自[选選愿願]|optional (?:tab )?saving|saving (?:is|remains) optional/i,
      );
      if (slug === "digital-ethics-citizenship") {
        expect(text).toContain(
          lang === "en"
            ? "Use Back to change an answer"
            : lang === "zh"
              ? "上一题改答"
              : "上一題改答",
        );
        expect(text).toContain(
          lang === "en"
            ? "You can retake"
            : lang === "zh"
              ? "重新练习"
              : "重新練習",
        );
      }
    }
  }
}, 60000);
it("preserves entry, sharing and retake details across localized FAQ answers", async () => {
  for (const lang of ["zh", "zh-TW", "en"] as const) {
    const retake = lang === "en" ? /retake/i : lang === "zh" ? /重测/ : /重測/;
    const free = lang === "en" ? /free/i : /免費|免费/;
    const consent = lang === "en" ? /consent|agreement/i : /同意/;
    const share = lang === "en" ? /shar(e|ing)/i : /分享/;
    for (const [slug, index, patterns] of [
      ["choosing-together", 4, [consent]],
      ["fantasy-party-role", 5, [free, consent]],
      ["egogram", 5, [free, retake, share]],
      ["intelligence-type-test", 5, [free, retake, share]],
      ["spelling-test", 4, [retake, share]],
      ["compliment-style", 11, [retake, share]],
      ["community-fair", 11, [retake, share]],
      ["relationship-habits", 12, [share, consent]],
    ] as const) {
      const { page } = (await nativeRoute(slug, lang))!.props;
      for (const pattern of patterns)
        expect(page.faq.items[index][1], lang + slug).toMatch(pattern);
    }
  }
}, 30000);
it("keeps Traditional Chinese grid axes and progress headings localized", async () => {
  const { renderToStaticMarkup } = await import("react-dom/server");
  const entry = await import(
    "@/app/(localized)/[locale]/tests/explore/[slug]/page"
  );
  const html = async (slug: string) =>
    renderToStaticMarkup(
      await entry.default({
        params: Promise.resolve({ locale: "zh-TW", slug }),
      }),
    );
  const map = await html("written-coordination-practice");
  expect(map).toContain("第 1 列在北、A 欄在西");
  expect(map).not.toMatch(/每条允许|第1行在北|A至E列/);
  expect(await html("ginny-and-georgia-character-quiz")).toContain(
    "答題進度、分享與可選下一步",
  );
}, 45000);
