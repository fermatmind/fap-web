import { QuestionnaireReport, type QuestionnaireReportPresentationProps } from "./QuestionnaireReport";
import styles from "./QuestionnaireResultPresentation.module.css";

export function QuestionnaireResultReading({ quizSlug, profile, locale, traditional, headingLevel = 3, idPrefix = "report", showHeadline, showSummary, navigation, mode = "guide", previewSectionIds, sectionSupplement }: QuestionnaireReportPresentationProps & { quizSlug: string }) {
  const candidate = profile.resultReading;
  const reading = candidate?.quizSlug === quizSlug && candidate.profileId === profile.id ? candidate : null;
  const report = <QuestionnaireReport profile={profile} locale={locale} traditional={traditional} headingLevel={headingLevel} idPrefix={idPrefix} showHeadline={showHeadline} showSummary={showSummary} navigation={navigation ?? Boolean(reading)} mode={mode} previewSectionIds={previewSectionIds} sectionSupplement={sectionSupplement} />;
  if (!reading) return report;
  return <div {...{ [`data-${reading.attribute}-result-reading`]: profile.id }}>
    {report}
    {(reading.note || reading.references?.length) ? mode === "result" ? <details className={styles.fullReading}><summary>{locale === "zh" ? (traditional ? "來源與補充說明" : "来源与补充说明") : "Sources and additional notes"}</summary>
      {reading.note && <p className="mt-5 text-sm leading-7">{reading.note[locale]}</p>}
      {reading.references && <ul className={styles.references}>{reading.references.map(reference => <li key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></li>)}</ul>}
    </details> : <>
      {reading.note && <p className="mt-5 text-sm leading-7">{reading.note[locale]}</p>}
      {reading.references && <aside className={styles.references} aria-label={locale === "zh" ? (traditional ? "參考資料" : "参考资料") : "References"}><p className={styles.eyebrow}>{locale === "zh" ? (traditional ? "參考資料" : "参考资料") : "References"}</p><ul>{reading.references.map(reference => <li key={reference.url}><a className="underline" href={reference.url}>{reference.title[locale]}</a></li>)}</ul></aside>}
    </> : null}
  </div>;
}
