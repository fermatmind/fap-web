import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PublicResource } from "@/components/friendship/PublicContent";
import { PortfolioFlagshipLanding } from "@/components/tests/PortfolioFlagshipLanding";
import { loadQuestionnaire } from "@/lib/questionnaires/loaders";

const routes = {
  "spirit-animal": ["mythical-creature"],
  "mythical-creature": ["spirit-animal"],
  "response-color": ["aura-color"],
  "aura-color": ["response-color", "color-season"],
  "moral-alignment": ["moral-dilemma-test"],
  "moral-dilemma-test": ["moral-alignment"],
  "friendship-compatibility": ["friendship-quiz"],
  "friendship-quiz/scores": ["friendship-compatibility"],
};

describe("contextual quiz links", () => {
  it.each(["en", "zh", "zh-TW"] as const)("renders canonical public links once in %s", async locale => {
    for (const [source, targets] of Object.entries(routes)) {
      const quiz = source.includes("/") ? null : await loadQuestionnaire(source);
      if (!quiz && source !== "friendship-quiz/scores") throw new Error(source);
      const content = quiz
        ? <PortfolioFlagshipLanding quiz={quiz} locale={locale} />
        : <PublicResource kind="scores" locale={locale} />;
      const container = document.createElement("div");
      container.innerHTML = renderToStaticMarkup(content);
      for (const target of targets) {
        const matches = container.querySelectorAll(`a[href="/${locale}/tests/explore/${target}"]`);
        expect(matches, source).toHaveLength(1);
        expect(matches[0].textContent?.trim()).toBeTruthy();
        if (quiz) expect(matches[0].closest("section")?.dataset.entModule).toBe("related");
      }
    }
  });
});
