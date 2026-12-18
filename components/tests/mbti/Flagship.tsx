import {
  Check,
  BookOpen,
  ClipboardList,
  Wallet,
  ChartNoAxesColumn,
  Compass,
  Layers,
} from "lucide-react";
import m from "../master/master.module.css";
import type { Copy, Language } from "./copy";
import Link from "next/link";
import { FreeAnswerTarget, ScoreLab, Panels } from "./Reading";
import { People } from "./People";
import { getGroups, Atlas, Distribution, Spectrum, Letters } from "./Figures";
import type { LandingFaq } from "@/lib/tests/assessmentLandingEditorial";
import type { ReactNode } from "react";
import {
  MasterQuestions,
  MasterFinish,
  MasterSection as Section,
} from "../master/CoreMasterShell";
import iq from "../trio/iq-an-landing.module.css";
import styles from "../assessment-landing-editorial.module.css";

function tables(t: Copy["body"]) {
  const jobColumns = [t.role, t.strength, t.strain, t.interview];
  const jobs = [
    [
      "INTJ",
      t.intjRole,
      "computer-systems-analysts",
      t.intjStrength,
      t.intjStrain,
      t.intjInterview,
    ],
    [
      "INTP",
      t.intpRole,
      "data-scientists",
      t.intpStrength,
      t.intpStrain,
      t.intpInterview,
    ],
    [
      "ENTJ",
      t.entjRole,
      "project-management-specialists",
      t.entjStrength,
      t.entjStrain,
      t.entjInterview,
    ],
    [
      "ENTP",
      t.entpRole,
      "management-analysts",
      t.entpStrength,
      t.entpStrain,
      t.entpInterview,
    ],
    [
      "INFJ",
      t.infjRole,
      "school-and-career-counselors",
      t.infjStrength,
      t.infjStrain,
      t.infjInterview,
    ],
    [
      "INFP",
      t.infpRole,
      "editors",
      t.infpStrength,
      t.infpStrain,
      t.infpInterview,
    ],
    [
      "ENFJ",
      t.enfjRole,
      "training-and-development-specialists",
      t.enfjStrength,
      t.enfjStrain,
      t.enfjInterview,
    ],
    [
      "ENFP",
      t.enfpRole,
      "public-relations-specialists",
      t.enfpStrength,
      t.enfpStrain,
      t.enfpInterview,
    ],
    [
      "ISTJ",
      t.istjRole,
      "accountants-and-auditors",
      t.istjStrength,
      t.istjStrain,
      t.istjInterview,
    ],
    [
      "ISFJ",
      t.isfjRole,
      "registered-nurses",
      t.isfjStrength,
      t.isfjStrain,
      t.isfjInterview,
    ],
    [
      "ESTJ",
      t.estjRole,
      "logisticians",
      t.estjStrength,
      t.estjStrain,
      t.estjInterview,
    ],
    [
      "ESFJ",
      t.esfjRole,
      "meeting-convention-and-event-planners",
      t.esfjStrength,
      t.esfjStrain,
      t.esfjInterview,
    ],
    [
      "ISTP",
      t.istpRole,
      "automotive-service-technicians-and-mechanics",
      t.istpStrength,
      t.istpStrain,
      t.istpInterview,
    ],
    [
      "ISFP",
      t.isfpRole,
      "graphic-designers",
      t.isfpStrength,
      t.isfpStrain,
      t.isfpInterview,
    ],
    [
      "ESTP",
      t.estpRole,
      "sales-managers",
      t.estpStrength,
      t.estpStrain,
      t.estpInterview,
    ],
    [
      "ESFP",
      t.esfpRole,
      "photographers",
      t.esfpStrength,
      t.esfpStrain,
      t.esfpInterview,
    ],
  ] as const;
  const nav = [
    {
      id: "what-is-mbti",
      label: t.navDefinition,
    },
    {
      id: "assessment-explore",
      label: t.navAtlas,
    },
    {
      id: "mbti-people",
      label: t.navPeople,
    },
    {
      id: "mbti-variants",
      label: t.navDistribution,
    },
    {
      id: "everyday",
      label: t.navCareers,
    },
    {
      id: "mbti-relationships",
      label: t.navRelations,
    },
    {
      id: "method-and-evidence",
      label: t.navRetest,
    },
    {
      id: "read-report",
      label: t.navReport,
    },
    {
      id: "mbti-evidence",
      label: t.navEvidence,
    },
    {
      id: "assessment-faq",
      label: t.navTools,
    },
  ];

  return { nav, jobs, jobColumns };
}
type Props = {
  copy: Copy;
  lang: Language;
  first: ReactNode;
  report: import("@/lib/mbti/landingReportPreview").MbtiLandingPublicSample & {
    atScore?: number;
  };
  sample: ReactNode;
  quick: boolean;
  deep: boolean;
  sticky: ReactNode;
  entrances: ReactNode;
  repeat: ReactNode;

  faq: LandingFaq[];
};
export function Flagship({
  copy,
  lang,
  first,
  report,
  sample,
  quick,
  deep,
  sticky,
  entrances,
  repeat,

  faq,
}: Props) {
  const t = copy.body;
  const g = copy.guide;
  function note(key: keyof NonNullable<Copy["notes"]>) {
    const entry = copy.notes?.[key];
    if (!entry) return null;
    return (
      <p>
        {entry.text}
        {entry.url && (
          <>
            {" "}
            <a href={entry.url}>{entry.label}</a>
          </>
        )}
      </p>
    );
  }
  const groups = getGroups(copy.figures);
  const { jobs, nav, jobColumns } = tables(t);
  const facts = [
    ...(deep ? [t.fullTime] : []),
    ...(quick ? [t.shortTime] : []),
    t.allFree,
  ];
  const actions =
    quick || deep ? (
      <div className="fm-mbti-main-buttons" data-versions="">
        {repeat}
      </div>
    ) : (
      <p>{t.unavailable}</p>
    );
  return (
    <div className={styles.mbtiPage + " " + "fm-mbti-main-page" + " " + "fm-mbti-fig-visual"}>
      <div
        className={iq.page + " " + m.shared}
        data-iq-an-preview={lang}
        data-iq-master="mbti"
        data-language={lang}
      >
        <header
          data-iq-opening
          id="choose-version"
          className={iq.hero + " " + m.hero}
          data-testid="entry-hero"
        >
          <div className={iq.wrap}>
            <nav aria-label={t.breadcrumb}>
              <a href={copy.homePath}>{copy.home}</a>
              <span>/</span>
              <a href={"/" + lang + "/tests"}>{copy.tests}</a>
              <span>/</span>
              <span aria-current="page">{copy.crumb}</span>
            </nav>
            <div className={iq.heroGrid} data-heading-layout="subtitle">
              <div>
                <h1 className={iq.iqHeadline} data-testid="entry-h1">
                  {copy.heading} <span>{t.headlineSuffix}</span>{" "}
                  <span className={m.subtitle}>{t.lengths}</span>
                </h1>
                <p className={iq.heroIntro}>{t.hook}</p>
                <div className={iq.iqActions + " " + m.actions}>
                  {quick || deep ? entrances : t.unavailable}
                </div>
                <div className={iq.trust}>
                  {facts.map((f) => (
                    <span key={f}>
                      <Check size={15} aria-hidden />
                      {f}
                    </span>
                  ))}
                </div>
                <a href="#mbti-form-choice">{t.compareLengths}</a>
              </div>
              <aside
                data-assessment-chart="report"
                className={iq.reportReference + " " + m.sample}
                id="scored-report-example"
                aria-label={t.example}
              >
                {sample}
              </aside>
            </div>
          </div>
        </header>
        {first && (
          <section
            id="take-the-test"
            className={iq.starter}
            aria-label={t.firstQuestion}
          >
            {first}
          </section>
        )}
        <nav
          className={iq.toc + " " + m.toc}
          aria-label={t.guide}
          data-assessment-slot-nav
          data-iq-opening
        >
          <strong>
            {t.guide} <span>{t.chapterCount}</span>
          </strong>
          <ol>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={"#" + n.id}>{n.label}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div data-master-slot="reading">
          <Section
            id="what-is-mbti"
            slot="01"
            position={1}
            question={t.energyQuestion}
            title={t.definitionTitle}
            lead={t.definitionLead}
          >
            <div className="fm-mbti-main-copy">
              <h3>{t.weekend}</h3>
              <table className="fm-mbti-main-matrix">
                <thead>
                  <tr>
                    <th scope="col">{t.preference}</th>
                    <th scope="col">{t.reaction}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <Letters axis="IE" /> {t.energy}{" "}
                    </th>
                    <td data-label={t.reaction}>{t.energyExample} </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <Letters axis="SN" /> {t.information}{" "}
                    </th>
                    <td data-label={t.reaction}>{t.informationExample} </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <Letters axis="TF" /> {t.decision}{" "}
                    </th>
                    <td data-label={t.reaction}>{t.decisionExample} </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <Letters axis="JP" /> {t.pace}{" "}
                    </th>
                    <td data-label={t.reaction}>{t.paceExample} </td>
                  </tr>
                </tbody>
              </table>
              {g && (
                <>
                  <h3>{g.misread}</h3>
                  <p>{g.meaning}</p>
                </>
              )}
              {note("preference")}
              <p>
                {t.jungLead}{" "}
                <Link
                  prefetch={false}
                  href={`/${lang}/tests/jung-cognitive-functions-test`}
                >
                  {t.jungLink}{" "}
                </Link>
                {t.punctuation}{" "}
              </p>
              <p>{t.suffix} </p>
            </div>
          </Section>
          <Section
            id="assessment-explore"
            slot="02"
            position={2}
            question={t.letterQuestion}
            title={t.atlasTitle}
            lead={t.atlasLead}
          >
            <div className="fm-mbti-main-copy">
              <p>
                {t.percentPrefix} <a href="#mbti-variants">{t.percentSample}</a>
                {t.percentScope}{" "}
              </p>
              <Atlas lang={lang} t={copy.figures} />
              <ReadingTip id="atlas-tip-title" title={t.atlasLabel}>
                <p>{t.atlasExample}</p>
              </ReadingTip>
            </div>
          </Section>
          <Section
            id="mbti-people"
            slot="03"
            position={3}
            question={t.sharedPreference}
            title={t.peopleTitle}
            lead={t.peopleLead}
          >
            <div className="fm-mbti-main-copy">
              <p>{t.peopleNote}</p>
              <People
                lang={lang}
                t={copy.people}
                labels={copy.browser}
                prompt={g?.pairPrompt}
                comparison={
                  g && (
                    <>
                      <h3>{g.pairTitle}</h3>
                      <div className="fm-mbti-guide-duo">
                        {note("curie")}
                        {note("austen")}
                      </div>
                    </>
                  )
                }
                picks={copy.picks}
              />
            </div>
          </Section>
          <Section
            id="mbti-variants"
            slot="04"
            position={4}
            question={t.rarityQuestion}
            title={t.distributionTitle}
            lead={t.distributionLead}
          >
            <div className="fm-mbti-main-copy">
              <Distribution t={copy.figures} />
              {g && <h3>{g.sampleTitle}</h3>}
              <p>
                {t.source}{" "}
                <a href="https://onlinelibrary.wiley.com/doi/full/10.1002/jcad.70006">
                  {t.erfordTable}{" "}
                </a>
                {t.samplesScope}{" "}
              </p>
              {g && (
                <div className="fm-mbti-guide-duo">
                  <div>
                    <h3>{g.sampleA}</h3>
                    {note("samples")}
                  </div>
                  <div>
                    <h3>{g.sampleB}</h3>
                    {note("sampling")}
                  </div>
                </div>
              )}
              <h3>{t.variantsTitle}</h3>
              <p>{t.variantsText} </p>
              {note("variants")}
            </div>
          </Section>
          <Section
            id="everyday"
            slot="05"
            position={5}
            question={t.workQuestion}
            title={t.navCareers}
            lead={t.careerLead}
          >
            <div className="fm-mbti-main-copy">
              <p>{t.jobExamples} </p>

              <Panels label={t.careerGroups} labels={groups}>
                {groups.map((group, i) => (
                  <table key={group} className="fm-mbti-main-matrix">
                    <thead>
                      <tr>
                        {jobColumns.map((column) => (
                          <th key={column} scope="col">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {jobs
                        .slice(i * 4, i * 4 + 4)
                        .map(([type, job, slug, ...fields]) => (
                          <tr key={type}>
                            <th scope="row">
                              {type}{" "}
                              <Link
                                prefetch={false}
                                href={`/${lang}/career/jobs/${slug}`}
                              >
                                {job}
                              </Link>
                            </th>
                            {fields.map((value, j) => (
                              <td
                                key={jobColumns[j + 1]}
                                data-label={jobColumns[j + 1]}
                              >
                                {value}
                              </td>
                            ))}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                ))}
              </Panels>
              <ReadingTip id="job-fit-tip-title" title={t.jobFitTitle}>
                <p>{t.jobFitExercise}</p>
              </ReadingTip>
              {note("work")}
              {note("interests")}
              <p>
                {t.jobFitNote}{" "}
                <Link
                  prefetch={false}
                  href={`/${lang}/tests/career-planning-and-work-style-test`}
                >
                  {t.takeCareer}{" "}
                </Link>{" "}
                ·{" "}
                <Link prefetch={false} href={`/${lang}/career`}>
                  {t.careerLibrary}{" "}
                </Link>
              </p>
            </div>
          </Section>
          <Section
            id="mbti-relationships"
            slot="06"
            position={6}
            question={t.spaceQuestion}
            title={t.relationshipsTitle}
            lead={t.relationshipsLead}
          >
            <div className="fm-mbti-main-copy">
              <p>{g?.sceneIntro ?? t.relationshipsNote}</p>
              <Panels
                label={t.coupleExamples}
                labels={["INTJ × ENFP", "INFP × INFJ", "ISTJ × ESTP"]}
              >
                {(
                  [
                    [
                      ["INTJ", "ENFP"],
                      t.searchTitle,
                      t.searchStory,
                      t.searchReply,
                    ],
                    [
                      ["INFP", "INFJ"],
                      t.anniversaryTitle,
                      t.anniversaryStory,
                      t.anniversaryReply,
                    ],
                    [["ISTJ", "ESTP"], t.rainTitle, t.rainStory, t.rainReply],
                  ] as const
                ).map(([pair, title, story, reply], i) => (
                  <figure key={title} className="fm-mbti-main-scene">
                    <figcaption>
                      <h3>{title}</h3>
                      <p>{story}</p>
                    </figcaption>
                    <div className="fm-mbti-main-dialogue">
                      {pair.map((code, j) => (
                        <div key={code}>
                          <b>{code}</b>
                          <span>{t.thoughts[i * 2 + j]}</span>
                        </div>
                      ))}
                      <div className="fm-mbti-main-gap">
                        <b>{t.gapLabel}</b>
                        <span>{t.sceneGaps[i]}</span>
                      </div>
                    </div>
                    <blockquote>
                      <b>{t.replyLabel}</b>
                      {reply}
                    </blockquote>
                  </figure>
                ))}
              </Panels>
              <h3>{t.conversations}</h3>
              {g ? (
                <div className="fm-mbti-guide-steps">
                  {[
                    [t.timing, t.timingTrap, t.timingReply],
                    [t.support, t.supportTrap, t.supportReply],
                    [t.planning, t.planningTrap, t.planningReply],
                  ].map(([title, trap, reply]) => (
                    <div key={title}>
                      <strong>{title}</strong>
                      <p className="fm-mbti-guide-trap">{trap}</p>
                      <blockquote>{reply}</blockquote>
                    </div>
                  ))}
                </div>
              ) : (
                <table className="fm-mbti-main-matrix">
                  <thead>
                    <tr>
                      <th scope="col">{t.disagreement}</th>
                      <th scope="col">{t.unhelpful}</th>
                      <th scope="col">{t.helpful}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">{t.timing}</th>
                      <td data-label={t.unhelpful}>{t.timingTrap}</td>
                      <td data-label={t.helpful}>{t.timingReply} </td>
                    </tr>
                    <tr>
                      <th scope="row">{t.support}</th>
                      <td data-label={t.unhelpful}>{t.supportTrap}</td>
                      <td data-label={t.helpful}>{t.supportReply} </td>
                    </tr>
                    <tr>
                      <th scope="row">{t.planning}</th>
                      <td data-label={t.unhelpful}>{t.planningTrap} </td>
                      <td data-label={t.helpful}>{t.planningReply} </td>
                    </tr>
                  </tbody>
                </table>
              )}
              {note("repair")}
              {g && (
                <>
                  <h3>{g.coupleTitle}</h3>
                  <p>{t.relationshipsNote}</p>
                  {note("couples")}
                </>
              )}
            </div>
          </Section>
          <Section
            id="method-and-evidence"
            slot="07"
            position={7}
            question={t.selfQuestion}
            title={t.retestTitle}
            lead={t.retestLead}
          >
            <div className="fm-mbti-main-copy">
              {!g && (
                <>
                  <h3>{t.checksTitle}</h3>
                  <Checks t={t} />
                  <p>{t.setting}</p>
                </>
              )}
              <h3>{t.scoringTitle}</h3>
              <p>{t.scoringLead} </p>
              <ScoreLab t={copy.reading} />
              {g && (
                <div className="fm-mbti-guide-duo">
                  <div>
                    <h3>{g.near}</h3>
                    {note("flip")}
                  </div>
                  <div>
                    <h3>{g.far}</h3>
                    {note("retest")}
                  </div>
                </div>
              )}
              {g && (
                <>
                  <h3>{t.checksTitle}</h3>
                  <ol className="fm-mbti-guide-steps">
                    {[
                      [t.context, t.contextTrap, t.contextPrompt],
                      [t.time, t.timeTrap, t.timePrompt],
                      [t.evidence, t.evidenceTrap, t.evidencePrompt],
                    ].map(([title, trap, prompt]) => (
                      <li key={title}>
                        <strong>{title}</strong>
                        <p>{trap}</p>
                        <p>{prompt}</p>
                      </li>
                    ))}
                  </ol>
                  <p>{t.setting} </p>
                </>
              )}
              <ReadingTip id="score-tip-title" title={t.calcTitle}>
                <p>{t.formula}</p>
                {note("score")}
              </ReadingTip>
            </div>
          </Section>
          <Section
            id="read-report"
            slot="08"
            position={8}
            question={t.lengthQuestion}
            title={t.reportTitle}
            lead={t.reportLead}
          >
            <div className="fm-mbti-main-copy">
              <div className="fm-mbti-main-report">
                <div>
                  <h3>
                    {g && report.code + " · "}
                    {t.simulation}
                  </h3>
                  <Spectrum
                    scores={g ? [...report.scores, report.atScore] : undefined}
                  />
                </div>
                <div>
                  <Panels
                    label={t.chapters}
                    labels={[t.traits, t.career, t.growth, t.relationships]}
                  >
                    <div>
                      {g && (
                        <>
                          <blockquote className="fm-mbti-guide-excerpt">
                            {report.chapters[0]}
                          </blockquote>
                          <strong className="fm-mbti-guide-hint">{g.tryIt}</strong>
                        </>
                      )}
                      <p>{t.traitsExample} </p>
                    </div>
                    <div>
                      {g && (
                        <>
                          <blockquote className="fm-mbti-guide-excerpt">
                            {report.chapters[1]}
                          </blockquote>
                          <strong className="fm-mbti-guide-hint">{g.tryIt}</strong>
                        </>
                      )}
                      <p>{t.careerExample} </p>
                    </div>
                    <div>
                      {g && (
                        <>
                          <blockquote className="fm-mbti-guide-excerpt">
                            {report.chapters[2]}
                          </blockquote>
                          <strong className="fm-mbti-guide-hint">{g.tryIt}</strong>
                        </>
                      )}
                      <p>{t.growthExample} </p>
                    </div>
                    <div>
                      {g && (
                        <>
                          <blockquote className="fm-mbti-guide-excerpt">
                            {report.chapters[3]}
                          </blockquote>
                          <strong className="fm-mbti-guide-hint">{g.tryIt}</strong>
                        </>
                      )}
                      <p>{t.relationshipExample} </p>
                    </div>
                  </Panels>
                  <p>
                    <Link
                      prefetch={false}
                      href={`/${lang}/reports/samples/mbti`}
                    >
                      {t.sampleLink}{" "}
                    </Link>
                  </p>
                </div>
              </div>
              <div id="mbti-form-choice">
                {g && <h3>{g.versionsTitle}</h3>}
                <table className="fm-mbti-main-matrix" id="version-comparison">
                  <thead>
                    <tr>
                      <th scope="col">{t.version}</th>
                      <th scope="col">{t.duration}</th>
                      <th scope="col">{t.composition}</th>
                      <th scope="col">{t.guidance}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">{t.fullVersion}</th>
                      <td data-label={t.duration}>{t.fullDuration}</td>
                      <td data-label={t.composition}>113 + 31</td>
                      <td data-label={t.guidance}>{t.fullAudience} </td>
                    </tr>
                    <tr>
                      <th scope="row">{t.shortVersion}</th>
                      <td data-label={t.duration}>{t.shortDuration}</td>
                      <td data-label={t.composition}>73 + 20</td>
                      <td data-label={t.guidance}>{t.shortAudience} </td>
                    </tr>
                  </tbody>
                </table>
                <p>
                  {t.freeNote}
                  {t.extraItems}{" "}
                </p>
                {!g && (
                  <p>
                    {t.validation}{" "}
                    <a href="https://doi.org/10.1037/1040-3590.12.1.102">
                      {t.smith}{" "}
                    </a>{" "}
                    ·{" "}
                    <a href="https://doi.org/10.1016/j.jrp.2017.02.004">
                      {t.soto}{" "}
                    </a>
                  </p>
                )}
                {actions}
              </div>
            </div>
          </Section>
          <Section
            id="mbti-evidence"
            slot="09"
            position={9}
            question={t.officialQuestion}
            title={t.researchTitle}
            lead={t.researchLead}
          >
            <div className="fm-mbti-main-copy">
              <ol className="fm-mbti-main-timeline" id="mbti-history">
                <li>
                  <b>1921–1923</b>
                  {t.jungHistory}{" "}
                </li>
                <li>
                  <b>1943</b>
                  {t.myersHistory}{" "}
                </li>
                <li>
                  <b>1962</b>
                  {t.revisionHistory}{" "}
                </li>
                <li>
                  <b>1977</b>
                  {t.formG}{" "}
                </li>
                <li>
                  <b>1998–2001</b>
                  {t.formMQ}{" "}
                </li>
                <li>
                  <b>2018</b>
                  {t.globalHistory}{" "}
                </li>
              </ol>
              <div className="fm-mbti-guide-editions">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{t.comparison}</th>
                      <th scope="col">
                        <BookOpen aria-hidden="true" />
                        {t.official}
                      </th>
                      <th scope="col">
                        <Layers aria-hidden="true" />
                        {t.fermat}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        <ClipboardList aria-hidden="true" />
                        {t.forms}
                      </th>
                      <td>
                        <FormLengths
                          items={[
                            ["Step I", 92],
                            ["Step II", 143],
                            ["Form M", 93],
                          ]}
                        />
                        {t.officialForms}
                      </td>
                      <td>
                        <FormLengths
                          items={[
                            [t.shortVersion, 93],
                            [t.fullVersion, 144],
                          ]}
                        />
                        {t.fermatForms}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <Wallet aria-hidden="true" />
                        {t.cost}
                      </th>
                      <td>{t.officialCost}</td>
                      <td>{t.fermatCost}</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <ChartNoAxesColumn aria-hidden="true" />
                        {t.result}
                      </th>
                      <td>{t.officialResult}</td>
                      <td>{t.fermatResult}</td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <Compass aria-hidden="true" />
                        {t.usage}
                      </th>
                      <td>{t.officialUsage}</td>
                      <td>{t.fermatUsage}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                <a href="https://www.themyersbriggs.com/en-us/support/mbti-facts">
                  {t.timelineLink}{" "}
                </a>{" "}
                ·{" "}
                <a href="https://eu.themyersbriggs.com/-/media/Files/PDFs/FAQs/FAQ-MBTI-Global-Assessment-2024.pdf">
                  {t.globalLink}{" "}
                </a>
              </p>
              <h3>{t.consistencyTitle}</h3>
              {g ? (
                <>
                  <div className="fm-mbti-guide-duo">
                    <div>
                      <h4>{g.sameDay}</h4>
                      <p>
                        <a href="https://doi.org/10.1002/jcad.70006">
                          {t.erford}
                        </a>
                        {t.erfordFindings}{" "}
                      </p>
                      {note("reliability")}
                    </div>
                    <div>
                      <h4>{g.repeatTitle}</h4>
                      <figure className="fm-mbti-guide-interval">
                        <div aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </div>
                        <figcaption>
                          <span>65% · {g.match}</span>
                          <span>28% · {g.partial}</span>
                          <span>7% · {g.other}</span>
                        </figcaption>
                      </figure>
                      {note("manual")}
                      <p>{g.criterion}</p>
                    </div>
                  </div>
                  <div className="fm-mbti-guide-duo">
                    <div>
                      <h4>{g.split}</h4>
                      {note("validity")}
                      <p>
                        <a href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">
                          {t.mccrae}{" "}
                        </a>
                        {t.mccraeFindings}{" "}
                      </p>
                    </div>
                    <div>
                      <h4>{g.applies}</h4>
                      <p>{g.scope}</p>
                      <p>
                        {t.validation}{" "}
                        <a href="https://doi.org/10.1037/1040-3590.12.1.102">
                          {t.smith}{" "}
                        </a>{" "}
                        ·{" "}
                        <a href="https://doi.org/10.1016/j.jrp.2017.02.004">
                          {t.soto}{" "}
                        </a>
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p>
                    <a href="https://doi.org/10.1002/jcad.70006">{t.erford}</a>
                    {t.erfordFindings}{" "}
                  </p>
                  {note("reliability")}
                  {note("manual")}
                  {note("validity")}
                  <p>
                    <a href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">
                      {t.mccrae}{" "}
                    </a>
                    {t.mccraeFindings}{" "}
                  </p>
                </>
              )}
            </div>
          </Section>
        </div>
        <Section
          slot="10"
          position={10}
          id="assessment-faq"
          testId="section-faq"
          question={t.moreQuestion}
          title={t.toolsTitle}
        >
          <FreeAnswerTarget />
          <div id="assessment-choice" className="fm-mbti-main-copy">
            <p>{t.toolsLead} </p>
            <table className="fm-mbti-main-matrix">
              <thead>
                <tr>
                  <th scope="col">{t.tool}</th>
                  <th scope="col">{t.items}</th>
                  <th scope="col">{t.benefit}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <a href="#read-report">MBTI</a>
                  </th>
                  <td data-label={t.items}>{t.mbtiItems}</td>
                  <td data-label={t.benefit}>{t.mbtiBenefit} </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link
                      prefetch={false}
                      href={`/${lang}/tests/jung-cognitive-functions-test`}
                    >
                      {t.jung}{" "}
                    </Link>
                  </th>
                  <td data-label={t.items}>{t.jungItems}</td>
                  <td data-label={t.benefit}>{t.jungBenefit} </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link
                      prefetch={false}
                      href={`/${lang}/tests/big-five-personality-test-ocean-model`}
                    >
                      {t.bigFive}{" "}
                    </Link>
                  </th>
                  <td data-label={t.items}>{t.bigFiveItems}</td>
                  <td data-label={t.benefit}>{t.bigFiveBenefit} </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link
                      prefetch={false}
                      href={`/${lang}/tests/disc-behavioral-style-test`}
                    >
                      DISC
                    </Link>
                  </th>
                  <td data-label={t.items}>{t.discItems}</td>
                  <td data-label={t.benefit}>{t.discBenefit} </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Link
                      prefetch={false}
                      href={`/${lang}/tests/career-planning-and-work-style-test`}
                    >
                      Career94
                    </Link>
                  </th>
                  <td data-label={t.items}>{t.careerItems}</td>
                  <td data-label={t.benefit}>{t.careerBenefit} </td>
                </tr>
              </tbody>
            </table>
            {note("tools")}
            <h3>{t.faqTitle}</h3>
          </div>
          <MasterQuestions
            initiallyOpen={3}
            items={faq.map((f, i) => ({
              q: f.question,
              a: f.answer,
              id: i === 1 ? "faq-free" : undefined,
            }))}
          />
          <MasterFinish
            className={m.end}
            title={t.closingTitle}
            subtitle={t.closingLead}
            action={actions}
            facts={facts}
          />
        </Section>
        {sticky}
      </div>
    </div>
  );
}

function ReadingTip({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className="fm-mbti-main-readingTip" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      {children}
    </aside>
  );
}

function Checks({ t }: { t: Copy["body"] }) {
  return (
    <table className="fm-mbti-main-matrix">
      <thead>
        <tr>
          <th scope="col">{t.check}</th>
          <th scope="col">{t.influence}</th>
          <th scope="col">{t.prompt}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">{t.context}</th>
          <td data-label={t.influence}>{t.contextTrap} </td>
          <td data-label={t.prompt}>{t.contextPrompt} </td>
        </tr>
        <tr>
          <th scope="row">{t.time}</th>
          <td data-label={t.influence}>{t.timeTrap} </td>
          <td data-label={t.prompt}>{t.timePrompt} </td>
        </tr>
        <tr>
          <th scope="row">{t.evidence}</th>
          <td data-label={t.influence}>{t.evidenceTrap} </td>
          <td data-label={t.prompt}>{t.evidencePrompt} </td>
        </tr>
      </tbody>
    </table>
  );
}

function FormLengths({ items }: { items: [string, number][] }) {
  return (
    <div className="fm-mbti-guide-lengths" aria-hidden="true">
      {items.map(([name, count]) => (
        <div key={name}>
          <span>
            {name}
            {name.includes(String(count)) ? null : <b>{count}</b>}
          </span>
          <svg viewBox="0 0 144 6" preserveAspectRatio="none">
            <rect width="144" height="6" rx="3" opacity=".1" />
            <rect width={count} height="6" rx="3" />
          </svg>
        </div>
      ))}
    </div>
  );
}
