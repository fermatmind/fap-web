import { SCALE_CANONICAL_SLUG_MAP as slugs } from "@/lib/assessmentSlugMap";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { JUNG_TEST_PATH } from "@/lib/tests/freeAssessmentLanding";
import { contentLocales, DISPLAY_LOCALES, type ContentLocale } from "./locales";

export const assessmentPaths = {
  mbti: "/tests/" + slugs.MBTI,
  iq: "/tests/" + slugs.IQ_RAVEN,
  riasec: "/tests/" + slugs.RIASEC,
  "big-five": "/tests/" + slugs.BIG5_OCEAN,
  eq: "/tests/" + slugs.EQ_60,
  disc: DISC_LANDING_PATH,
  enneagram: "/tests/" + slugs.ENNEAGRAM,
  career94: CAREER_ASSESSMENT_LANDING_PATH,
  "jung-cognitive": "/tests/jung-cognitive-functions-test",
  "jung-archetypes": JUNG_TEST_PATH,
  "ai-job-replacement": "/tests/will-ai-replace-my-job",
} as const;

export type AssessmentKey = keyof typeof assessmentPaths;
export type AddedLocale = Exclude<ContentLocale, typeof DISPLAY_LOCALES[number]>;

export function isAddedLocale(key: string): key is AddedLocale {
  return Object.prototype.hasOwnProperty.call(contentLocales, key) && !DISPLAY_LOCALES.some(locale => locale === key);
}

export function assessmentRoute(path: string) {
  const locale = path.split("/")[1];
  if (!locale || !isAddedLocale(locale)) return null;
  const rest = path.slice(locale.length + 1);
  if (!rest) return { locale, object: "home", stage: "home" } as const;
  for (const object of Object.keys(assessmentPaths) as AssessmentKey[]) {
    const base = assessmentPaths[object];
    if (rest === base) return { locale, object, stage: "landing" } as const;
    if (rest === base + "/take") return { locale, object, stage: "take" } as const;
  }
  return null;
}

export function assessmentResultRoute(path:string) {
  const match=/^\/([a-z]{2})\/(career\/assessment\/)?result\/([a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})$/i.exec(path);
  return match && isAddedLocale(match[1]) ? {locale:match[1],career:Boolean(match[2]),id:match[3]} : null;
}
