import { type AssessmentKey, type AddedLocale } from "./assessmentPaths";
import { type PageEdition, resolvePublishedPage } from "./publication";

// Keys match the actual provider, including the three non-scale products.
export const assessmentForms = {
  mbti: { scale: "MBTI", forms: { mbti_36: 36, mbti_144: 144 } },
  iq: { scale: "IQ_INTELLIGENCE_QUOTIENT", forms: { IQ_MIXED_52: 52 } },
  "big-five": { scale: "BIG5_OCEAN", forms: { big5_90: 90 } },
  enneagram: { scale: "ENNEAGRAM", forms: { enneagram_likert_105: 105 } },
  riasec: { scale: "RIASEC", forms: { riasec_60: 60 } },
  eq: { scale: "EQ_60", forms: { eq_60: 60 } },
  "jung-cognitive": { scale: "JUNG_COGNITIVE_FUNCTIONS", forms: { jung_cognitive_functions_64: 64 } },
  "jung-archetypes": { scale: "JUNG_ARCHETYPES", forms: { jung_archetypes_48: 48 } },
  disc: { scale: null, forms: { disc_likert_60: 60 } },
  career94: { scale: null, forms: { career_v1: 94 } },
  "ai-job-replacement": { scale: null, forms: { job45: 16 } },
} as const satisfies Record<AssessmentKey, { scale: string | null; forms: Record<string, number> }>;

export type AssessmentRelease = Readonly<{
  object: AssessmentKey; locale: AddedLocale; form: string; revision: string;
  questions: string; scoring: string; result: string; count: number;
  newAttempt: boolean; oldRead: boolean;
}>;

type AttemptKey = Pick<AssessmentRelease, "object" | "locale" | "form">;
export function validRelease(row: AssessmentRelease) {
  const product = assessmentForms[row.object];
  return product && Object.prototype.hasOwnProperty.call(product.forms,row.form) &&
    row.count === (product.forms as Record<string, number>)[row.form] &&
    [row.revision,row.questions,row.scoring,row.result].every(value => value?.trim());
}

export function resolveAssessmentRelease(
  key: AttemptKey, releases: readonly AssessmentRelease[], pages: readonly PageEdition[],
  history?: { revision: string; authorized: boolean },
) {
  const { object, locale, form } = key;
  const product = assessmentForms[object];
  if (!product || !Object.prototype.hasOwnProperty.call(product.forms, form)) return null;
  if (history) {
    // Permission comes from this attempt's authenticated read, never its saved draft.
    if (!history.authorized || !history.revision) return null;
  } else if (!resolvePublishedPage("home", locale, pages) || !resolvePublishedPage(object, locale, pages)) return null;
  const matches = releases.filter(row => row.locale === locale && row.object === object && row.form === form &&
    (history ? row.revision === history.revision : row.newAttempt === true));
  const row = matches[0];
  if (matches.length !== 1 || row.oldRead !== true ||
      !validRelease(row)) return null;
  return row;
}

export function startBinding(release: AssessmentRelease) {
  const scale = assessmentForms[release.object].scale;
  if (!scale || !release.newAttempt || !release.oldRead) return null;
  return { scale_code: scale, locale: release.locale, form_code: release.form, release: release.revision };
}

// Keys exposed by the original free score projections, in their display order.
export const resultAxes: Record<AssessmentKey, readonly string[]> = {
  mbti: ["EI","SN","TF","JP","AT"],
  iq: ["correct"],
  "big-five": ["O","C","E","A","N"],
  riasec: ["R","I","A","S","E","C"],
  career94: ["R","I","A","S","E","C"],
  enneagram: Array.from({length:9},(_,index)=>"T"+(index+1)),
  eq: ["SA","ER","EM","RM"],
  "jung-cognitive": ["Ni","Ne","Ti","Te","Fi","Fe","Si","Se"],
  "jung-archetypes": ["hero","sage","explorer","creator","ruler","caregiver","magician","lover","jester","everyperson","innocent","rebel"],
  disc: ["D","I","S","C"],
  "ai-job-replacement": [],
};
