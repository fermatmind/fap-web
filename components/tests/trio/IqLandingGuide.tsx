import Link from "next/link";
import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { getIqLandingGuide, iqGuideSources, iqSocieties } from "@/lib/tests/iqLandingGuide";
import styles from "./trio-landing.module.css";

const guideAnchors = [
  "how-it-works", "iq-basics", "iq-score-ranges", "iq-historical-estimates", "iq-scoring",
  "iq-by-age", "iq-mensa", "iq-test-process", "iq-online-accuracy", "faq",
] as const;

export function IqGuideNav({ locale }: { locale: DisplayLocale }) {
  const [label, ...links] = getIqLandingGuide(locale).nav;
  return <nav className={`${styles.wrap} ${styles.iqGuideNav}`} aria-label={label}>
    <strong>{label}</strong>
    <ul>{guideAnchors.map((id, index) => <li key={id}><a href={`#${id}`}>{links[index]}</a></li>)}</ul>
  </nav>;
}

export function IqResultExample({ locale }: { locale: DisplayLocale }) {
  const [title, label, correct, accuracy, note, link] = getIqLandingGuide(locale).example;
  return <aside className={styles.iqExample} aria-labelledby="iq-result-reading-heading">
    <h3 id="iq-result-reading-heading">{title}</h3>
    <p>{label}</p>
    <dl>
      <div><dt>{correct}</dt><dd>34/52</dd></div>
      <div><dt>{accuracy}</dt><dd>65.4%</dd></div>
    </dl>
    <p>{note}</p>
    <a href="#iq-scoring">{link}</a>
  </aside>;
}

export function IqBasics({ locale }: { locale: DisplayLocale }) {
  const { basics } = getIqLandingGuide(locale);
  return <section className={styles.insight} id="iq-basics" aria-labelledby="iq-basics-heading">
    <div className={`${styles.wrap} ${styles.section}`}>
      <h2 id="iq-basics-heading">{basics.title}</h2>
      <p className={styles.lead}>{basics.intro}</p>
      <ol className={styles.iqTimeline}>{basics.timeline.map(([date, title, body]) => <li key={date}>
        <strong>{date}</strong><h3>{title}</h3><p>{body}</p>
      </li>)}</ol>
      <a className={styles.detailLink} href={iqGuideSources.history}>{basics.source}</a>
    </div>
  </section>;
}

const curveBars = Array.from({ length: 61 }, (_, index) => {
  const z = (index - 30) / 10;
  return Math.max(1, 100 * Math.exp(-z * z / 2));
});

export function IqGuideDetails({ locale, canStart, referenceScale, assessmentComparison }: {
  locale: DisplayLocale; canStart: boolean; referenceScale?: ReactNode; assessmentComparison?: ReactNode;
}) {
  const { scoring, age, mensa, process, accuracy } = getIqLandingGuide(locale);
  return <>
    <section className={styles.insight} id="iq-scoring" aria-labelledby="iq-scoring-heading">
      <div className={`${styles.wrap} ${styles.section}`}>
        <h2 id="iq-scoring-heading">{scoring.title}</h2>
        <p className={styles.lead}>{scoring.intro}</p>
        {referenceScale ?? <figure className={styles.iqCurve}>
          <figcaption>{scoring.figure}</figcaption>
          <div className={styles.iqCurveBars} aria-hidden="true">
            {curveBars.map((height, index) => <span key={index} style={{ height: `${height}%` }} data-inner-band={index >= 20 && index <= 40 || undefined} />)}
          </div>
          <div className={styles.iqCurveTicks} aria-hidden="true">
            {[55, 70, 85, 100, 115, 130, 145].map(tick => <span key={tick}>{tick}</span>)}
          </div>
        </figure>}
        <p className={styles.lead}>{scoring.example}</p>
        <a className={styles.detailLink} href={iqGuideSources.scale}>{scoring.source}</a>
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.section}`} id="iq-by-age" aria-labelledby="iq-by-age-heading">
      <h2 id="iq-by-age-heading">{age.title}</h2>
      <p className={styles.lead}>{age.intro}</p>
      <div className={styles.iqGuidePair}>
        {age.points.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <a className={styles.detailLink} href={iqGuideSources.aging}>{age.source}</a>
    </section>

    <section className={styles.insight} id="iq-mensa" aria-labelledby="iq-mensa-heading">
      <div className={`${styles.wrap} ${styles.section}`}>
        <h2 id="iq-mensa-heading">{mensa.title}</h2>
        <p className={styles.lead}>{mensa.intro}</p>
        <ul className={styles.iqSocieties}>{iqSocieties.map(([name, threshold, source]) => <li key={name}>
          <a href={source}><b>{threshold}</b><span>{mensa.percentile}</span><strong>{name}</strong></a>
        </li>)}</ul>
        <p className={styles.lead}>{mensa.note}</p>
        <h3 className={styles.iqComparisonHeading} id="iq-assessment-comparison">{mensa.comparison}</h3>
        {assessmentComparison ?? <div className={styles.tableWrap} role="region" tabIndex={0} aria-labelledby="iq-assessment-comparison">
          <table>
            <thead><tr>{mensa.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>{mensa.rows.map(([name, purpose, result]) => <tr key={name}>
              <th scope="row">{name}</th><td>{purpose}</td><td>{result}</td>
            </tr>)}</tbody>
          </table>
        </div>}
      </div>
    </section>

    <section className={styles.iqProcess} id="iq-test-process" aria-labelledby="iq-test-process-heading">
      <div className={`${styles.wrap} ${styles.section}`}>
        <h2 id="iq-test-process-heading">{process.title}</h2>
        <ol>{process.steps.map(([title, body], index) => <li key={title}>
          <span aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{body}</p>
        </li>)}</ol>
        {canStart && <Link className={styles.cta} href="#choose-version">{process.start}</Link>}
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.section}`} id="iq-online-accuracy" aria-labelledby="iq-online-accuracy-heading">
      <h2 id="iq-online-accuracy-heading">{accuracy.title}</h2>
      <p className={styles.lead}>{accuracy.intro}</p>
      <div className={styles.iqGuidePair}>
        {accuracy.points.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <div className={styles.iqGuideSources}>
        <a className={styles.detailLink} href={iqGuideSources.online}>{accuracy.research}</a>
        <a className={styles.detailLink} href={iqGuideSources.standards}>{accuracy.standards}</a>
      </div>
    </section>
  </>;
}
