import type { ModularComparisonSpec } from "../../modularComparison";
import { authoredWave3Specs } from "./authored.mjs";
import type { AuthoredWave3Spec } from "./authored.d.mts";

const toolMeta: Record<string, string | undefined> = {
  "/zh/tests/holland-career-interest-test-riasec": "60 题",
  "/zh/tests/career-planning-and-work-style-test": "94 题",
  "/zh/career/compare": "双岗对照",
  "/zh/career/interest-worksheet": "行动记录",
};

export const wave3ComparisonSpecs: readonly ModularComparisonSpec[] = authoredWave3Specs.map(({ h1, ...spec }: AuthoredWave3Spec) => {
  const { skillsOptions, conditionsOptions } = spec.checklist;
  const skillIds = new Set(skillsOptions.map(({ id }) => id));
  return {
    ...spec,
    locale: "zh",
    title: h1 ?? spec.title,
    tools: {
      ...spec.tools,
      cards: spec.tools.cards.map((card) => ({
        ...card,
        meta: card.meta ?? toolMeta[card.href] ?? "",
      })),
    },
    checklist: {
      ...spec.checklist,
      conditionsOptions: conditionsOptions.map((option) =>
        skillIds.has(option.id) ? { ...option, id: `condition-${option.id}` } : option
      ),
    },
  };
});
