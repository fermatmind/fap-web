import type { Guide } from "./schema";

export const order={
  "career": [
    "career-results-title",
    "career-definition",
    "career-matrix-title",
    "reading-choice",
    "career-scoring",
    "career-jobs",
    "career-scenario-title",
    "sample-comparison",
    "career-start",
    "career-evidence",
    "reading-fermat",
    "career-theory",
    "career-seven-days",
    "career-tradeoffs"
  ],
  "holland": [
    "holland-deliverables",
    "holland-history",
    "holland-careers",
    "holland-comparison",
    "holland-method",
    "holland-role-stories",
    "holland-life-stages",
    "reading-choice",
    "holland-flow",
    "holland-measurement-evidence",
    "reading-fermat",
    "holland-fit",
    "holland-evidence",
    "faq-riasec-code"
  ],
  "big5": [
    "how-it-works",
    "why-choose",
    "trio-exploration",
    "reading-choice",
    "big5-scoring",
    "big5-stories",
    "big5-retest",
    "big5-action",
    "big5-start",
    "big5-standardization",
    "reading-fermat",
    "big5-model",
    "big5-application",
    "trio-insight"
  ],
  "enneagram": [
    "trio-results",
    "what-it-is",
    "trio-exploration",
    "reading-choice",
    "trio-method",
    "history",
    "contexts",
    "enneagram-science",
    "choose-version",
    "why-choose",
    "reading-fermat",
    "enneagram-model",
    "enneagram-application",
    "profiles"
  ],
  "eq": [
    "how-it-works",
    "eq-basics",
    "trio-exploration",
    "reading-choice",
    "eq-scoring",
    "eq-stories",
    "eq-retest",
    "eq-practice",
    "eq-start",
    "eq-standardization",
    "reading-fermat",
    "trio-method",
    "eq-application",
    "trio-insight"
  ],
  "disc": [
    "questionnaire-results",
    "questionnaire-purpose",
    "disc-directions",
    "reading-choice",
    "questionnaire-method",
    "disc-stories",
    "disc-context",
    "questionnaire-reading-scope",
    "disc-steps",
    "disc-evidence",
    "reading-fermat",
    "disc-framework",
    "disc-cooperation",
    "disc-examples"
  ],
  "cognitive": [
    "benefits",
    "compare",
    "functions",
    "apply",
    "scoring",
    "scenario",
    "retest",
    "reading-choice",
    "start",
    "validity",
    "reading-fermat",
    "balance",
    "limits",
    "sample"
  ],
  "archetypes": [
    "trio-results",
    "what-is-jung",
    "trio-exploration",
    "reading-choice",
    "trio-method",
    "history",
    "contexts",
    "trio-insight",
    "choose-version",
    "why-choose",
    "reading-fermat",
    "jung-evidence",
    "jung-application",
    "profiles"
  ]
};

export function editionOrder(product: keyof typeof order, guide?: Guide): readonly string[] {
  const defaults = order[product];
  const requested = guide?.chapterOrder;
  if (requested === undefined) return defaults;

  const ids = new Set(requested);
  if (requested.length !== defaults.length || ids.size !== defaults.length ||
      defaults.some(id => !ids.has(id))) {
    throw new Error("Invalid chapter order for " + product);
  }
  return requested;
}
