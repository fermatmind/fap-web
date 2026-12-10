import Link from "next/link";
import { hollandFlagshipCopy, type HollandFlagshipLocale } from "@/lib/tests/hollandFlagshipCopy";
import styles from "./holland-landing-sections.module.css";

const designRoles = ["industrial-designers", "graphic-designers"] as const;
const scoringExamples = [[10, 0], [38, 70], [39, 72.5], [50, 100]] as const;
const activityMinutes = [4, 6, 8, 2] as const;

function destinations(locale: HollandFlagshipLocale) {
  const root = `/${locale}`;
  return {
    sample: `${root}/reports/samples/holland`,
    compare: `${root}/career/compare?c1=${designRoles[0]}&c2=${designRoles[1]}`,
    worksheet: `${root}/career/interest-worksheet#my-worksheet`,
  };
}

export function HollandSampleAndCase({ locale }: { locale: HollandFlagshipLocale }) {
  const t = hollandFlagshipCopy[locale];
  const links = destinations(locale);
  return <section className={styles.flagship} data-holland-case aria-labelledby="holland-fixed-iar">
    <div className={styles.sampleIntro}>
      <div>
        <p className={styles.kicker}>{t.sampleKind}</p>
        <h3 id="holland-fixed-iar">{t.sampleTitle}</h3>
        <p>{t.sampleText}</p>
      </div>
      <dl className={styles.sampleScores} aria-label={t.sampleTitle}>
        {([["I", 75], ["A", 75], ["R", 70]] as const).map(([letter, score]) =>
          <div key={letter}><dt>{letter}</dt><dd>{score}</dd></div>)}
      </dl>
    </div>
    <Link className={styles.flagshipLink} href={links.sample} prefetch={false}>{t.sampleLink}</Link>
    <div className={styles.caseBody}>
      <h3>{t.caseTitle}</h3>
      <p>{t.caseText}</p>
      <div className={styles.roleGrid}>
        {t.jobs.map(([name, task, output], index) => <article key={name}>
          <p className={styles.kicker}>{output}</p>
          <h4><Link href={`/${locale}/career/jobs/${designRoles[index]}`} prefetch={false}>{name}</Link></h4>
          <p>{task}</p>
        </article>)}
      </div>
      <ul className={styles.links}>
        <li><Link href={links.compare} prefetch={false}>{t.compareLink}</Link></li>
        <li><Link href={links.worksheet} prefetch={false}>{t.worksheetLink}</Link></li>
        <li><a href="#holland-advising">{t.lessonLink}</a></li>
      </ul>
    </div>
  </section>;
}

export function HollandAdvisingActivity({ locale }: { locale: HollandFlagshipLocale }) {
  const t = hollandFlagshipCopy[locale];
  const links = destinations(locale);
  const minuteLabel = { en: "min", zh: "分钟", "zh-TW": "分鐘" }[locale];
  return <section id="holland-advising" className={styles.flagship} data-holland-advising aria-labelledby="holland-advising-heading">
    <h3 id="holland-advising-heading">{t.lessonTitle}</h3>
    <p>{t.lessonIntro}</p>
    <ol className={styles.activitySteps}>
      {t.lessonSteps.map(([label, prompt], index) => <li key={label}>
        <span className={styles.minute}>{activityMinutes[index]} {minuteLabel}</span>
        <div><h4>{label}</h4><p>{prompt}</p></div>
      </li>)}
    </ol>
    <p className={styles.readingNote}>{t.lessonDetail}</p>
    <ul className={styles.links}>
      <li><Link href={links.sample} prefetch={false}>{t.sampleLink}</Link></li>
      <li><Link href={links.compare} prefetch={false}>{t.compareLink}</Link></li>
      <li><Link href={links.worksheet} prefetch={false}>{t.worksheetLink}</Link></li>
    </ul>
  </section>;
}

export function HollandScoringCard({ locale }: { locale: HollandFlagshipLocale }) {
  const t = hollandFlagshipCopy[locale];
  return <div className={styles.flagship} data-holland-scoring>
    <h3 id="faq-riasec-calculation">{t.methodTitle}</h3>
    <p>{t.methodIntro}</p>
    <div className={styles.scoringGrid}>
      <div>
        <p className={styles.kicker}>{t.formulaLabel}</p>
        <p className={styles.formula}><var>P</var> = 100 × (<var>S</var> − 10) ÷ 40</p>
        <p>{t.worked}</p>
      </div>
      <table className={styles.scoreTable}>
        <thead><tr><th scope="col">{t.rawLabel}</th><th scope="col">{t.convertedLabel}</th></tr></thead>
        <tbody>{scoringExamples.map(([raw, converted]) => <tr key={raw}><td>{raw}</td><td>{converted}</td></tr>)}</tbody>
      </table>
    </div>
    <dl className={styles.scoringNotes}>
      <div><dt>{t.tieTitle}</dt><dd>{t.tieText}</dd></div>
      <div><dt>{t.nearTitle}</dt><dd>{t.nearText}</dd></div>
      <div><dt>{t.limitTitle}</dt><dd>{t.limitText}</dd></div>
      <div><dt>{t.poolTitle}</dt><dd>{t.poolText}</dd></div>
    </dl>
    <a className={styles.flagshipLink} href="https://www.onetcenter.org/reports/IP_Manual.html">{t.sourceLabel}</a>
  </div>;
}
