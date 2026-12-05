import { describe, expect, it } from "vitest";
import { DISPLAY_LOCALES } from "@/lib/i18n/locales";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";
import { scoreArchetypeQuestionnaire } from "@/lib/questionnaires/basicScoring";
import { gta6Draft, gta6Questions, scoreGta6 } from "@/lib/questionnaires/gta6CharacterQuiz";
import { mentalAgeStyle, scoreMentalAgeQuestionnaire } from "@/lib/questionnaires/mentalAge";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
import { scoreAlignmentQuestionnaire } from "@/lib/questionnaires/alignment";
import { wave2bCardData } from "@/lib/questionnaires/wave2bResult";
import { chiikawaCard, gta6Card, mentalAgeCard, moralAlignmentCard, sinsCard } from "@/lib/questionnaires/unifiedCard/adapters";
import { cardDeliveryUrl } from "@/lib/questionnaires/unifiedCard/delivery";
import { cardEntryUrl, cardSceneHtml, isCardSummary } from "@/lib/questionnaires/unifiedCard/scene.mjs";

const answers = (questions: {id:string;options:{id:string}[]}[]) => Object.fromEntries(questions.map(q=>[q.id,q.options[0].id]));

describe("five unified result projections", () => {
  it("uses browser-to-renderer delivery in production and the same-origin adapter in staging", () => {
    expect(cardDeliveryUrl("https://fermatmind.com")).toBe("https://cards.fermatmind.com/v1/card-preview");
    expect(cardDeliveryUrl("https://staging.fermatmind.com")).toBe("/api/entertainment-card-preview");
  });

  it.each(DISPLAY_LOCALES)("accepts real scored results with %s as the display language", async locale => {
    const language=locale === "en" ? "en" : "zh";
    const [chiikawa,sins,mental,moral]=await Promise.all([
      loadQuestionnaire("chiikawa"),loadQuestionnaire("seven-sins-virtues-test"),
      loadQuestionnaire("mental-age"),loadQuestionnaire("moral-alignment"),
    ]);
    if (!chiikawa || !sins || !mental || !moral) throw new Error("Missing questionnaire revision");
    const roles=scoreArchetypeQuestionnaire(chiikawa,answers(chiikawa.questions));
    const gta=scoreGta6(gta6Draft,answers(gta6Questions));
    const dual=scoreMiniVirtuesQuestionnaire(sins,answers(sins.questions));
    const age=scoreMentalAgeQuestionnaire(mental,answers(mental.questions));
    const alignment=scoreAlignmentQuestionnaire(moral,answers(moral.questions));
    if (roles.status!=="complete" || gta.status!=="complete" || dual.status!=="complete" || dual.model!=="dual" ||
      age.status!=="complete" || alignment.status!=="complete") throw new Error("Fixture did not complete");
    const alignmentData=wave2bCardData(moral,alignment,locale,text=>text[language]);
    if (!alignmentData) throw new Error("Missing alignment data");
    const drafts=[
      chiikawaCard(chiikawa,roles,chiikawa.profiles.filter(p=>roles.profileIds.includes(p.id)),locale,language,String),
      gta6Card(locale,gta.primary,gta.secondary),
      sinsCard(dual,locale),
      mentalAgeCard(locale,age.mentalAge.playfulAge,mentalAgeStyle(age.mentalAge.playfulAge)!.title[language]),
      moralAlignmentCard(moral,alignmentData,locale,language,String),
    ];
    for (const card of drafts) {
      expect(isCardSummary(card)).toBe(true);
      if (!card) throw new Error("Missing card");
      expect(cardEntryUrl(card)).toMatch(new RegExp(`^https://fermatmind\\.com/${locale}/tests/explore/${card.quiz}`));
      expect(cardSceneHtml(card,{})).toContain("fm-result-card");
      expect(isCardSummary({...card, actualAge:43})).toBe(false);
      expect(isCardSummary({...card, answers:{example:"choice"}})).toBe(false);
      expect(isCardSummary({...card, quiz:"tsundere-dere-type"})).toBe(false);
      expect(isCardSummary({...card, quiz:"global-history-quiz"})).toBe(false);
      const markup=cardSceneHtml({...card,subtitle:"<script>alert(1)</script>"},{});
      expect(markup).not.toContain("<script>");
    }
    const varied = scoreMiniVirtuesQuestionnaire(sins, Object.fromEntries(
      sins.questions.map((question, index) => [question.id, question.options[(index % (question.options.length - 1)) + 1].id]),
    ));
    if (varied.status !== "complete" || varied.model !== "dual") throw new Error("Fixture did not complete");
    const variedCard = sinsCard(varied, locale);
    expect(isCardSummary(variedCard)).toBe(true);
    if (variedCard?.body.kind !== "scales") throw new Error("Missing both Seven Sins score tracks");
    expect(variedCard.body.tracks.every(track => track.bars.some(bar => bar.percent > 0))).toBe(true);
    if (process.env.UNIFIED_CARD_TEST_SAMPLES) {
      const {writeFile}=await import("node:fs/promises");
      const path = process.env.UNIFIED_CARD_TEST_SAMPLES.replace("{locale}", locale);
      await writeFile(path, JSON.stringify(drafts));
      await writeFile(path + ".varied.json", JSON.stringify(variedCard));
    }
  });
});
