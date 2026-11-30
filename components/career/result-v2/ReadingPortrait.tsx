import { getRecoveryCopy, getReportPortrait, portraitGuidance, reportChrome, type Career94ReportLocale } from "@/content/career94/report-copy";
import { band, type DeepReportData, type Shape } from "./model";
import ui from "./result.module.css";
import edition from "./reading.module.css";

export function PortraitHero({ id, title, shape, actions, deskExperiment, locale = "zh" }: {
  id: string;
  title: string;
  shape: Shape;
  actions?: React.ReactNode;
  deskExperiment?: boolean;
  locale?: Career94ReportLocale;
}) {
  const recovery = shape.protected ? getRecoveryCopy(locale) : undefined;
  const copy = recovery ? { title: recovery.title, portrait: recovery.portrait, tension_note: recovery.tension }
    : getReportPortrait(locale, id, title);
  const guidance = portraitGuidance[locale];
  const chrome = reportChrome[locale];
  return <div className={edition.intro} data-portrait-schema="portrait">
    <div className={edition.introTop}>
      <p>{chrome.title}</p>
      {actions && <div className={ui.linkRow}>{actions}</div>}
    </div>
    <div className={edition.hero}>
      <div className={edition.portraitLead}>
        <p>{chrome.portrait}</p>
        <h1>{copy.title}</h1>
      </div>
      <div className={edition.heroCopy}>
        <p className={edition.portraitText} data-chapter-copy="portrait">{copy.portrait}</p>
        {deskExperiment && <div className={edition.portraitImplication} data-portrait-cross-signal>
          <h2>{guidance.deskTitle}</h2>
          <p>{guidance.deskObservation}</p>
          <p>{guidance.deskQuestion}</p>
        </div>}
        <div className={edition.portraitTension}>
          <h2>{recovery?.tensionTitle ?? guidance.tensionTitle}</h2><p>{copy.tension_note}</p>
        </div>
      </div>
    </div>
  </div>;
}

export function Portrait({ report, actions, locale = "zh" }: { report: DeepReportData; actions?: React.ReactNode; locale?: Career94ReportLocale }) {
  const [interestCore] = report.archetype.id.split("_", 1);
  const practical = report.interest.R;
  const physical = report.answers.style.physical_activity;
  const deskExperiment = interestCore.includes("R")
    && practical != null && band(practical) === "high"
    && physical != null && band(physical) === "low";
  return <section id="chapter-1" data-archetype={report.archetype.id} className={edition.portraitChapter}>
    <PortraitHero id={report.archetype.id} title={report.archetype.name_zh} shape={report.shape} actions={actions} deskExperiment={deskExperiment} locale={locale} />
  </section>;
}
