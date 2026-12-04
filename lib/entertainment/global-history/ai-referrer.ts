import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { GLOBAL_HISTORY_SLUG, GLOBAL_HISTORY_VERSION } from "./config";

const historyRoot = `/(?:zh|zh-TW|en)/tests/explore/${GLOBAL_HISTORY_SLUG}`;
const rootPattern = new RegExp(`^${historyRoot}$`);
const historyPerson = "/results/[a-z0-9-]+";
const sourcePattern = new RegExp(`^${historyRoot}(?:/personality-atlas|/cox-1926|${historyPerson})?$`);
const personPattern = new RegExp(`^${historyRoot}${historyPerson}$`);
export const historyCoreTests = [
  { key: "mbti", path: `/tests/${SCALE_CANONICAL_SLUG_MAP.MBTI}`, scale: "MBTI" },
  { key: "iq", path: `/tests/${SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN}`, scale: "IQ_RAVEN" },
  { key: "holland", path: `/tests/${SCALE_CANONICAL_SLUG_MAP.RIASEC}`, scale: "RIASEC" },
  { key: "career", path: CAREER_ASSESSMENT_LANDING_PATH, scale: "CAREER" },
] as const;

const referralDomains = {
  "doubao.com": "doubao",
  "perplexity.ai": "perplexity",
  "chatgpt.com": "chatgpt",
  "chat.openai.com": "chatgpt",
  "gemini.google.com": "gemini",
  "deepseek.com": "deepseek",
  "yuanbao.tencent.com": "yuanbao",
  "zenodo.org": "zenodo",
  "github.com": "github",
  "kaggle.com": "kaggle",
  "huggingface.co": "huggingface",
  "tianchi.aliyun.com": "tianchi",
  "openaire.eu": "openaire",
} as const;

type ReferralSource = (typeof referralDomains)[keyof typeof referralDomains] | "other_external" | "direct" | "unknown";
const referralSources: readonly string[] = [...Object.values(referralDomains), "other_external", "direct", "unknown"];
const referralsKey = "fm_history_referral_v2";
const ctaKey = "fm_history_assessment_cta_v1";
const lifetime = 30 * 60 * 1000;

export function historySourcePath(value: unknown): value is string {
  return typeof value === "string" && value.length <= 256 && sourcePattern.test(value);
}

export function historyQuizTakeSource(path: string): string | undefined {
  const source = path.replace(/\/take$/, "");
  return path !== source && rootPattern.test(source) ? source : undefined;
}

export function isPublicHistoryPersonPath(pathname: string): boolean {
  return personPattern.test(pathname);
}

export function historyDestinationPath(value: unknown): value is string {
  return typeof value === "string" && /^\/(zh|zh-TW|en)\//.test(value)
    && historyCoreTests.some(test => value.replace(/^\/(zh|zh-TW|en)(?=\/)/, "") === test.path);
}

function isCoreTakeForDestination(path: string, destination: string): boolean {
  if (!historyDestinationPath(destination)) return false;
  if (!destination.endsWith(CAREER_ASSESSMENT_LANDING_PATH)) return path === `${destination}/take`;
  const locale = destination.startsWith("/en/") ? "en" : "zh";
  return path === `/${locale}/career/assessment/take`;
}

function isReferralSource(value: unknown): value is ReferralSource {
  return typeof value === "string" && referralSources.includes(value);
}

function parseReferrer(referrer: string) {
  try {
    const url = new URL(referrer);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? url : undefined;
  } catch {
    return undefined;
  }
}

export function classifyHistoryReferral(referrer: string, origin: string): ReferralSource {
  if (!referrer) return "direct";
  const url = parseReferrer(referrer);
  if (!url || url.origin === origin || url.hostname === "fermatmind.com" || url.hostname === "www.fermatmind.com") return "unknown";
  const match = Object.entries(referralDomains).find(([host]) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  return match?.[1] ?? "other_external";
}

function readSession(key: string) {
  try {
    const value = JSON.parse(window.sessionStorage.getItem(key) ?? "null");
    return value?.expiresAt > Date.now() ? value : undefined;
  } catch {
    return undefined;
  }
}

function writeSession(key: string, value: object) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify({ ...value, expiresAt: Date.now() + lifetime }));
  } catch {
    // Storage is optional.
  }
}

/** Call only after the analytics runtime and consent checks. */
export function captureHistoryReferral(referrer: string, origin: string): ReferralSource {
  const parsed = parseReferrer(referrer);
  if (parsed?.origin === origin) {
    const previous = readSession(referralsKey)?.source;
    return isReferralSource(previous) ? previous : "unknown";
  }
  const source = classifyHistoryReferral(referrer, origin);
  writeSession(referralsKey, { source });
  return source;
}

export function rememberHistoryCta(source: string, destination: string, referral: ReferralSource): void {
  writeSession(ctaKey, { source, destination, referral });
}

export function historyStartAttribution(path: string) {
  const stored = readSession(ctaKey);
  if (!historySourcePath(stored?.source) || !historyDestinationPath(stored?.destination)
    || !isCoreTakeForDestination(path, stored.destination) || !isReferralSource(stored?.referral)) return undefined;

  try { window.sessionStorage.removeItem(ctaKey); } catch { /* Storage is optional. */ }
  return { source_path: stored.source, destination_path: stored.destination, referral_source: stored.referral };
}

/** Validate the history-only extension before producing a fixed, identifier-free envelope. */
export function historySeoConversionPayload(event: string, path: string, payload: Record<string, unknown>) {
  const { source_path: source, destination_path: destination, referral_source: referral } = payload;
  if (!historySourcePath(source) || !isReferralSource(referral)) return undefined;
  const isLanding = event === "landing_pv" && path === source && destination === undefined;
  const isClick = event === "article_to_test_click" && path === source && historyDestinationPath(destination);
  const isStart = event === "start_test" && historyDestinationPath(destination) && isCoreTakeForDestination(path, destination);
  const isHistoryQuiz = (event === "start_test" || event === "complete_test")
    && destination === undefined && historyQuizTakeSource(path) === source;
  if (!isLanding && !isClick && !isStart && !isHistoryQuiz) return undefined;

  const locale = source.split("/")[1];
  const target = historyDestinationPath(destination)
    ? historyCoreTests.find(test => destination === `/${locale}${test.path}`)
    : undefined;
  if ((isClick || isStart) && !target) return undefined;

  return {
    lang: locale,
    locale,
    url: path,
    source_url: source,
    source_path: source,
    landing_path: source,
    referral_source: referral,
    page_type: isHistoryQuiz ? "entertainment" : "test_detail",
    entry_surface: isHistoryQuiz ? "entertainment" : "history_488",
    ...(target && typeof destination === "string" ? {
      destination_path: destination,
      target_test: destination,
      test_slug: target.path.slice(target.path.lastIndexOf("/") + 1),
      scale_code: target.scale,
      target_action: `entertainment_result_history_${target.key}`,
    } : {
      test_slug: GLOBAL_HISTORY_SLUG, scale_code: "ENTERTAINMENT",
      ...(isHistoryQuiz ? { form_code: GLOBAL_HISTORY_VERSION, slug: GLOBAL_HISTORY_SLUG } : {}),
    }),
  };
}
