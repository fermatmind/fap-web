import { useMemo } from "react";
import { ActionChapter, EnvironmentChapter, HistoryChapter, InsightsChapter, InterestReadingPanel, RolesChapter, StrategyChapter } from "@/components/career/result-v2/ReadingChapters";
import { RIASEC_DIMENSIONS } from "@/components/career/result-v2/model";
import { buildInterestOnlyCareerReport } from "@/components/career/result-v2/reportData";
import { getLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import type { DisplayLocale } from "@/lib/i18n/locales";
import type { RiasecDeepContentSlot, RiasecResultViewModel } from "@/lib/riasec/resultAssembler";
import { sanitizeRiasecRenderableText as clean } from "./readingContent";
import edition from "@/components/career/result-v2/reading.module.css";

type ReadingInput = { vm: RiasecResultViewModel; dimensionSlots: readonly RiasecDeepContentSlot[] };

export function HollandCareerChapters({ vm, dimensionSlots, locale }: ReadingInput & { locale: DisplayLocale }) {
  const report = useMemo(() => {
    const input = Object.fromEntries(RIASEC_DIMENSIONS.map(code => [code, vm.dimensions.find(dimension => dimension.code === code && dimension.scoreAvailable)?.score ?? null]));
    return buildInterestOnlyCareerReport(vm.topCode, input as Parameters<typeof buildInterestOnlyCareerReport>[1]);
  }, [vm.dimensions, vm.topCode]);
  if (!report) return null;
  const { contexts } = getLocalizedInterestReadings(locale, report.archetype.id);
  const rows = RIASEC_DIMENSIONS.map(code => {
    const slot = dimensionSlots.find(item => item.selection?.dimensionCode === code)!;
    const content = slot.content;
    const level = slot.selection?.scoreBand;
    return {
      code,
      score: report.interest[code],
      level: level === "medium" ? "neutral" as const : level === "high" || level === "low" ? level : null,
      context: contexts[code],
      reading: {
        meaning: clean(content.atlas_reading),
        check: clean(content.atlas_job_check),
        contributions: Array.isArray(content.atlas_examples) ? content.atlas_examples : [],
        watchouts: Array.isArray(content.atlas_next_steps) ? content.atlas_next_steps : [],
      },
    };
  });

  return <div className={edition.report} data-holland-career-chapters data-result-code={vm.topCode}>
    <div id="riasec-dimensions"><InterestReadingPanel rows={rows} locale={locale} preservePrecision /></div>
    <div id="riasec-career-next"><RolesChapter report={report} locale={locale} interestOnly /></div>
    <EnvironmentChapter report={report} locale={locale} interestOnly />
    <StrategyChapter report={report} locale={locale} interestOnly />
    <HistoryChapter report={report} locale={locale} />
    <InsightsChapter report={report} locale={locale} interestOnly />
    <div id="riasec-action-plan"><ActionChapter report={report} locale={locale} interestOnly /></div>
  </div>;
}
