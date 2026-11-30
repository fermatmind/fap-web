import { getRecoveryCopy, recoveryKeys, reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";
import type { ProtectedReport } from "./model";
import { PortraitHero } from "./ReadingPortrait";
import ui from "./result.module.css";
import edition from "./reading.module.css";

type ProtectedProps = { report: ProtectedReport; locale?: Career94ReportLocale };

export function ProtectedReportContents({ report, locale = "zh" }: ProtectedProps) {
  const copy = getRecoveryCopy(locale);
  return <div className={edition.report} data-protected-report>
    <section id="chapter-1" className={edition.portraitChapter} data-archetype="protected">
      <PortraitHero id="protected" title={copy.title} shape={report.shape} locale={locale} />
    </section>
    {recoveryKeys.map(key => <section id={key} className={`${edition.panel} ${edition.recoveryPanel}`} key={key}>
      <h2>{copy.headings[key]}</h2>
      <p data-chapter-copy={key}>{copy.sections[key]}</p>
    </section>)}
  </div>;
}

export function ProtectedPreview({ report, locale = "zh" }: ProtectedProps) {
  return <div className={ui.preview} lang={reportChrome[locale].language} data-career94-local-preview data-view="protected">
    <main className={ui.width}><ProtectedReportContents report={report} locale={locale} /></main>
  </div>;
}
