import { iqCopy } from "@/content/iq-master/entries/iq";
import {targets} from "../decision/targets";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { catalog, iqLayout } from "../master/catalog";
import labels from "@/content/tests/iq-master/layout.zh.json";
import {MasterSection as Section,MasterQuestions,MasterFinish,CoreMasterOpening} from "../master/CoreMasterShell";
import Link from "next/link";
import type { ReactNode } from "react";
import { globalHistoryAtlasPath } from "@/lib/entertainment/global-history/config";
import { LibraryBig, Shapes, ChartSpline, Timer, Award, Microscope, ArrowRight, BadgeCheck, ClipboardList, BookOpenText, Check, ChartNoAxesColumnIncreasing, Puzzle } from "lucide-react";
import { iqAnMetadataCopy, iqAnNavigation, localizedIqAnScoreExplanations, iqAnText, localizedIqAnFaq, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { iqFiveReferenceRows } from "@/lib/iq/landingFivePreview";
import { iqGuideSources } from "@/lib/tests/iqLandingGuide";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";
import { buildIqResultPresentation } from "@/lib/iq/presentation";
import { IqDistribution } from "./IqReadingCharts";
import { IqClassicTests } from "./IqClassicTests";
import { IqReportPairs } from "./IqReportPairs";
import { IqCareerChart } from "./IqCareerChart";
import { IqAbilityMap } from "./IqAbilityMap";
import { IqTaskProfile } from "./IqTaskProfile";
import { IqAccuracyExample } from "./IqAccuracyExample";
import { IqPracticePattern } from "./IqPracticePattern";
import { IqInlineStart } from "./IqInlineStart";
import { IqLandingReading } from "./IqLandingReading";
import { IqSampleFigure } from "../flagship/sections/IqSampleFigure";
import styles from "./iq-an-landing.module.css";

const scoreShares = (locale: IqAnLocale) => [
  [iqCopy.scoreShares.text[locale], 2.3],
  [iqCopy.scoreShares.text2[locale], 13.6],
  [iqCopy.scoreShares.text3[locale], 68.3],
  [iqCopy.scoreShares.text4[locale], 13.6],
  [iqCopy.scoreShares.text5[locale], 2.3],
] as const;
const historyTimeline = (locale: IqAnLocale) => [
  ["1905", iqCopy.historyTimeline.text[locale], iqCopy.historyTimeline.text2[locale]],
  ["1912", iqCopy.historyTimeline.text3[locale], iqCopy.historyTimeline.text4[locale]],
  ["1916", iqCopy.historyTimeline.text5[locale], iqCopy.historyTimeline.text6[locale]],
  ["1938", iqCopy.historyTimeline.text7[locale], iqCopy.historyTimeline.text8[locale]],
  ["1939", iqCopy.historyTimeline.text9[locale], iqCopy.historyTimeline.text10[locale]],
  [iqCopy.historyTimeline.text11[locale], iqCopy.historyTimeline.text12[locale], iqCopy.historyTimeline.text13[locale]],
] as const;
const getSample = (locale: IqAnLocale) => buildIqResultPresentation({ locale: locale === "en" ? "en" : "zh", reportData: buildIqMixed52Example(), resultData: null, locked: false });

// Matches the published v1.1 report sample in the scoring release.
const scoringSample = { version: "iq52-irt-v1.1", score: 110, interval: "100–119" } as const;
const diagramSource = "https://www.personality-project.org/revelle/publications/condon.icar.14.pdf";
function AgeRatioChart({ locale }: { locale: IqAnLocale }) {
  return (
    <svg className={styles.ageRatio} viewBox="0 0 600 238" role="img" aria-label={iqCopy.AgeRatioChart.aria_label[locale]}>
      <defs>
        <linearGradient id="iq-age-bar">
          <stop stopColor="#245aff" /><stop offset="1" stopColor="#8252eb" />
        </linearGradient>
      </defs>
      {[iqCopy.AgeRatioChart.text[locale], iqCopy.AgeRatioChart.text3[locale]].map((label, i) => (
        <g key={label} transform={`translate(24 ${50 + i * 110})`}>
          <text fill="#465573">{label}</text>
          <text x={440 + i * 88} textAnchor="end" fill={i ? "#244de1" : "#465573"} fontWeight="650">{i ? 12 : 10} {iqCopy.AgeRatioChart.text4[locale]}</text>
          <rect y="19" width="528" height="16" rx="8" fill="#e8edfa" />
          <rect y="19" width={440 + i * 88} height="16" rx="8" fill={i ? "url(#iq-age-bar)" : "#8da9fa"} />
        </g>
      ))}
    </svg>
  );
}

export function IqAnLanding({ takeHref, locale }: { takeHref: string | null; locale: IqAnLocale }) {
  const samplePath = `/${locale}/reports/samples/iq52`;
  const navigation = iqAnNavigation(locale);
  const headings = Object.fromEntries(navigation.map(({ id, question }) => [id, question]));
  const privacyPath = `/${locale}/privacy`;
  const score = scoringSample.score;
  const destination = takeHref ? `${takeHref}${takeHref.includes("?") ? "&" : "?"}skin=iq-an` : null;
  const renderStart = (label = iqCopy.renderStart.text[locale]) => destination ? <a className={styles.cta} href="#take-the-test">{label} {<ArrowRight size={19} strokeWidth={2.2} aria-hidden />}</a> : null;
  const history = <IqLandingReading part="history" locale={locale}
      historyNavigation=<IqTopics locale={locale} />
      historyIntro={<p className={styles.sectionQuestion}>{headings["iq-historical-estimates"]}</p>}
      historyNarrative={<>
        <p>{iqCopy.history.historyNarrative[locale]}<strong>{iqCopy.history.historyNarrative2[locale]}</strong></p>
        <p>{iqCopy.history.historyNarrative3[locale]}</p>
      </>} />;
  const start = renderStart();
  const opening=iqLayout[locale];
  const { ui } = catalog[locale];
  const { title, summary } = iqAnMetadataCopy(locale);
  const path = `/${locale}/tests/${SCALE_CANONICAL_SLUG_MAP.IQ_RAVEN}`;
  return <div className={styles.page} data-iq-an-preview={locale} data-iq-master={locale==="zh"?"iq":undefined}>
    <JsonLd id="iq-webpage" data={buildWebPageJsonLd({ path, locale, title, description: summary })} />
    <JsonLd id="iq-breadcrumb" data={buildBreadcrumbJsonLd([
      { name: ui.home, path: locale === "zh" ? "/" : `/${locale}` },
      { name: ui.tests, path: `/${locale}/tests` },
      { name: opening.iqCrumb, path },
    ])} />
    <CoreMasterOpening product="iq" locale={locale} headerId="choose-version"
      actions={<>{renderStart(opening.iqStart)}<Link href={samplePath}>{opening.iqSample} <ArrowRight size={17} aria-hidden /></Link></>}
      sample={<IqSampleFigure locale={locale} score={score}/>}
      start={<section className={styles.starter} id="take-the-test" aria-label={opening.iqArea}>
        {destination?<IqInlineStart takeHref={destination} locale={locale} editorial />:<p role="status">{opening.iqUnavailable}</p>}
      </section>} nav={navigation}/>
    <Section id="why-take" question={headings["why-take"]} title={iqCopy["why-take"].title[locale]}>
      <div className={styles.split}>
        <div className={styles.whyCopy}>
          {<>
            <p>{iqCopy["why-take"].text[locale]} <strong>{iqCopy["why-take"].text3[locale]}</strong>{iqCopy["why-take"].text4[locale]}</p>
            <p>{iqCopy["why-take"].text5[locale]}<strong>{iqCopy["why-take"].text6[locale]}</strong>{iqCopy["why-take"].text7[locale]}</p>
            <ul className={styles.checks}>
              <li><Check size={17} aria-hidden /><span><strong>{iqCopy["why-take"].text8[locale]}</strong>{iqCopy["why-take"].text9[locale]}<a href="#how-it-works">{iqCopy["why-take"].text10[locale]}</a></span></li>
              <li><Check size={17} aria-hidden /><span><strong>{iqCopy["why-take"].text11[locale]}</strong>{iqCopy["why-take"].text12[locale]}<a href="#iq-score-ranges">{iqCopy["why-take"].text13[locale]}</a>{iqCopy["why-take"].text14[locale]}</span></li>
              <li><Check size={17} aria-hidden /><span><strong>{iqCopy["why-take"].text15[locale]}</strong>{iqCopy["why-take"].text16[locale]}<a href="#why-us">{iqCopy["why-take"].text17[locale]}</a>{iqCopy["why-take"].text18[locale]}</span></li>
              <li><Check size={17} aria-hidden /><span><strong>{iqCopy["why-take"].text19[locale]}</strong>{iqCopy["why-take"].text20[locale]}<a href={samplePath}>{iqCopy["why-take"].text21[locale]} </a></span></li>
            </ul>
          </>}
        </div>
        <div className={`${styles.instrument} ${styles.whyInstrument}`}>
          <h3 className={styles.instrumentHeading}>{iqCopy["why-take"].text22[locale]}</h3>
          <IqDistribution locale={locale} mode="bands" />
          <dl className={styles.bands} aria-label={iqCopy["why-take"].aria_label[locale]}>
            {scoreShares(locale).map(([label, share]) => <div className={styles.band} data-middle={share === 68.3 || undefined} key={label}>
              <dt>{label}</dt>
              <dd>
                <span className={styles.bandTrack} aria-hidden="true"><span style={{ width: `${share}%` }} /></span>
                <strong>{share.toFixed(1)}%</strong>
              </dd>
            </div>)}
          </dl>
        </div>
      </div>
    </Section>

    {/* 02 · 旗舰 Skill chapters.md。先定义任务与参照，交代历史需求和智商名称的由来，再用时间轴定位出处。 */}
    <Section id="what-is-an-iq-test" question={headings["what-is-an-iq-test"]} title={iqCopy["what-is-an-iq-test"].title[locale]}
      lead={iqCopy["what-is-an-iq-test"].lead[locale]}>
      <div className={styles.iqBasics}>
        <h3 id="iq-history-title">{iqCopy["what-is-an-iq-test"].text[locale]}</h3>
        <p>{iqCopy["what-is-an-iq-test"].text4[locale]}</p>
        <p>{iqCopy["what-is-an-iq-test"].text5[locale]}</p>
        <figure className={styles.historyFigure} aria-labelledby="iq-history-title">
          <ol className={styles.timeline}>
            {historyTimeline(locale).map(([year, title, detail]) => (
              <li key={year}>
                <strong>{year}</strong>
                <div><span>{title}</span><p>{detail}</p></div>
              </li>
            ))}
          </ol>
          <figcaption>
            <a href="https://www.yorku.ca/pclassic/Binet/binet1.htm">{iqCopy["what-is-an-iq-test"].text6[locale]}</a>
            <a href={iqGuideSources.history}>{iqCopy["what-is-an-iq-test"].text7[locale]}</a>
            <a href="https://wellcomecollection.org/works/u6sn2h26">{iqCopy["what-is-an-iq-test"].text8[locale]}</a>
          </figcaption>
        </figure>

        {/* 从成人计分难题引出同龄参照。年龄条说明比值，分布图说明位置，图后再辨析量尺和本站边界。 */}
        <h3 id="iq-score-methods-title">{iqCopy["what-is-an-iq-test"].text9[locale]}</h3>
        <p>{iqCopy["what-is-an-iq-test"].text10[locale]}</p>
        <p>{iqCopy["what-is-an-iq-test"].text11[locale]}</p>
        <figure className={styles.scoreMethods} aria-labelledby="iq-score-methods-title">
          <div className={styles.methodGrid}>
            <article className={styles.ratioMethod}>
              <h4>
                {(
                  <><span>{iqCopy["what-is-an-iq-test"].text12[locale]}</span>{iqCopy["what-is-an-iq-test"].text13[locale]}</>
                )}
              </h4>
              {(
                <>
                  <p>{iqCopy["what-is-an-iq-test"].text14[locale]}</p>
                  <AgeRatioChart locale={locale} />
                  <div className={styles.calculation}>
                    <div>{iqCopy["what-is-an-iq-test"].text15[locale]}<span>12 ÷ 10 × 100</span></div>
                    <strong>120</strong>
                  </div>
                </>
              )}
            </article>
            <article className={styles.deviationMethod}>
              <h4>
                {(
                  <><span>{iqCopy["what-is-an-iq-test"].text16[locale]}</span>{iqCopy["what-is-an-iq-test"].text17[locale]}</>
                )}
              </h4>
              {(
                <>
                  <p>{iqCopy["what-is-an-iq-test"].text18[locale]}</p>
                  <IqDistribution locale={locale} mode="deviation" />
                  <div className={styles.calculation}>
                    <div>{iqCopy["what-is-an-iq-test"].text19[locale]}<span>100 + 15 × 1</span></div>
                    <strong>115</strong>
                  </div>
                </>
              )}
            </article>
          </div>
          <figcaption>
            <a href="https://pubmed.ncbi.nlm.nih.gov/11992219/">{iqCopy["what-is-an-iq-test"].text20[locale]}</a>
            <a href="https://dictionary.apa.org/deviation-iq">{iqCopy["what-is-an-iq-test"].text21[locale]}</a>
          </figcaption>
        </figure>
        {(
          <>
            {/* Explain the scale before interpreting a score. Keep age norms separate from the IQ52 estimate. */}
            <aside className={styles.scaleNote} aria-labelledby="iq-scale-note">
              <h4 id="iq-scale-note">{iqCopy["what-is-an-iq-test"].text22[locale]}</h4>
              <p>{iqCopy["what-is-an-iq-test"].text23[locale]} <strong>{iqCopy["what-is-an-iq-test"].text24[locale]}</strong>{iqCopy["what-is-an-iq-test"].text25[locale]} <strong>{iqCopy["what-is-an-iq-test"].text26[locale]}</strong>{iqCopy["what-is-an-iq-test"].text27[locale]}<a href="https://www.mensa.org/getting-your-iq-tested-faqs/">{iqCopy["what-is-an-iq-test"].text28[locale]}</a></p>
            </aside>
            <h3>{iqCopy["what-is-an-iq-test"].text29[locale]}</h3>
            <p>{iqCopy["what-is-an-iq-test"].text30[locale]}<a href="#classic-iq-tests">{iqCopy["what-is-an-iq-test"].text31[locale]}</a>{iqCopy["what-is-an-iq-test"].text32[locale]}</p>
            <p>{iqCopy["what-is-an-iq-test"].text33[locale]}<a href="#iq52-scoring-formulas">{iqCopy["what-is-an-iq-test"].text34[locale]}</a>{iqCopy["what-is-an-iq-test"].text35[locale]}</p>
          </>
        )}
      </div>
    </Section>

    <IqLandingReading locale={locale} scoreExplanations={localizedIqAnScoreExplanations(locale)}
      scoreIntro={<p className={styles.sectionQuestion}>{headings["iq-score-ranges"]}</p>}
      part="score" />
    {(
      <Section id="classic-iq-tests" question={headings["classic-iq-tests"]} title={iqCopy["classic-iq-tests"].title[locale]}
        lead={iqCopy["classic-iq-tests"].lead[locale]}>
        <IqClassicTests locale={locale} start={destination && <a href="#take-the-test">{iqCopy["classic-iq-tests"].start[locale]} <ArrowRight size={17} aria-hidden /></a>} />
      </Section>
    )}

    <Section id="how-iq-is-scaled" question={headings["how-iq-is-scaled"]} title={iqCopy["how-iq-is-scaled"].title[locale]} lead={iqCopy["how-iq-is-scaled"].lead[locale]} tone="warm">
      <article className={styles.scoringMethod} id="iq52-scoring-formulas" aria-labelledby="iq52-scoring-title">
        <h3 id="iq52-scoring-title">{iqCopy["how-iq-is-scaled"].text[locale]}</h3>
        <p>{iqCopy["how-iq-is-scaled"].text4[locale]}</p>
        <dl>
          <div><dt>{iqCopy["how-iq-is-scaled"].text5[locale]}</dt><dd><code>Pⱼ(θ) = cⱼ + (1 − cⱼ) / [1 + exp(−aⱼ × (θ − bⱼ))]</code></dd></div>
          <div><dt>{iqCopy["how-iq-is-scaled"].text6[locale]} </dt><dd><code>100 + 15 × θ̂</code></dd></div>
          <div><dt>{iqCopy["how-iq-is-scaled"].text7[locale]}</dt><dd><code>(100 + 15 × θ̂) ± 1.96 × 15 × SE</code></dd></div>
        </dl>
        <p>{iqCopy["how-iq-is-scaled"].text8[locale]}</p>
        <p><strong>{scoringSample.version}</strong> · {iqCopy["how-iq-is-scaled"].text9[locale]} <Link href={samplePath}>{iqCopy["how-iq-is-scaled"].text10[locale]} </Link></p>
      </article>
      <div className={styles.instrument}><IqDistribution locale={locale} mode="scale" /><p>{iqCopy["how-iq-is-scaled"].text11[locale]}</p></div>
      <IqScaleExample locale={locale} />
    </Section>

    {history}

    <Section id="average-iq-by-age" question={headings["average-iq-by-age"]} title={iqCopy["average-iq-by-age"].title[locale]} lead={iqCopy["average-iq-by-age"].lead[locale]}>
      <IqAgeGuide locale={locale} />
    </Section>

    <Section id="mensa" question={headings["mensa"]} title={iqCopy.mensa.title[locale]} lead={iqCopy.mensa.lead[locale]}>
      <MensaGuide locale={locale} />
    </Section>

    <Section id="how-it-works" question={headings["how-it-works"]} title={iqCopy["how-it-works"].title[locale]} lead={iqCopy["how-it-works"].lead[locale]} tone="dark">
      <IqJourney locale={locale} samplePath={samplePath} start={renderStart(iqCopy["how-it-works"].start[locale])} />
    </Section>

    {<>
      <IqAccuracy locale={locale} samplePath={samplePath} question={headings["online-accuracy"]} start={start} />
      <IqReasons locale={locale} samplePath={samplePath} question={headings["why-us"]} />
    </>}

    <IqScience locale={locale} question={headings["science-frameworks"]} />

    {<>
      <IqCareer locale={locale} question={headings["career-success"]} />
      <IqExperience locale={locale} question={headings.testimonials} samplePath={samplePath} />
    </>}

    <Section id="faq" question={headings["faq"]} title={iqCopy.faq.title[locale]}>
      <MasterQuestions items={localizedIqAnFaq(locale).map(({id,q,a,related_links})=>({
        id:'iq-faq-'+id,q,a,links:<>
          {related_links?.map(link=><Link key={link.href} href={link.href}>{link.label}<ArrowRight size={16} aria-hidden /></Link>)}
          {id==="privacy"&&<div className={styles.faqPrivacy}><Link href={privacyPath}>{iqCopy.faq.items[locale]}</Link></div>}
        </>
      }))}/>
      {start&&<MasterFinish title={iqCopy.faq.title3[locale]} subtitle={iqCopy.faq.subtitle[locale]}
        action={renderStart(iqCopy.faq.action[locale])}
        facts={[iqCopy.faq.facts[locale], iqCopy.faq.facts7[locale], iqCopy.faq.facts8[locale]]}/>}
    </Section>
  </div>;
}


// Keep the worked example beside the matching row. Shares describe the theoretical
// scale only. The IQ52 attempt and its scoring model never enter this illustration.
function IqScaleExample({ locale }: { locale: IqAnLocale }) {
  return <div className={styles.scaleExample}>
    <div className={styles.scaleWalk}>
      <h3>{iqCopy.IqScaleExample.text[locale]}</h3>
      <ol>
        <li><strong>{iqCopy.IqScaleExample.text2[locale]}</strong><p>{iqCopy.IqScaleExample.text3[locale]}</p></li>
        <li><strong>{iqCopy.IqScaleExample.text4[locale]}</strong><p>{iqCopy.IqScaleExample.text5[locale]} <b>z = +1</b>{iqCopy.IqScaleExample.text6[locale]}</p></li>
        <li><strong>{iqCopy.IqScaleExample.text7[locale]}</strong><p>{iqCopy.IqScaleExample.text8[locale]}<b>IQ = 100 + 15 × z</b>{iqCopy.IqScaleExample.text9[locale]}</p></li>
      </ol>
      <div className={styles.scaleEquation}>100 + 15 × 1 = <strong>115</strong></div>
    </div>
    <div className={styles.scaleRead}>
      <table>
        <caption>{iqCopy.IqScaleExample.text10[locale]}</caption>
        <thead><tr><th scope="col">IQ</th><th scope="col">{iqCopy.IqScaleExample.text11[locale]}</th><th scope="col">{iqCopy.IqScaleExample.text12[locale]}</th><th scope="col">{iqCopy.IqScaleExample.text13[locale]}</th></tr></thead>
        <tbody>{iqFiveReferenceRows.map(([score, p, tail]) =>
          <tr key={score} data-example={score === 115 || undefined}>
            <th scope="row">{score}</th>
            <td>{p}</td>
            <td><span className={styles.scaleTrack} aria-hidden="true"><span style={{width:p+"%"}} /></span><span className={styles.scaleValue}>{p}%</span></td>
            <td>{tail}%</td>
          </tr>
        )}</tbody>
      </table>
      <p>{iqCopy.IqScaleExample.text14[locale]} <strong>84.1%</strong> {iqCopy.IqScaleExample.text15[locale]} <strong>15.9%</strong> {iqCopy.IqScaleExample.text16[locale]}</p>
    </div>
  </div>;
}

// These are group comparisons for specific tasks. Do not join them into an
// individual IQ trajectory or treat the ages as scoring cutoffs for IQ52.
function IqAgeGuide({ locale }: { locale: IqAnLocale }) {
  return <div className={styles.ageGuide}>
    <figure className={styles.ageMeans}>
      <figcaption>{iqCopy.IqAgeGuide.text[locale]} <span>{iqCopy.IqAgeGuide.text2[locale]}</span></figcaption>
      <dl>
        {[10, 15, 25, 45, 60, 75].map(age => (
          <div key={age}><dt>{age} {iqCopy.IqAgeGuide.text3[locale]}</dt><dd>100</dd></div>
        ))}
      </dl>
      <p>{iqCopy.IqAgeGuide.text4[locale]}</p>
      <footer>
        <a href="https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/wisc-v/wisc-v-interpretive-report.pdf#page=3">{iqCopy.IqAgeGuide.text5[locale]}</a>
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303744/">{iqCopy.IqAgeGuide.text6[locale]}</a>
      </footer>
    </figure>
    <div className={styles.ageCases}>
      <article>
        <h3>{iqCopy.IqAgeGuide.text7[locale]}</h3>
        <p>{iqCopy.IqAgeGuide.text8[locale]}</p>
      </article>
      <article>
        <h3>{iqCopy.IqAgeGuide.text9[locale]}</h3>
        <p>{iqCopy.IqAgeGuide.text10[locale]}</p>
      </article>
    </div>
    <div id="iq-age-peaks" className={styles.ageResearch}>
      <div>
        <h3>{iqCopy.IqAgeGuide.text11[locale]}</h3>
        <p><strong>{iqCopy.IqAgeGuide.text12[locale]}</strong>{iqCopy.IqAgeGuide.text13[locale]}<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4441622/">{iqCopy.IqAgeGuide.text14[locale]}</a>{iqCopy.IqAgeGuide.text15[locale]}</p>
        <p>{iqCopy.IqAgeGuide.text16[locale]}</p>
      </div>
      <figure>
        <figcaption>{iqCopy.IqAgeGuide.text17[locale]}</figcaption>
        <dl>
          <div><dt>{iqCopy.IqAgeGuide.text18[locale]}</dt><dd>{iqCopy.IqAgeGuide.text19[locale]}</dd></div>
          <div><dt>{iqCopy.IqAgeGuide.text20[locale]}</dt><dd>{iqCopy.IqAgeGuide.text21[locale]}</dd></div>
          <div><dt>{iqCopy.IqAgeGuide.text22[locale]}</dt><dd>{iqCopy.IqAgeGuide.text23[locale]}</dd></div>
          <div><dt>{iqCopy.IqAgeGuide.text24[locale]}</dt><dd>{iqCopy.IqAgeGuide.text25[locale]}</dd></div>
        </dl>
        <p>{iqCopy.IqAgeGuide.text26[locale]}</p>
        <p><a href="https://news.mit.edu/2015/brain-peaks-at-different-ages-0306">{iqCopy.IqAgeGuide.text27[locale]}</a></p>
      </figure>
    </div>
  </div>;
}

function MensaGuide({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
const membershipExamples = [
  { name: "Mensa International", short: "Mensa", percentile: 98, share: "2%", score: "130.8", detail: iqCopy.membershipExamples.text[locale], href: "https://www.mensa.org/getting-your-iq-tested-faqs/" },
  { name: "Intertel", short: "Intertel", percentile: 99, share: "1%", score: "134.9", detail: iqCopy.membershipExamples.text2[locale], href: "https://www.intertel-iq.org/join-us" },
  { name: "Triple Nine Society", short: "Triple Nine", percentile: 99.9, share: "0.1%", score: "146.4", detail: iqCopy.membershipExamples.text3[locale], href: "https://www.triplenine.org/WhatisTNS/Constitution.aspx" },
];

const testRoutes = [
  { name: iqCopy.testRoutes.text[locale], label: iqCopy.testRoutes.text2[locale], goal: iqCopy.testRoutes.text3[locale], icon: Puzzle },
  { name: iqCopy.testRoutes.text4[locale], label: iqCopy.testRoutes.text5[locale], goal: iqCopy.testRoutes.text6[locale], icon: BadgeCheck },
  { name: iqCopy.testRoutes.text7[locale], label: iqCopy.testRoutes.text8[locale], goal: iqCopy.testRoutes.text9[locale], icon: ClipboardList },
];
const routeDetails = [
  [iqCopy.routeDetails.text[locale], iqCopy.routeDetails.text2[locale], iqCopy.routeDetails.text3[locale], iqCopy.routeDetails.text4[locale]],
  [iqCopy.routeDetails.text5[locale], iqCopy.routeDetails.text6[locale], iqCopy.routeDetails.text7[locale], iqCopy.routeDetails.text8[locale]],
  [iqCopy.routeDetails.text9[locale], iqCopy.routeDetails.text10[locale], iqCopy.routeDetails.text11[locale], iqCopy.routeDetails.text12[locale]],
  [iqCopy.routeDetails.text13[locale], iqCopy.routeDetails.text14[locale], iqCopy.routeDetails.text15[locale], iqCopy.routeDetails.text16[locale]],
  [iqCopy.routeDetails.text17[locale], iqCopy.routeDetails.text18[locale], iqCopy.routeDetails.text19[locale], iqCopy.routeDetails.text20[locale]],
  [iqCopy.routeDetails.text21[locale], iqCopy.routeDetails.text22[locale], iqCopy.routeDetails.text23[locale], iqCopy.routeDetails.text24[locale]],
  [iqCopy.routeDetails.text25[locale], iqCopy.routeDetails.text26[locale], iqCopy.routeDetails.text27[locale], iqCopy.routeDetails.text28[locale]],
  [iqCopy.routeDetails.text29[locale], iqCopy.routeDetails.text30[locale], iqCopy.routeDetails.text31[locale], iqCopy.routeDetails.text32[locale]],
];


  return <div className={styles.mensaGuide}>
    <div className={styles.thresholdGrid}>
      {membershipExamples.map(({ name, percentile, score, detail, href }) => (
        <article key={name}>
          <strong>{locale === "zh-TW" && <small>百分等級 </small>}{percentile}{locale !== "zh-TW" && <small>{locale === "en" ? "th percentile" : " 百分位"}</small>}</strong>
          <h3><a href={href}>{name} ↗</a></h3>
          <p>{detail}</p>
          <span>{iqCopy.MensaGuide.text[locale]} {score} {iqCopy.MensaGuide.text2[locale]} {percentile === 98 && iqCopy.MensaGuide.text3[locale]}</span>
        </article>
      ))}
    </div>
    <p>{iqCopy.MensaGuide.text4[locale]}<a href="https://www.us.mensa.org/learn/about/mensas-history/">{iqCopy.MensaGuide.text5[locale]}</a>{iqCopy.MensaGuide.text6[locale]}</p>
    <div>
      <h3>{iqCopy.MensaGuide.text7[locale]}</h3>
      <p>{iqCopy.MensaGuide.text8[locale]} <b>{iqCopy.MensaGuide.text9[locale]}</b>{iqCopy.MensaGuide.text10[locale]} <b>{iqCopy.MensaGuide.text11[locale]}</b>{iqCopy.MensaGuide.text12[locale]}</p>
      <p>{iqCopy.MensaGuide.text13[locale]}<a href="https://www.us.mensa.org/join/testscores/qualifying-test-scores/">{iqCopy.MensaGuide.text14[locale]}</a>{iqCopy.MensaGuide.text15[locale]}</p>
    </div>
    <figure className={styles.mensaPeople}>
      <figcaption>{iqCopy.MensaGuide.text16[locale]}</figcaption>
      <dl>
        {membershipExamples.map(({ short, percentile, share, score }) => {
          const count = Math.round((100 - percentile) * 10);
          return <div key={short}>
            <dt>{short}<small>{iqCopy.MensaGuide.text17[locale]} {percentile} {iqCopy.MensaGuide.text18[locale]} {share}</small></dt>
            <dd>
              <svg aria-hidden="true" viewBox="0 0 476 32" fill="currentColor">
                {Array.from({ length: 20 }, (_, index) => (
                  <path key={index} data-lit={index < count} transform={`translate(${index * 24} 0)`}
                    d="M10 0a5 5 0 1 1 0 10 5 5 0 1 1 0-10ZM1 21v-3q0-6 6-6h6q6 0 6 6v3a2 2 0 0 1-4 0v-3h-.5v12a2 2 0 0 1-4 0v-7h-1v7a2 2 0 0 1-4 0V18H5v3a2 2 0 0 1-4 0Z" />
                ))}
              </svg>
              <span><b>{count}</b> {t("人", count === 1 ? " person" : " people", "人")}<small>IQ ≈ {score}</small></span>
            </dd>
          </div>;
        })}
      </dl>
      <p>{iqCopy.MensaGuide.text19[locale]}</p>
    </figure>
    <p>{iqCopy.MensaGuide.text20[locale]}<a href="#iq-score-ranges">{iqCopy.MensaGuide.text21[locale]}</a>{iqCopy.MensaGuide.text22[locale]}<a href="#iq-scale-note">{iqCopy.MensaGuide.text23[locale]}</a>{iqCopy.MensaGuide.text24[locale]}<a href="#iq52-scoring-formulas">{iqCopy.MensaGuide.text25[locale]} </a>{iqCopy.MensaGuide.text26[locale]}<a href="#online-accuracy">{iqCopy.MensaGuide.text27[locale]}</a>{iqCopy.MensaGuide.text28[locale]}</p>
    <div id="iq-test-comparison" className={styles.routeChoice}>
      <h3 id="iq-test-comparison-title">{iqCopy.MensaGuide.text29[locale]}</h3>
      <p>{iqCopy.MensaGuide.text30[locale]}<b>{iqCopy.MensaGuide.text31[locale]}</b>{iqCopy.MensaGuide.text32[locale]}<a href="#classic-iq-tests">{iqCopy.MensaGuide.text33[locale]}</a>{iqCopy.MensaGuide.text34[locale]}</p>
      <table className={styles.routeTable} aria-labelledby="iq-test-comparison-title">
        <thead><tr><th scope="col">{iqCopy.MensaGuide.text35[locale]}</th>{testRoutes.map(({ name, goal, icon: Icon }) =>
          <th scope="col" key={name}><Icon size={23} strokeWidth={1.7} aria-hidden /><strong>{goal}</strong><span>{name}</span></th>
        )}</tr></thead>
        <tbody>{routeDetails.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, i) => <td key={testRoutes[i].name} data-label={testRoutes[i].label}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
      <p className={styles.routeNote}>{iqCopy.MensaGuide.text36[locale]}<a href="https://www.us.mensa.org/join/testing/">{iqCopy.MensaGuide.text37[locale]}</a>{iqCopy.MensaGuide.text38[locale]}<a href="https://www.rochester.us.mensa.org/join-mensa.php/">{iqCopy.MensaGuide.text39[locale]}</a>{iqCopy.MensaGuide.text40[locale]}</p>
    </div>
    <div className={styles.mensaDecision}>
      <h3>{iqCopy.MensaGuide.text41[locale]}</h3>
      <p><b>{iqCopy.MensaGuide.text42[locale]}</b>{iqCopy.MensaGuide.text43[locale]}<a href="https://www.mensa.org/getting-your-iq-tested-faqs/">{iqCopy.MensaGuide.text44[locale]}</a>{iqCopy.MensaGuide.text45[locale]}</p>
      <p>{iqCopy.MensaGuide.text46[locale]}<a href="https://www.us.mensa.org/join/testscores/qualifyingscorefaq/">{iqCopy.MensaGuide.text47[locale]}</a>{iqCopy.MensaGuide.text48[locale]}</p>
    </div>
  </div>;
}

function IqTopics({ locale }: { locale: IqAnLocale }) {
  const atlas = globalHistoryAtlasPath(locale, "cox-1926");
  const byField = (field: string) => `${atlas}?field=${encodeURIComponent(field)}#atlas-rows`;
  const topics = [
    [LibraryBig, iqCopy.topics.text[locale], iqCopy.topics.text2[locale], [
      [iqCopy.topics.text3[locale], atlas], [iqCopy.topics.text4[locale], atlas + "#atlas-method"],
    ]],
    [Shapes, iqCopy.topics.text5[locale], iqCopy.topics.text6[locale], [
      [iqCopy.topics.text7[locale], byField(iqCopy.topics.text8[locale])], [iqCopy.topics.text9[locale], byField(iqCopy.topics.text10[locale])], [iqCopy.topics.text11[locale], byField(iqCopy.topics.text12[locale])],
    ]],
    [ChartSpline, iqCopy.topics.text13[locale], iqCopy.topics.text14[locale], [
      [iqCopy.topics.text15[locale], "#iq-score-ranges"], [iqCopy.topics.text16[locale], "#iq-scale-note"],
    ]],
    [Timer, iqCopy.topics.text17[locale], iqCopy.topics.text18[locale], [
      [iqCopy.topics.text19[locale], "#average-iq-by-age"], [iqCopy.topics.text20[locale], "#iq-age-peaks"],
    ]],
    [Award, iqCopy.topics.text21[locale], iqCopy.topics.text22[locale], [
      [iqCopy.topics.text23[locale], "#mensa"], [iqCopy.topics.text24[locale], "#iq-test-comparison"],
    ]],
    [Microscope, iqCopy.topics.text25[locale], iqCopy.topics.text26[locale], [
      [iqCopy.topics.text27[locale], "#classic-iq-tests"], [iqCopy.topics.text28[locale], "#online-accuracy"],
    ]],
  ] as const;
  return <nav className={styles.iqTopics} id="iq-topics" aria-labelledby="iq-topics-title">
    <h3 id="iq-topics-title">{iqCopy.IqTopics.text[locale]}</h3>
    <ul>{topics.map(([Icon, title, description, links]) => <li key={title}>
      <h4><Icon size={21} aria-hidden />{title}</h4>
      <p>{description}</p>
      <div>{links.map(([label, href]) => href.startsWith("#")
        ? <a key={href} href={href}>{label}</a>
        : <Link key={href} href={href} prefetch={false}>{label}</Link>)}</div>
    </li>)}</ul>
  </nav>;
}

function IqJourney({ locale, samplePath, start }: { locale: IqAnLocale; samplePath: string; start: ReactNode }) {
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <>
    <ol className={styles.iqJourney}>
      <li>
        <h3><span>1</span>{iqCopy.IqJourney.text[locale]}</h3>
        <p>{iqCopy.IqJourney.text2[locale]}</p>
        <IqPracticePattern locale={locale} />
        <small>{iqCopy.IqJourney.text3[locale]}</small>
      </li>
      <li>
        <h3><span>2</span>{iqCopy.IqJourney.text4[locale]}</h3>
        <p>{iqCopy.IqJourney.text5[locale]}</p>
        <div className={styles.scoreExample}>
          <strong>{iqCopy.IqJourney.text6[locale]}</strong>
          <div>{iqCopy.IqJourney.text7[locale]} {sample.correct} / {sample.total} {iqCopy.IqJourney.text8[locale]} <ArrowRight aria-hidden size={16}/><b>{sampleAccuracy}%</b></div>
          <div>{iqCopy.IqJourney.text9[locale]} <ArrowRight aria-hidden size={16}/><b>IQ {scoringSample.score}</b></div>
          <small>{iqCopy.IqJourney.text10[locale]}</small>
        </div>
        <a href="#iq52-scoring-formulas">{iqCopy.IqJourney.text11[locale]} <ArrowRight aria-hidden size={16}/></a>
      </li>
      <li>
        <h3><span>3</span>{iqCopy.IqJourney.text12[locale]}</h3>
        <p>{iqCopy.IqJourney.text13[locale]}</p>
        <div className={styles.reportExample}>
          <strong>{iqCopy.IqJourney.text14[locale]} {scoringSample.score}</strong>
          <small>{iqCopy.IqJourney.text15[locale]} {scoringSample.interval}</small>
          {sample.dimensions.filter(d => d.code === "VSPR" || d.code === "VSI").map(d =>
            <div key={d.code}>{d.code === "VSPR" ? iqCopy.IqJourney.text16[locale] : iqCopy.IqJourney.text17[locale]}
              <i aria-hidden><i style={{width:`${d.percentCorrect}%`}} /></i>
              <b>{d.correct}/{d.total}</b></div>)}
          <small>{iqCopy.IqJourney.text18[locale]}</small>
        </div>
        <Link href={samplePath}>{iqCopy.IqJourney.text19[locale]} <ArrowRight aria-hidden size={16}/></Link>
      </li>
    </ol>
    {start && <div className={styles.journeyEnd}>{start}
      <div>{[iqCopy.IqJourney.text20[locale],iqCopy.IqJourney.text21[locale],iqCopy.IqJourney.text22[locale]].map(item => <span key={item}><Check size={15} aria-hidden/>{item}</span>)}</div>
    </div>}
  </>;
}

function IqAccuracy({ locale, question, start, samplePath }: { locale: IqAnLocale; question: string; start: ReactNode; samplePath: string }) {
  const t = iqAnText(locale);
  const sample = getSample(locale);
  const interval = sample.irt?.interval;
  const score = Number(sample.irt?.label);
  const x = (value: number) => 24 + (value - 90) * 9;
  const rows = sample.dimensions.flatMap(({code, correct, total}) =>
    (code === "VSPR" || code === "WMR") && correct !== null && total && correct < total
      ? [{name: code === "VSPR" ? iqCopy.rows.text[locale] : iqCopy.rows.text2[locale], correct, total}] : []);
  return <Section id="online-accuracy" question={question} title={iqCopy["online-accuracy"].title[locale]}
    lead={iqCopy["online-accuracy"].lead[locale]}>
    <div className={styles.accuracyGuide}>
      {interval && Number.isFinite(score) && <div className={styles.accuracyPair}>
        <div>
          <h3>{iqCopy["online-accuracy"].text[locale]} {score}{iqCopy["online-accuracy"].text4[locale]}</h3>
          <p>{iqCopy["online-accuracy"].text5[locale]}{locale==="zh-TW"?"":" "}<a href={samplePath}>{iqCopy["online-accuracy"].text6[locale]}</a>{iqCopy["online-accuracy"].text7[locale]}{score} {iqCopy["online-accuracy"].text8[locale]}<strong>{iqCopy["online-accuracy"].text9[locale]} {interval.join("–")}{iqCopy["online-accuracy"].text10[locale]}</strong>{iqCopy["online-accuracy"].text11[locale]}</p>
          <p>{iqCopy["online-accuracy"].text12[locale]}</p>
          <a href="#iq52-scoring-formulas">{iqCopy["online-accuracy"].text13[locale]}</a>
        </div>
        <figure className={styles.precisionBand}>
          <strong>{iqCopy["online-accuracy"].text14[locale]}</strong>
          <svg viewBox="0 0 408 166" role="img" aria-label={t(`参考分 ${score}，95% 模型估算区间 ${interval[0]} 至 ${interval[1]} 分`, `Estimated IQ ${score}, 95% model interval ${interval[0]} to ${interval[1]}`, `參考分 ${score}，95% 模型估算區間 ${interval[0]} 至 ${interval[1]} 分`)}>
            <defs><linearGradient id="iqPrecision"><stop stopColor="#245aff"/><stop offset="1" stopColor="#7546e6"/></linearGradient></defs>
            <rect x="24" y="83" width="360" height="10" rx="5" fill="#e0e6fa"/>
            <rect x={x(interval[0])} y="83" width={x(interval[1])-x(interval[0])} height="10" fill="url(#iqPrecision)"/>
            {[90,...interval,130].map(v=><g key={v}>
              <path d={`M${x(v)} 77v22`} stroke={interval.includes(v) ? "#364ee0" : "#a8b3cf"} strokeWidth="2"/>
              <text x={x(v)} y="125" fill={interval.includes(v) ? "#243aa7" : "#63708e"}>{v}</text>
            </g>)}
            <text x={x(score)} y="48" fontSize="42" fontWeight="750" fill="#1d44d7">{score}</text>
            <path d={`M${x(score)} 58V88`} stroke="#2649de" strokeWidth="2"/>
            <circle cx={x(score)} cy="88" r="12" fill="#2957ff" opacity=".18"/>
            <circle cx={x(score)} cy="88" r="7" fill="#2957ff" stroke="white" strokeWidth="3"/>
            <text x="204" y="158" fill="#414e71">{iqCopy["online-accuracy"].text15[locale]}</text>
          </svg>
          <figcaption>{iqCopy["online-accuracy"].text16[locale]}</figcaption>
        </figure>
      </div>}
      <div className={styles.accuracyPair}>
        <div>
          <h3>{iqCopy["online-accuracy"].text17[locale]}</h3>
          <p>{iqCopy["online-accuracy"].text18[locale]}</p>
          <p><strong>{iqCopy["online-accuracy"].text19[locale]}</strong> {iqCopy["online-accuracy"].text20[locale]}</p>
          <p>{iqCopy["online-accuracy"].text21[locale]}</p>
        </div>
        {rows.length === 2 && <IqAccuracyExample locale={locale} rows={rows} />}
      </div>
      <div className={styles.accuracyEvidence}>
        <h3>{iqCopy["online-accuracy"].text22[locale]}</h3>
        <p><a href={iqGuideSources.online}>{iqCopy["online-accuracy"].text23[locale]}</a>{iqCopy["online-accuracy"].text24[locale]}</p>
        <dl>
          <div><dt>{iqCopy["online-accuracy"].text25[locale]}</dt><dd><strong>{iqCopy["online-accuracy"].text26[locale]}</strong>{iqCopy["online-accuracy"].text27[locale]}</dd></div>
          <div><dt>{iqCopy["online-accuracy"].text28[locale]}</dt><dd><strong>{iqCopy["online-accuracy"].text29[locale]}</strong>{iqCopy["online-accuracy"].text30[locale]}</dd></div>
          <div><dt>{iqCopy["online-accuracy"].text31[locale]}</dt><dd><strong>{iqCopy["online-accuracy"].text32[locale]}</strong>{iqCopy["online-accuracy"].text33[locale]}</dd></div>
        </dl>
        <p>{iqCopy["online-accuracy"].text34[locale]}<a href="#iq52-scoring-formulas">{iqCopy["online-accuracy"].text35[locale]}</a>{iqCopy["online-accuracy"].text36[locale]}<a href={samplePath}>{iqCopy["online-accuracy"].text37[locale]}</a>{iqCopy["online-accuracy"].text38[locale]}<a href={iqGuideSources.standards}>{iqCopy["online-accuracy"].text39[locale]}</a>{iqCopy["online-accuracy"].text40[locale]}</p>
      </div>
      <div className={styles.accuracyRepeat}>
        <h3>{iqCopy["online-accuracy"].text41[locale]}</h3>
        <p><strong>{iqCopy["online-accuracy"].text42[locale]}</strong> {iqCopy["online-accuracy"].text43[locale]}</p>
        <div>
          <div><h4>{iqCopy["online-accuracy"].text44[locale]}</h4><p><a href="https://pubmed.ncbi.nlm.nih.gov/17371085/">{iqCopy["online-accuracy"].text45[locale]}</a>{iqCopy["online-accuracy"].text46[locale]}</p></div>
          <div><h4>{iqCopy["online-accuracy"].text47[locale]}</h4><p>{iqCopy["online-accuracy"].text48[locale]}</p></div>
        </div>
      </div>
      <aside><div><strong>{iqCopy["online-accuracy"].text49[locale]}</strong>
        <p>{iqCopy["online-accuracy"].text50[locale]}</p>
        <a href="#iq-test-comparison">{iqCopy["online-accuracy"].text51[locale]}</a></div>{start}</aside>
    </div>
  </Section>;
}

function IqScience({ locale, question }: { locale: IqAnLocale; question: string }) {
  return <Section id="science-frameworks" question={question} title={iqCopy["science-frameworks"].title[locale]} tone="warm"
    lead={iqCopy["science-frameworks"].lead[locale]}>
    <div className={styles.scienceGuide}>
      <div className={styles.scienceIntro}>
        <div>
          <h3>{iqCopy["science-frameworks"].text[locale]}</h3>
          <p>{iqCopy["science-frameworks"].text4[locale]}<strong>{iqCopy["science-frameworks"].text5[locale]}</strong>{iqCopy["science-frameworks"].text6[locale]}<strong>{iqCopy["science-frameworks"].text7[locale]}</strong>{iqCopy["science-frameworks"].text8[locale]}</p>
          <p>{iqCopy["science-frameworks"].text9[locale]} <i>g</i>{iqCopy["science-frameworks"].text10[locale]}</p>
          <p>{iqCopy["science-frameworks"].text11[locale]}</p>
          <a href="https://www.rch.org.au/uploadedFiles/Main/Content/ccch/CCCH-PDP-2015-Sewell-Poulakis-Symeonidis.pdf#page=35">{iqCopy["science-frameworks"].text12[locale]}</a>
        </div>
        <IqAbilityMap locale={locale} />
      </div>
      <div className={styles.sciencePair}>
        <article>
          <h3>{iqCopy["science-frameworks"].text13[locale]}</h3>
          <p>{iqCopy["science-frameworks"].text14[locale]}</p>
          <p>{iqCopy["science-frameworks"].text15[locale]}</p>
          <a href="#classic-iq-tests">{iqCopy["science-frameworks"].text16[locale]}</a>
        </article>
        <article>
          <h3>{iqCopy["science-frameworks"].text17[locale]}</h3>
          <p>{iqCopy["science-frameworks"].text18[locale]}</p>
          <p>{iqCopy["science-frameworks"].text19[locale]}</p>
          <a href={diagramSource}>{iqCopy["science-frameworks"].text20[locale]}</a>
        </article>
      </div>
      <div>
        <h3>{iqCopy["science-frameworks"].text21[locale]}</h3>
        <div className={styles.scienceStudies}>
          <article>
            <h4>{iqCopy["science-frameworks"].text22[locale]}</h4>
            <strong>ρ = 0.54</strong><span>{iqCopy["science-frameworks"].text23[locale]}</span>
            <p>{iqCopy["science-frameworks"].text24[locale]}</p>
            <a href="https://orbilu.uni.lu/handle/10993/38494">{iqCopy["science-frameworks"].text25[locale]}</a>
          </article>
          <article>
            <h4>{iqCopy["science-frameworks"].text26[locale]}</h4>
            <strong>{iqCopy["science-frameworks"].text27[locale]}</strong><span>{iqCopy["science-frameworks"].text28[locale]}</span>
            <p>{iqCopy["science-frameworks"].text29[locale]}</p>
            <a href="https://pubmed.ncbi.nlm.nih.gov/24979188/">{iqCopy["science-frameworks"].text30[locale]}</a>
          </article>
        </div>
      </div>
      <aside>
        <h3>{iqCopy["science-frameworks"].text31[locale]}</h3>
        <p>{iqCopy["science-frameworks"].text32[locale]}<a href="#why-us">{iqCopy["science-frameworks"].text33[locale]}</a>{iqCopy["science-frameworks"].text34[locale]}<a href="#iq52-scoring-formulas">{iqCopy["science-frameworks"].text35[locale]}</a>{iqCopy["science-frameworks"].text36[locale]}</p>
      </aside>
    </div>
  </Section>;
}

function IqReasons({ locale, question, samplePath }: { locale: IqAnLocale; question: string; samplePath: string }) {
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <Section id="why-us" question={question} title={iqCopy["why-us"].title[locale]} tone="warm"
    lead={iqCopy["why-us"].lead[locale]}>
    <div className={styles.reasonLayout}>
      <div>
        <article>
          <Puzzle size={23} aria-hidden/>
          <div><h3>{iqCopy["why-us"].text[locale]}</h3>
            <p>{iqCopy["why-us"].text4[locale]}</p>
            <p>{iqCopy["why-us"].text5[locale]}</p>
            <a href="#science-frameworks">{iqCopy["why-us"].text6[locale]}</a>
          </div>
        </article>
        <article>
          <ChartNoAxesColumnIncreasing size={23} aria-hidden/>
          <div><h3>{iqCopy["why-us"].text7[locale]}</h3>
            <p>{iqCopy["why-us"].text8[locale]} {sample.correct}/{sample.total} {iqCopy["why-us"].text9[locale]} {sampleAccuracy}{iqCopy["why-us"].text10[locale]} {sample.irt?.label}{iqCopy["why-us"].text11[locale]} {sample.irt?.interval?.join("–")}{iqCopy["why-us"].text12[locale]}</p>
            <p>{iqCopy["why-us"].text13[locale]}</p>
            <a href="#iq52-scoring-formulas">{iqCopy["why-us"].text14[locale]}</a>
          </div>
        </article>
        <article>
          <BookOpenText size={23} aria-hidden/>
          <div><h3>{iqCopy["why-us"].text15[locale]}</h3>
            <p>{iqCopy["why-us"].text16[locale]}</p>
            <p>{iqCopy["why-us"].text17[locale]}</p>
            <a href="#online-accuracy">{iqCopy["why-us"].text18[locale]}</a>
          </div>
        </article>
      </div>
      <IqTaskProfile locale={locale} rows={sample.dimensions} />
    </div>
    <div className={styles.reasonFoot}>
      <p><strong>{iqCopy["why-us"].text19[locale]}</strong> {iqCopy["why-us"].text20[locale]}</p>
      <Link href={samplePath}>{iqCopy["why-us"].text21[locale]} <ArrowRight size={18} aria-hidden/></Link>
    </div>
  </Section>;
}

function IqCareer({ locale, question }: { locale: IqAnLocale; question: string }) {
  return <Section id="career-success" question={question} title={iqCopy["career-success"].title[locale]}
    lead={iqCopy["career-success"].lead[locale]}>
    <div className={styles.careerGuide}>
      <div>
        <h3>{iqCopy["career-success"].text[locale]}</h3>
        <p>{iqCopy["career-success"].text4[locale]}</p>
        <p className={styles.careerHint}>{iqCopy["career-success"].text5[locale]}</p>
        <div className={styles.careerGrid}>
          <IqCareerChart locale={locale} kind="performance" />
          <IqCareerChart locale={locale} kind="outcomes" />
        </div>
        <p className={styles.careerNote}>{iqCopy["career-success"].text6[locale]}</p>
      </div>
      <div className={styles.careerGrid}>
        <article>
          <h3>{iqCopy["career-success"].text7[locale]}</h3>
          <p>{iqCopy["career-success"].text8[locale]}</p>
          <p>{iqCopy["career-success"].text9[locale]}{locale==="en"&&<> To explore how you notice and manage your emotions when a customer pushes back, try the <Link href={`/en/tests/${targets.iq}`}>emotional intelligence test</Link>.</>}{locale==="zh-TW"&&<>想了解客戶提出質疑時，自己怎麼察覺和調節情緒，可以做<Link href={`/zh-TW/tests/${targets.iq}`}>情商測驗（EQ）</Link>。</>}{locale==="zh"&&<>{labels.eqContext}<Link href={`/zh/tests/${targets.iq}`}>{labels.eqLink}</Link>。</>}</p>
        </article>
        <article>
          <h3>{iqCopy["career-success"].text10[locale]}</h3>
          <p>{iqCopy["career-success"].text11[locale]} <a href="https://www.criteriacorp.com/candidates/ccat-prep">{iqCopy["career-success"].text12[locale]}</a>{iqCopy["career-success"].text13[locale]}</p>
          <p>{iqCopy["career-success"].text14[locale]}<a href="#why-us">{iqCopy["career-success"].text15[locale]}</a>{iqCopy["career-success"].text16[locale]}</p>
        </article>
      </div>
      <div className={styles.careerAction}>
        <div>
          <h3>{iqCopy["career-success"].text17[locale]}</h3>
          <p>{iqCopy["career-success"].text18[locale]}</p>
          <ol>
            <li><strong>{iqCopy["career-success"].text19[locale]}</strong>{iqCopy["career-success"].text20[locale]}</li>
            <li><strong>{iqCopy["career-success"].text21[locale]}</strong>{iqCopy["career-success"].text22[locale]}</li>
            <li><strong>{iqCopy["career-success"].text23[locale]}</strong>{iqCopy["career-success"].text24[locale]}</li>
          </ol>
          <details>
            <summary>{iqCopy["career-success"].text25[locale]}</summary>
            <p>{iqCopy["career-success"].text26[locale]}</p>
            <p>{iqCopy["career-success"].text27[locale]}</p>
          </details>
        </div>
        <aside>
          <h3>{iqCopy["career-success"].text28[locale]}</h3>
          <p>{iqCopy["career-success"].text29[locale]}</p>
        <ul className={styles.iqPracticeLinks}>
          {[
            ["aptitude-test",iqCopy["career-success"].text30[locale],iqCopy["career-success"].text31[locale]],
            ["abstract-reasoning",iqCopy["career-success"].text32[locale],iqCopy["career-success"].text33[locale]],
            ["logical-reasoning",iqCopy["career-success"].text34[locale],iqCopy["career-success"].text35[locale]],
            ["problem-solving-critical-thinking",iqCopy["career-success"].text36[locale],iqCopy["career-success"].text37[locale]],
            ["situational-judgement",iqCopy["career-success"].text38[locale],iqCopy["career-success"].text39[locale]],
          ].map(([slug,label,time]) => <li key={slug}><Link prefetch={false} href={`/${locale}/tests/explore/${slug}`}>{label}</Link><span>{time}</span></li>)}
        </ul>
        <p>{iqCopy["career-success"].text40[locale]}<Link href={`/${locale}/tests/holland-career-interest-test-riasec`}>{iqCopy["career-success"].text41[locale]}</Link>{iqCopy["career-success"].text42[locale]}</p>
        </aside>
      </div>
    </div>
  </Section>;
}

function IqExperience({ locale, question, samplePath }: { locale: IqAnLocale; question: string; samplePath: string }) {
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <Section id="testimonials" question={question} title={iqCopy.testimonials.title[locale]} tone="warm"
    lead={iqCopy.testimonials.lead[locale]}>
    <div className={styles.reportGuide}>
      <div className={styles.reportSummary}>
        <article>
          <h3>{iqCopy.testimonials.text[locale]}<span>{iqCopy.testimonials.text4[locale]}</span></h3>
          <div><strong>{sample.correct}<small> / {sample.total} {iqCopy.testimonials.text5[locale]} </small></strong><strong>{sampleAccuracy}%</strong></div>
          <p>{iqCopy.testimonials.text6[locale]} {sample.correct} {iqCopy.testimonials.text7[locale]} {sample.total}{iqCopy.testimonials.text8[locale]}</p>
        </article>
        <article>
          <h3>{iqCopy.testimonials.text9[locale]}<span>{iqCopy.testimonials.text10[locale]}</span></h3>
          <div><strong>IQ {sample.irt?.label}</strong><strong>{sample.irt?.interval?.join("–")}<small> {iqCopy.testimonials.text11[locale]}</small></strong></div>
          <p>{iqCopy.testimonials.text12[locale]} {sample.irt?.label}{iqCopy.testimonials.text13[locale]} {sample.correct} {iqCopy.testimonials.text14[locale]}<a href="#iq52-scoring-formulas">{iqCopy.testimonials.text15[locale]}</a>{iqCopy.testimonials.text16[locale]}</p>
        </article>
      </div>
      <IqReportPairs locale={locale} rows={sample.dimensions} />
      <div className={styles.reportEnd}>
        <div><h3>{iqCopy.testimonials.text17[locale]}</h3>
          <p>{iqCopy.testimonials.text18[locale]}<a href="#why-us">{iqCopy.testimonials.text19[locale]}</a>{iqCopy.testimonials.text20[locale]}<a href="#online-accuracy">{iqCopy.testimonials.text21[locale]}</a></p>
        </div>
        <Link href={samplePath}>{iqCopy.testimonials.text22[locale]} <ArrowRight size={17} aria-hidden/></Link>
      </div>
    </div>
  </Section>;
}
