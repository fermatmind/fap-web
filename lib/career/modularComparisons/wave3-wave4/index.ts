import type { ModularComparisonSpec } from "../../modularComparison";
import { authoredWave3Wave4Specs } from "./authored.mjs";

export const wave3Wave4ComparisonSpecs: readonly ModularComparisonSpec[] = authoredWave3Wave4Specs.map(
  ({ h1, ...spec }) => {
    const { skillsOptions, conditionsOptions } = spec.checklist;
    const skillIds = new Set(skillsOptions.map(({ id }) => id));
    return {
      ...spec,
      locale: spec.locale === "zh-CN" ? "zh" : spec.locale,
      title: h1 ?? spec.title,
      faqs: spec.faqs.map((faq, index) => ({ ...faq, id: faq.id ?? `authored-faq-${index + 1}` })),
      checklist: {
        ...spec.checklist,
        defaultInterviewQuestions: spec.checklist.defaultInterviewQuestions.map((item) =>
          typeof item === "string" ? item : `${item.label}: ${item.question}`
        ),
        conditionsOptions: conditionsOptions.map((option) =>
          skillIds.has(option.id) ? { ...option, id: `condition-${option.id}` } : option
        ),
      },
      desktopExercise: {
        ...spec.desktopExercise,
        collapseAnswersInitially: spec.desktopExercise.collapseAnswersInitially ?? true,
      },
    };
  }
);
