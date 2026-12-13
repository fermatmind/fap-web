import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { QuizArticleLink } from "@/components/tests/QuizArticleLink";
import { PortfolioFlagshipLanding } from "@/components/tests/PortfolioFlagshipLanding";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";

describe("public reading paths", () => {
  it.each(["en", "zh", "zh-TW"] as const)("keeps reading suggestions scoped and localized in %s", async locale => {
    for (const [slug, id, article] of [
      ["aura-color", "blue", "how-to-find-your-aura-color"],
      ["spirit-animal", "wolf", "spirit-animal-quiz-vs-birthday-chart"],
      ["moral-alignment", "chaotic-neutral", "chaotic-neutral-vs-chaotic-evil"],
    ]) {
      const quiz = await loadQuestionnaire(slug);
      if (!quiz) throw new Error(slug);
      const html = renderToStaticMarkup(<PortfolioFlagshipLanding quiz={quiz} locale={locale} />);
      const href = `href="/${locale}/articles/${article}"`;
      expect(html.split(href)).toHaveLength(2);
      expect(renderToStaticMarkup(<QuizArticleLink slug={slug} guide={id} locale={locale} />)).toContain(href);
      expect(renderToStaticMarkup(<QuizArticleLink slug={slug} guide="other" locale={locale} />)).toBe("");
    }
    for (const slug of ["dark-triad", "hsp-sensitivity-quiz", "soldier-poet-king-quiz", "seven-sins-virtues-test"]) {
      expect(renderToStaticMarkup(<QuizArticleLink slug={slug} locale={locale} />)).toBe("");
    }
  });
});
