import type { ReactNode } from "react";
import { cognitivePath, cognitiveSlug } from "@/lib/tests/cognitiveRoutes";
import Link from "next/link";
import type { DisplayLocale } from "@/lib/i18n/locales";

const BASE_MBTI_TYPE = /^[ie][ns][tf][jp]$/u;

type CrossLinkLocaleCopy = Record<DisplayLocale, (typeCode: string) => { lead: string; anchor: string }>;

function testLink(locale: DisplayLocale, label: string) {
  return (
    <Link className="underline underline-offset-4" href={`/${locale}/tests/${cognitiveSlug}`}>
      {label}
    </Link>
  );
}

const PROFILE_TO_FUNCTIONS_COPY = {
  en: (typeCode: string, locale: DisplayLocale) => ({
    lead: <>The four-letter profile describes preferences across four pairs. The {testLink(locale, "64-item cognitive functions self-report")} records how often you report using eight processes. They are separate scales, and one does not confirm the other.</>,
    anchor: `Explore ${typeCode} cognitive functions`,
  }),
  zh: (typeCode: string, locale: DisplayLocale) => ({
    lead: <>四字母画像描述四组偏好；{testLink(locale, "64 题认知功能自评")}记录八种功能的自报使用频率。两者是不同量表，不能互相确认类型。</>,
    anchor: `了解 ${typeCode} 的认知功能栈`,
  }),
  "zh-TW": (typeCode: string, locale: DisplayLocale) => ({
    lead: <>四字母側寫描述四組偏好；{testLink(locale, "64 題認知功能自評")}記錄八種程序的自報使用頻率。兩者是不同量表，不能互相確認類型。</>,
    anchor: `了解 ${typeCode} 的認知功能順序`,
  }),
};

const FUNCTIONS_TO_PROFILE_COPY: CrossLinkLocaleCopy = {
  en: (typeCode) => ({
    lead: "This 64-item self-report describes how often you report using eight cognitive functions. It is a separate scale from the four-letter MBTI preference profile and does not confirm a four-letter type.",
    anchor: `Read the ${typeCode} personality profile`,
  }),
  zh: (typeCode) => ({
    lead: "这份 64 题自评记录八种认知功能的自报使用频率，与 MBTI 四组偏好属于不同量表，不能用来确认四字母类型。",
    anchor: `查看 ${typeCode} 人格特点`,
  }),
  "zh-TW": (typeCode) => ({
    lead: "這份 64 題自評記錄八種認知功能的自報使用頻率，與 MBTI 四組偏好屬於不同量表，不能用來確認四字母類型。",
    anchor: `查看 ${typeCode} 人格特質`,
  }),
};

export function isBaseMbtiTypeCode(value: string | null | undefined): boolean {
  return BASE_MBTI_TYPE.test(String(value ?? "").trim().toLowerCase());
}

export function normalizeBaseMbtiTypeCode(value: string | null | undefined): string | null {
  const normalized = String(value ?? "").trim().toLowerCase();
  return BASE_MBTI_TYPE.test(normalized) ? normalized.toUpperCase() : null;
}

export function cognitiveFunctionsResultPath(locale: DisplayLocale, typeCode: string): string | null {
  const baseType = normalizeBaseMbtiTypeCode(typeCode);
  return baseType ? cognitivePath(locale, baseType) : null;
}

export function personalityProfilePath(locale: DisplayLocale, typeCode: string): string | null {
  const baseType = normalizeBaseMbtiTypeCode(typeCode);
  return baseType ? `/${locale}/personality/${baseType.toLowerCase()}` : null;
}

function CrossLinkNotice({
  testId,
  lead,
  href,
  anchor,
}: {
  testId: string;
  lead: ReactNode;
  href: string;
  anchor: string;
}) {
  return (
    <aside
      data-testid={testId}
      className="rounded-xl border border-[var(--fm-border)] bg-[var(--fm-surface-muted)] p-4 text-sm leading-7 text-[var(--fm-text-muted)]"
    >
      <p className="m-0">{lead}</p>
      <p className="mb-0 mt-2">
        <Link
          href={href}
          className="inline-flex min-h-11 items-center font-semibold text-[var(--fm-accent)] underline underline-offset-4 hover:text-[var(--fm-accent-strong)]"
        >
          {anchor}
        </Link>
      </p>
    </aside>
  );
}

export function CognitiveFunctionsEntryLink({
  locale,
  typeCode,
}: {
  locale: DisplayLocale;
  typeCode: string;
}) {
  const baseType = normalizeBaseMbtiTypeCode(typeCode);
  if (!baseType) return null;
  const href = cognitiveFunctionsResultPath(locale, baseType);
  if (!href) return null;
  const copy = PROFILE_TO_FUNCTIONS_COPY[locale](baseType, locale);

  return (
    <CrossLinkNotice
      testId="cognitive-type-profile-to-functions"
      lead={copy.lead}
      href={href}
      anchor={copy.anchor}
    />
  );
}

export function MbtiProfileEntryLink({
  locale,
  typeCode,
}: {
  locale: DisplayLocale;
  typeCode: string;
}) {
  const baseType = normalizeBaseMbtiTypeCode(typeCode);
  if (!baseType) return null;
  const href = personalityProfilePath(locale, baseType);
  if (!href) return null;
  const copy = FUNCTIONS_TO_PROFILE_COPY[locale](baseType);

  return (
    <CrossLinkNotice
      testId="cognitive-type-functions-to-profile"
      lead={copy.lead}
      href={href}
      anchor={copy.anchor}
    />
  );
}
