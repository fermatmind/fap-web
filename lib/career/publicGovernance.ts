import type { DisplayLocale } from "@/lib/i18n/locales";
import type { ModularComparisonSpec } from "@/lib/career/modularComparison";

export type CareerPublishStatus = "published" | "unpublished" | "withdrawn" | "unknown";

export type CareerQualificationBinding = {
  entityId: string;
  locale: string;
  contentVersion: string;
  contentFingerprint: string;
};

export type CareerPublicGovernance = {
  publishStatus: CareerPublishStatus;
  aiLinkEligible: boolean;
  verifiedLocales: string[];
  qualificationBinding: CareerQualificationBinding | null;
};

export type CareerPublicGovernanceWire = {
  publish_status: CareerPublishStatus;
  ai_link_eligible: boolean;
  verified_locales: string[];
  qualification_binding?: {
    entity_id: string;
    locale: string;
    content_version: string;
    content_fingerprint: string;
  };
};

const VALID_PUBLISH_STATUSES = new Set<CareerPublishStatus>([
  "published",
  "unpublished",
  "withdrawn",
  "unknown",
]);

const CANONICAL_LOCALE_ORDER = ["en", "zh", "zh-TW"] as const;

const LOCALE_TO_PUBLIC: Record<string, string> = {
  en: "en",
  zh: "zh",
  "zh-cn": "zh",
  "zh-tw": "zh-TW",
};

const SHA256_RE = /^[a-f0-9]{64}$/;

const COMPARISON_DEFECT_PATTERNS: readonly RegExp[] = [
  /\b(?:G01|AA96|K01|L01|A2B1|RW-V1|AT26-V1|QH-V1)\b/u,
  /(?:編輯|编辑)\s*G01\s*(?:試驗|试验)/u,
  /Editorial mechanism boundary|synthesized materials|residual class/iu,
  /Read\s*>\s*quality audit|Input\/Draft\/Review\/Handoff/iu,
];

const PLACEHOLDER_VALUES = new Set([
  "",
  "-",
  "—",
  "--",
  "n/a",
  "na",
  "none",
  "null",
  "tbd",
  "todo",
  "暂无数据",
  "暫無資料",
  "no data available",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function toPublicCareerLocale(locale: string): string | null {
  const normalized = String(locale ?? "").trim().toLowerCase();
  if (!normalized) return null;
  if (normalized in LOCALE_TO_PUBLIC) return LOCALE_TO_PUBLIC[normalized];
  // Future multi-language codes (e.g. ja, ko, es, de, fr, pt-BR)
  if (/^[a-z]{2,3}(?:-[a-z0-9]{2,4})?$/i.test(normalized)) {
    const parts = normalized.split("-");
    return parts.length === 2 ? `${parts[0].toLowerCase()}-${parts[1].toUpperCase()}` : parts[0].toLowerCase();
  }
  return null;
}

export function normalizeVerifiedLocales(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const present = new Set<string>();
  for (const item of value) {
    if (typeof item !== "string") continue;
    const mapped = toPublicCareerLocale(item);
    if (mapped) present.add(mapped);
  }
  const ordered: string[] = [];
  for (const canonical of CANONICAL_LOCALE_ORDER) {
    if (present.has(canonical)) {
      ordered.push(canonical);
      present.delete(canonical);
    }
  }
  const extras = [...present].sort((a, b) => a.localeCompare(b));
  return [...ordered, ...extras];
}

export function normalizePublishStatus(value: unknown): CareerPublishStatus {
  if (typeof value !== "string") return "unknown";
  const normalized = value.trim().toLowerCase() as CareerPublishStatus;
  return VALID_PUBLISH_STATUSES.has(normalized) ? normalized : "unknown";
}

function normalizeBinding(value: unknown): CareerQualificationBinding | null {
  if (!isRecord(value)) return null;
  const entityId = typeof value.entity_id === "string" ? value.entity_id.trim() : "";
  const rawLocale = typeof value.locale === "string" ? value.locale.trim() : "";
  const locale = toPublicCareerLocale(rawLocale);
  const contentVersion = typeof value.content_version === "string" ? value.content_version.trim() : "";
  const contentFingerprint = typeof value.content_fingerprint === "string" ? value.content_fingerprint.trim() : "";
  if (!entityId || !locale || !contentVersion || !SHA256_RE.test(contentFingerprint)) {
    return null;
  }
  return { entityId, locale, contentVersion, contentFingerprint };
}

/**
 * Fail-closed normalizer for the three unified reserved public governance fields.
 * - Missing publish_status => "unknown" (preserves existing routing & SEO authority).
 * - Non-boolean ai_link_eligible (including string "true"), missing/drifted binding,
 *   or non-published status => strictly false.
 * - verified_locales => normalized, deduplicated public URL locale codes (default []).
 */
export function normalizeCareerPublicGovernance(
  raw: Record<string, unknown>,
  expected?: {
    entityId?: string;
    locale?: DisplayLocale | string;
    contentVersion?: string;
    contentFingerprint?: string | null;
  },
): CareerPublicGovernance {
  const publishStatus = normalizePublishStatus(raw.publish_status);
  const verifiedLocales = normalizeVerifiedLocales(raw.verified_locales);
  const qualificationBinding = normalizeBinding(raw.qualification_binding);

  // Strict boolean check only; never coerce string "true".
  let aiLinkEligible = raw.ai_link_eligible === true;

  if (publishStatus !== "published") {
    aiLinkEligible = false;
  }

  if (aiLinkEligible) {
    if (!qualificationBinding || !expected?.entityId || !expected.locale ||
        !expected.contentFingerprint || !expected.contentVersion ||
        qualificationBinding.contentVersion !== expected.contentVersion) {
      aiLinkEligible = false;
    } else {
      if (expected.entityId && qualificationBinding.entityId !== expected.entityId) {
        aiLinkEligible = false;
      }
      if (expected.locale) {
        const expectedLocale = toPublicCareerLocale(expected.locale);
        if (!expectedLocale || qualificationBinding.locale !== expectedLocale) {
          aiLinkEligible = false;
        }
      }
      if (
        expected.contentFingerprint &&
        qualificationBinding.contentFingerprint !== expected.contentFingerprint
      ) {
        aiLinkEligible = false;
      }
    }
  }

  return {
    publishStatus,
    aiLinkEligible,
    verifiedLocales,
    qualificationBinding,
  };
}

export function defaultCareerPublicGovernance(): CareerPublicGovernance {
  return {
    publishStatus: "unknown",
    aiLinkEligible: false,
    verifiedLocales: [],
    qualificationBinding: null,
  };
}

/**
 * Determine whether verified_locales confirms an equivalent reciprocal alternate locale.
 * Never fabricates hreflang blindly: requires current page indexability and self-membership.
 */
export function hasVerifiedReciprocalLocale(
  governance: CareerPublicGovernance,
  currentLocale: DisplayLocale,
  targetLocale: DisplayLocale,
  allowsIndex: boolean,
): boolean | null {
  if (!allowsIndex) return false;
  if (governance.verifiedLocales.length === 0) return null;
  const selfPub = toPublicCareerLocale(currentLocale);
  const targetPub = toPublicCareerLocale(targetLocale);
  if (!selfPub || !targetPub) return false;
  if (!governance.verifiedLocales.includes(selfPub)) return false;
  return governance.verifiedLocales.includes(targetPub);
}

/**
 * Fail-closed AI link qualification rule for Fixed Career Comparison pages.
 * Requires:
 * - publish_status === "published"
 * - real comparable AI task info for BOTH careers (not merely two career names)
 * - zero placeholder/leakage defects
 * - exact version + content fingerprint verification verdict ("clean")
 * Defaults to false whenever verification evidence is missing or fingerprint drifted.
 */
export function evaluateComparisonAiLinkEligible(input: {
  spec: ModularComparisonSpec;
  publishStatus: CareerPublishStatus;
  contentVersion: string;
  contentFingerprint: string;
  verificationLedger?: ReadonlyMap<string, "clean" | "anomaly" | "hint" | "excluded">;
}): boolean {
  const { spec, publishStatus, contentVersion, contentFingerprint, verificationLedger } = input;
  if (publishStatus !== "published") return false;
  if (!SHA256_RE.test(contentFingerprint) || !contentVersion.trim()) return false;
  if (!spec.defaultPlugins?.ai || !spec.aiPlugin) return false;

  const tiers = spec.aiPlugin.tiers;
  if (!Array.isArray(tiers) || tiers.length < 2) return false;

  const corpusParts: string[] = [
    spec.aiPlugin.title ?? "",
    spec.aiPlugin.summary ?? "",
  ];

  for (const tier of tiers) {
    const roleA = String(tier?.roleAScenario ?? "").trim();
    const roleB = String(tier?.roleBScenario ?? "").trim();
    const redline = String(tier?.redline ?? "").trim();
    if (
      PLACEHOLDER_VALUES.has(roleA.toLowerCase()) ||
      PLACEHOLDER_VALUES.has(roleB.toLowerCase()) ||
      PLACEHOLDER_VALUES.has(redline.toLowerCase()) ||
      roleA.length < 10 ||
      roleB.length < 10 ||
      roleA === roleB
    ) {
      return false;
    }
    corpusParts.push(roleA, roleB, redline, String(tier?.editorialCounterExample ?? ""));
  }

  const corpus = corpusParts.join("\n");
  if (COMPARISON_DEFECT_PATTERNS.some((pattern) => pattern.test(corpus))) {
    return false;
  }

  if (!verificationLedger) return false;
  const pubLocale = toPublicCareerLocale(spec.locale);
  if (!pubLocale) return false;
  const bindingKey = `${spec.pairId}|${pubLocale}|${contentVersion}|${contentFingerprint}`;
  return verificationLedger.get(bindingKey) === "clean";
}

// Some older translations store keywords as a list instead of a phrase.
export function comparisonTaskKeywords(value: unknown): string {
  const terms = Array.isArray(value) ? value : [value];
  return terms.length && terms.every(term => typeof term === "string" &&
    !PLACEHOLDER_VALUES.has(term.trim().toLowerCase()) &&
    !COMPARISON_DEFECT_PATTERNS.some(pattern => pattern.test(term)))
    ? terms.map(term => term.trim()).join(" · ") : "";
}

// A self-assessment prompt compares the reader's own tasks. It is not an
// editorial AI risk analysis. Never substitute it for a rejected AI analysis.
export function supportsComparisonTaskPrompt(spec: ModularComparisonSpec): boolean {
  const roles = [spec.hero?.roleA, spec.hero?.roleB];
  const valid = (text: unknown): text is string => typeof text === "string" &&
    !PLACEHOLDER_VALUES.has(text.trim().toLowerCase()) &&
    !COMPARISON_DEFECT_PATTERNS.some(pattern => pattern.test(text));
  if (!roles.every(role => valid(role?.badgeTitle) && comparisonTaskKeywords(role?.keywords)) ||
      comparisonTaskKeywords(roles[0].keywords) === comparisonTaskKeywords(roles[1].keywords)) return false;
  const rows = spec.matrix?.rows;
  return Array.isArray(rows) && rows.filter(row =>
    valid(row?.roleA) && valid(row?.roleB) && row.roleA.trim() !== row.roleB.trim() &&
    Math.min(row.roleA.trim().length, row.roleB.trim().length) >= 10
  ).length >= 2;
}
