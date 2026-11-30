import { getEnglishRolePrimary } from "@/content/career94/englishRoleEvidence";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import { getRoleReadingEvidence } from "@/content/career94/role-decisions.zh-CN";
import { getTraditionalRoleEvidence } from "@/content/career94/traditionalRoleEvidence";
import type { Direction } from "./model";

export function getLocalizedRoleReadingEvidence(locale: Career94ReportLocale, job: Direction) {
  if (locale === "en") return getEnglishRolePrimary(job.slug);
  if (locale === "zh-TW") return getTraditionalRoleEvidence(job.slug);
  return getRoleReadingEvidence(job);
}
