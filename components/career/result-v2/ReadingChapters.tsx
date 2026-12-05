import type { ReactNode } from "react";
import { getLocalizedHistoryCase, historyChrome } from "@/content/career94/historyCopy";
import { environmentAxes, environmentChrome, environmentConditions, environmentContextField, environmentContextValue,
  environmentReadings, getLocalizedEnvironmentProfile } from "@/content/career94/environmentCopy";
import { getEnglishFallbackRequirement, getEnglishReferenceQuestion, getEnglishRoleAngle, getEnglishRoleCategory,
  getEnglishRoleReference, getEnglishRoleWarning } from "@/content/career94/englishRoleEvidence";
import { getTraditionalReferenceQuestion, getTraditionalRoleAngle, getTraditionalRoleCategory,
  getTraditionalRoleEvidence, getTraditionalRoleWarning } from "@/content/career94/traditionalRoleEvidence";
import { interestOverviewCopy, interestReadingChrome } from "@/content/career94/interest-report-copy";
import { getReportRoleTitle, roleChapterChrome } from "@/content/career94/localizedRoleCopy";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import { getLocalizedContextInsight, getLocalizedProfileInsights, insightChapterTitle } from "@/content/career94/insightCopy";
import { getReportReference, reportReferences } from "@/content/career94/reportReferences";
import { choiceCopy, getLocalizedChoiceProfile, type ChoiceLocale } from "@/content/career94/choiceCopy";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Layers3, ListChecks, SlidersHorizontal } from "lucide-react";
import { getLocalizedInterestReadings } from "@/content/career94/localizedInterestReadings";
import { getRoleProfileAngles, roleDecisionCopy, roleReferenceQuestions } from "@/content/career94/role-decisions.zh-CN";
import { teamWorkflow } from "@/content/career94/work-environment.zh-CN";
import { actionPlanPeriods } from "@/content/career94/strategy-action.zh-CN";
import { actionChapterCopy, getLocalizedActionPlan } from "@/content/career94/actionChapterCopy";
import { band, displayScore, interestCodeSummary, isSpecialized, RIASEC_DIMENSIONS, rankInterests, readingRoles, type DeepReportData, type Direction } from "./model";
import { interestIcons } from "./interestIcons";
import { hollandChapterCopy } from "@/content/career94/hollandChapterCopy";
import { CareerLink } from "./JobEvidence";
import { ReadingActions } from "./ReadingActions";
import { getLocalizedRoleReadingEvidence } from "./roleReadingEvidence";
import { SectionHeading } from "./ReportControls";
import { getCareerChoiceCriteria, getPersonalJobCriteria } from "./readingStrategy";
import { selectInsights } from "./selectInsights";
import { career94Insights } from "@/content/career94/insights.zh-CN";
import ui from "./result.module.css";
import edition from "./reading.module.css";

function DimensionBar({ code, score }: { code: typeof RIASEC_DIMENSIONS[number]; score: number | null }) {
  return <span className={edition.dimensionBar} data-dimension={code} aria-hidden="true">
    {score != null && <span style={{ width: `${displayScore(score)}%` }} />}
  </span>;
}

export function InterestOverview({ report, locale = "zh" }: { report: DeepReportData; locale?: Career94ReportLocale }) {
  const copy = interestOverviewCopy[locale];
  const { ranked, complete, codes } = interestCodeSummary(report.interest, report.shape);
  const thirdScore = ranked[2]?.score ?? 0;
  const hasCode = codes.length > 0;
  return <div className={edition.interestProfile} data-reading-overview>
    <ul className={edition.interestScoreRows} aria-label={copy.scores}>
      {RIASEC_DIMENSIONS.map(code => {
        const score = report.interest[code];
        const Icon = interestIcons[code];
        return <li key={code} data-dimension={code}>
          <span className={edition.interestScoreName}><Icon size={21} strokeWidth={1.65} aria-hidden="true" />{copy.labels[code][0]}</span>
          <DimensionBar code={code} score={score} />
          <strong data-unscored={score == null ? true : undefined}>{score == null ? copy.unscored : displayScore(score)}</strong>
        </li>;
      })}
    </ul>
    <aside className={edition.interestSummary} aria-labelledby="interest-summary-title">
      <h3 id="interest-summary-title">{hasCode ? copy.code : copy.distribution}</h3>
      {hasCode ? <div className={edition.interestCodeLayout}>
        <div className={edition.interestCode}>
          <p data-interest-code>{codes.join("")}</p>
          <div className={edition.interestCodeAccents} aria-hidden="true">
            {RIASEC_DIMENSIONS.map(code => <span key={code} data-dimension={code}
              data-highlighted={codes.includes(code) || undefined} />)}
          </div>
        </div>
        <ol className={edition.interestLeading} aria-label={copy.leading}>
          {codes.map(code => {
            const Icon = interestIcons[code];
            return <li key={code} data-dimension={code}><Icon size={19} strokeWidth={1.65} aria-hidden="true" />{copy.labels[code][0]}</li>;
          })}
        </ol>
      </div> : <>
        <p className={edition.interestSpread}>{!complete ? copy.incomplete : report.shape.flat ? copy.flat : copy.tied}</p>
        <p className={edition.interestSummaryNote}>{!complete ? copy.incompleteNote
          : report.shape.flat ? copy.flatNote(displayScore(ranked[ranked.length - 1].score), displayScore(ranked[0].score))
            : copy.tiedNote(ranked.filter(({ score }) => score >= thirdScore).map(({ code }) => copy.labels[code][0]))}</p>
      </>}
    </aside>
  </div>;
}

type InterestReadingRow = {
  code: typeof RIASEC_DIMENSIONS[number];
  score: number | null;
  level: ReturnType<typeof band> | null;
  context?: string;
  reading: { meaning: string; check: string; contributions: readonly string[]; watchouts: readonly string[] } | null;
};

export function InterestReadingPanel({ rows, locale, preservePrecision = false }: {
  rows: readonly InterestReadingRow[]; locale: Career94ReportLocale; preservePrecision?: boolean;
}) {
  const copy = interestReadingChrome[locale];
  const overview = interestOverviewCopy[locale];
  return <section className={edition.dimensionReadings} aria-labelledby="dimension-readings-title">
      <h3 id="dimension-readings-title" className={edition.dimensionReadingsTitle}>
        <span aria-hidden="true"><Layers3 size={19} strokeWidth={1.7} /></span>
        {copy.title}
      </h3>
      {rows.map(({ code, score, level, reading, context }) => {
        const Icon = interestIcons[code];
        return <article key={code} className={edition.dimensionReading} data-interest-reading={code} data-dimension={code}>
          <div className={edition.dimensionHeading}>
            <span className={edition.dimensionReadingIcon}><Icon size={21} strokeWidth={1.75} aria-hidden="true" /></span>
            <h4 className={edition.dimensionReadingName}>{overview.labels[code][0]} · {overview.labels[code][1]}</h4>
            <span className={edition.dimensionBand}>{level == null ? copy.unscored : `${copy.band[level]} · ${(preservePrecision ? score : displayScore(score))}${copy.points}`}</span>
          </div>
          <div className={edition.dimensionReadingBody}>{reading ? <>
            <DimensionBar code={code} score={score} />
            {context && <p className={edition.dimensionMeaning} data-interest-profile-context>{context}</p>}
            <ul className={edition.dimensionContexts} aria-label={copy.checks}>
              <li>{reading.meaning}</li>
              <li>{reading.check}</li>
            </ul>
            <div className={edition.dimensionDetails}>
              <div>
                <h5>{copy.contributions}</h5>
                <ul role="list">{reading.contributions.map(text => <li key={text}><Check size={15} strokeWidth={2.4} aria-hidden="true" /><span>{text}</span></li>)}</ul>
              </div>
              <div>
                <h5>{copy.watchouts}</h5>
                <ul role="list">{reading.watchouts.map(text => <li key={text}><ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" /><span>{text}</span></li>)}</ul>
              </div>
            </div>
          </> : <p className={edition.dimensionScene}>{copy.observation}</p>}</div>
        </article>;
      })}
  </section>;
}

export function InterestsChapter({ report, locale = "zh" }: { report: DeepReportData; locale?: Career94ReportLocale }) {
  const { contexts, readings } = getLocalizedInterestReadings(locale, report.archetype.id);
  const rows = RIASEC_DIMENSIONS.map<InterestReadingRow>(code => {
    const score = report.interest[code];
    const level = score == null ? null : band(score);
    return { code, score, level, reading: level == null ? null : readings[code][level], context: contexts[code] };
  });
  return <section id="chapter-2" className={ui.section}><SectionHeading number="02" title={interestOverviewCopy[locale].chapterTitle} />
    <InterestOverview report={report} locale={locale} />
    <InterestReadingPanel rows={rows} locale={locale} />
  </section>;
}

export function EnvironmentChapter({ report, locale = "zh", interestOnly = false }: {
  report: DeepReportData; locale?: Career94ReportLocale; interestOnly?: boolean;
}) {
  const copy = environmentChrome[locale];
  const { workRhythms, missingWorkStyle, workConditions, missingWorkCondition, conditionBalance, workSchedule, workflow: workflowCopy } = environmentReadings[locale];
  const profile = getLocalizedEnvironmentProfile(locale, report.archetype.id);
  if (interestOnly) return <section id="chapter-4" className={ui.section}><SectionHeading number="04" title={copy.title} />
    <div className={edition.environmentOverview}>
      <p className={edition.panel} data-unmeasured-work-preferences>{hollandChapterCopy[locale].unmeasured}</p>
    </div>
    <div className={edition.environmentProfile}>
      <article className={edition.panel}>
        <h3>{copy.style}</h3>
        {environmentAxes(locale).map(axis => <div className={edition.axis} key={axis.id} data-reading-axis={axis.id} data-reading-band="missing">
          <h4>{axis.name}</h4><small>{hollandChapterCopy[locale].toVerify}</small>
          <p className={edition.environmentCheck}>{profile.styles[axis.id]}</p>
        </div>)}
      </article>
      <article className={edition.panel}>
        <h3>{copy.conditions}</h3>
        <div className={edition.environmentSchedule}>
          <h4>{copy.schedules}</h4>
          <ul>{hollandChapterCopy[locale].schedule.map(question => <li key={question}>{question}</li>)}</ul>
        </div>
        <dl className={edition.priorities}>{environmentConditions(locale).map(axis => <div key={axis.id} data-reading-condition={axis.id} data-condition-band="missing">
          <dt>{axis.name}</dt><dd className={edition.conditionCopy}>{profile.conditions[axis.id]}</dd>
        </div>)}</dl>
      </article>
    </div>
    <section className={edition.environmentScenarios} aria-labelledby="environment-scenarios-title">
      <h3 id="environment-scenarios-title">{copy.scenarios}</h3>
      <article className={edition.teamWorkflow} data-environment-profile-scene><h4>{profile.title}</h4><p>{profile.scene}</p></article>
    </section>
  </section>;
  const context = report.answers.context;
  const values = [...environmentConditions(locale)].sort((a, b) => (report.answers.value[b.id] ?? -1) - (report.answers.value[a.id] ?? -1));
  const highConditions = values.filter(axis => (report.answers.value[axis.id] ?? -1) >= 75);
  const highCount = highConditions.length;
  const noMissingConditions = values.every(axis => report.answers.value[axis.id] != null);
  const balance = highCount >= 5 ? "many" : highCount > 0 ? "priorities" : noMissingConditions ? "exploratory" : null;

  const rhythms = environmentAxes(locale).map(axis => {
    const score = report.answers.style[axis.id];
    return { axis, score, level: score == null ? null : band(score) } as const;
  });
  const pronounced = rhythms.flatMap(({ axis, score, level }) => score != null && (level === "low" || level === "high")
    ? [{ id: axis.id, name: axis.name, pole: level === "low" ? axis.low : axis.high, strength: Math.abs(score - 50), ...workRhythms[axis.id][level] }] : [])
    .sort((a, b) => b.strength - a.strength);
  const flexible = rhythms.flatMap(({ axis, level }) => level === "neutral"
    ? [{ id: axis.id, name: axis.name, ...workRhythms[axis.id].neutral.flex_guidance }] : []);
  const guidance = [...pronounced, ...(pronounced.length === 0 || flexible.length >= 3 ? flexible.slice(0, 3) : [])];
  const workflow = teamWorkflow(report.answers.style, workflowCopy);
  const examples = guidance.length ? guidance.filter(({ id }) =>
    !workflow || (id !== "coordination" && id !== "method_discretion" && id !== "task_switching"))
    : [{ id: "missing", name: copy.observe, ...missingWorkStyle.guidance }];
  return <section id="chapter-4" className={ui.section}><SectionHeading number="04" title={copy.title} />
    <div className={edition.environmentOverview}>
      {(pronounced.length > 0 || highCount > 0) && <div className={edition.environmentSummary}>
        {pronounced.length > 0 && <div>
          <h3><SlidersHorizontal size={18} aria-hidden="true" />{copy.styleSummary}</h3>
          <p>{pronounced.slice(0, 2).map(item => item.pole).join(" · ")}</p>
        </div>}
        {highCount > 0 && <div>
          <h3><ListChecks size={18} aria-hidden="true" />{copy.priorities}</h3>
          <p>{highConditions.slice(0, 2).map(axis => axis.name).join(" · ")}</p>
        </div>}
      </div>}
      <dl className={edition.contextDetails} data-reading-context aria-label={copy.background}>
        <div><dt>{copy.stageExperience}</dt><dd>{environmentContextValue(locale, "career_stage", context.career_stage)} · {environmentContextValue(locale, "experience", context.experience)}</dd></div>
        {(["education", "exploration_goal", "training_budget", "experience_areas"] as const).map(key => <div key={key}>
          <dt>{key === "training_budget" && report.track === "G" ? copy.currentLearning : environmentContextField(locale, key)}</dt><dd>{environmentContextValue(locale, key, context[key])}</dd>
        </div>)}
      </dl>
    </div>
    <div className={edition.environmentProfile}>
      <article className={edition.panel}>
        <h3>{copy.style}</h3>
        <p className={edition.environmentKey}>{copy.styleKey}</p>
        {rhythms.map(({ axis, score, level }) => <div className={edition.axis} key={axis.id} data-reading-axis={axis.id} data-reading-band={level ?? "missing"}>
          <h4>{axis.name}</h4><small>{level == null ? missingWorkStyle.label : `${displayScore(score)} · ${level === "neutral" ? copy.neutral : level === "low" ? axis.low : axis.high}`}</small>
          {level != null && <div className={edition.axisRange}>
            <div className={edition.scale} aria-hidden="true"><i style={{ left: `${displayScore(score)}%` }} /></div>
            <span data-active={level === "low" || undefined}>{axis.low}</span><span data-active={level === "high" || undefined}>{axis.high}</span>
          </div>}
          <p className={edition.rhythmCopy}>{level == null ? missingWorkStyle.slider_note : workRhythms[axis.id][level].slider_note}</p>
          {level != null && <p className={edition.environmentCheck} data-environment-style-check={axis.id}>{profile.styles[axis.id]}</p>}
        </div>)}
      </article>
      <article className={edition.panel}>
        <h3>{copy.conditions}</h3>
        <div className={edition.environmentSchedule} data-reading-schedule>
          <h4>{copy.schedules}</h4>
          <ul>
            <li data-context-schedule="night_shifts" data-unavailable={context.night_shifts === "cannot" || undefined}>{workSchedule.night_shifts[context.night_shifts ?? "missing"]}</li>
            <li data-context-schedule="travel" data-unavailable={context.travel === "cannot" || undefined}>{workSchedule.travel[context.travel ?? "missing"]}</li>
          </ul>
        </div>
        <p className={edition.environmentKey}>{copy.conditionKey}</p>
        <dl className={edition.priorities}>{values.map(axis => {
        const score = report.answers.value[axis.id];
        const level = score == null ? null : score >= 75 ? "high" : "tradeoff";
        return <div key={axis.id} data-reading-condition={axis.id} data-condition-band={level ?? "missing"}>
          <dt>{axis.name}</dt>
          <dd className={edition.conditionScore}>{level == null ? missingWorkCondition.label : `${displayScore(score)} · ${level === "high" ? copy.high : copy.tradeoff}`}</dd>
          <dd className={edition.conditionCopy}>{level == null ? missingWorkCondition.note : workConditions[axis.id][level]}
            {level != null && <span className={edition.environmentCheck} data-environment-condition-check={axis.id}>{profile.conditions[axis.id]}</span>}
          </dd>
        </div>;
      })}</dl>
        {balance && <p className={edition.conditionBalance} data-condition-balance={balance}>{conditionBalance[balance]}</p>}
      </article>
    </div>
    <section className={edition.environmentScenarios} aria-labelledby="environment-scenarios-title">
      <h3 id="environment-scenarios-title">{copy.scenarios}</h3>
      <article className={edition.teamWorkflow} data-environment-profile-scene data-team-workflow={workflow ? true : undefined}>
        <h4>{profile.title}</h4>
        <p>{profile.scene}</p>
        {workflow && <dl>{workflow.map(({ label, text }) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>}
      </article>
      {examples.map(item => <article key={item.id} data-work-scenario={item.id}>
        <h4>{item.name}</h4>
        <dl className={edition.scenarioDetails}>
          <div><dt>{copy.thrive}</dt><dd data-environment-guidance="thrive">{item.thrive_env}</dd></div>
          <div><dt>{copy.friction}</dt><dd data-environment-guidance="friction">{item.friction_trigger}</dd></div>
          <div><dt>{copy.adjust}</dt><dd data-environment-guidance="adjust">{item.micro_adjustment}</dd></div>
        </dl>
      </article>)}
      {report.track === "G" && <article><h4>{copy.currentJob}</h4><p>{copy.currentJobNote}</p></article>}
    </section>
  </section>;
}

function RoleHeading({ job, label, rank, needsCheck, locale = "zh" }: {
  job: Direction; label: string; rank?: number; needsCheck?: boolean; locale?: Career94ReportLocale;
}) {
  return <header className={edition.roleHeader}>
    <div className={edition.roleTitleRow}>
      <h4>{rank && <span className={edition.roleRank} aria-hidden="true">{rank}</span>}{getReportRoleTitle(locale, job)}</h4>
      <span className={edition.roleBadge} data-role-badge data-priority={rank ? true : undefined} data-needs-check={needsCheck || undefined}>{label}</span>
    </div>
  </header>;
}

function roleWarning(locale: Career94ReportLocale, warning: string, deskCheck?: string) {
  if (locale === "en") return getEnglishRoleWarning(warning, deskCheck);
  if (locale === "zh-TW") return getTraditionalRoleWarning(warning, deskCheck);
  return warning.startsWith("你偏向案头处理") && deskCheck ? deskCheck : warning.replace(/（\d+）/gu, "");
}

function RoleComparison({ report, jobs, locale, interestOnly }: {
  report: DeepReportData; jobs: readonly Direction[]; locale: Career94ReportLocale; interestOnly: boolean;
}) {
  const chrome = roleChapterChrome[locale];
  const angles = getRoleProfileAngles(report.archetype.id);
  const ranked = rankInterests(report.interest);
  const leading = report.shape.flat ? [] : ranked.slice(0, report.shape.label === "首位近分并列" ? 2 : 1);
  return <div className={edition.roleList}>
    {jobs.map((job, index) => {
      const copy = job.recommendation ? roleDecisionCopy[job.slug] : undefined;
      const notes = job.reading?.notes;
      const evidence = getLocalizedRoleReadingEvidence(locale, job);
      if (!evidence) throw new Error(`Missing Career94 role evidence: ${locale}/${job.slug}`);
      const { task, trial, check: trialCheck } = evidence;
      const localized = locale === "zh" ? undefined : evidence;
      const angle = !interestOnly && job.recommendation ? (
        locale === "en" ? getEnglishRoleAngle(report.archetype.id, job.slug)
          : locale === "zh-TW" ? getTraditionalRoleAngle(report.archetype.id, job.slug) : angles[job.slug]
      ) : undefined;
      const tradeoff = localized && "tradeoff" in localized ? localized.tradeoff : copy && "tradeoff" in copy ? copy.tradeoff : notes?.tradeoff ?? notes?.repetitive;
      const skills = (localized && "skills" in localized ? localized.skills : job.reading?.skills) ?? [];
      const warnings = job.warnings.map(warning => roleWarning(locale, warning));
      const nightShiftRisk = ["network-and-computer-systems-administrators", "web-administrators", "computer-network-support-specialists"]
        .includes(job.slug) && report.answers.context.night_shifts === "cannot";
      const mainInterestGap = leading.length > 0
        && !leading.some(({ code }) => job.recommendation?.activities.includes(code));
      const mainInterests = leading.map(({ code }) => interestOverviewCopy[locale].labels[code][1]);
      const label = nightShiftRisk ? chrome.schedule : mainInterestGap ? chrome.interest : report.shape.flat ? chrome.flat : chrome.priority;
      const rank = !report.shape.flat && !mainInterestGap && !nightShiftRisk ? index + 1 : undefined;

      return <article key={job.slug} className={edition.roleCard} data-reading-job={job.slug} data-role-variant="primary">
        <RoleHeading job={job} label={label} rank={rank} needsCheck={nightShiftRisk || mainInterestGap} locale={locale} />
        <div className={edition.roleCell}>
          {nightShiftRisk && <p className={edition.roleConstraint} data-role-gate="schedule">{chrome.night}</p>}
          {(task || angle || mainInterestGap) && <div data-role-fit>
            <h5>{chrome.task}</h5>
            {task && <p>{task}</p>}
            {mainInterestGap && <p data-role-interest-gap>{chrome.gap(mainInterests)}</p>}
            {angle && <p data-role-profile-angle><strong>{chrome.angle}</strong> {angle}</p>}
          </div>}
          {(tradeoff || job.warnings.length > 0) && <div data-role-decision>
            <h5>{chrome.tradeoff}</h5>
            {tradeoff && <p>{tradeoff}</p>}
            {warnings.map(warning => <p key={warning}>{warning}</p>)}
          </div>}
          <div data-role-trial><h5>{chrome.trial}</h5><p>{trial}</p>
            {trialCheck && <p data-trial-check><strong>{chrome.trialCheck}</strong> {trialCheck}</p>}
          </div>
        </div>
        <footer className={edition.roleFooter}>
          {skills.length > 0 && <ul className={edition.roleSkills} aria-label={chrome.skills} role="list">
            {skills.slice(0, 3).map(skill => <li key={skill}>{skill}</li>)}
          </ul>}
          <CareerLink job={job} locale={locale} />
        </footer>
      </article>;
    })}
  </div>;
}

function RoleReferences({ jobs, locale }: { jobs: readonly Direction[]; locale: Career94ReportLocale }) {
  const chrome = roleChapterChrome[locale];
  return <div className={edition.roleList}>
    {jobs.map(job => {
      const copy = job.recommendation ? roleDecisionCopy[job.slug] : undefined;
      const entry = job.recommendation?.entry;
      const fallback = job.reading?.notes?.tradeoff ?? job.questions[0];
      const majorBound = entry === "major_bound";
      const advanced = entry === "advanced" || isSpecialized(job);
      const originalRequirement = majorBound ? roleChapterChrome.zh.majorBound
        : advanced ? roleChapterChrome.zh.advanced : fallback ?? roleChapterChrome.zh.unverified;
      const alternate = job.questions.findIndex(question => question.trim() && question !== originalRequirement);
      const translated = locale === "zh-TW" ? getTraditionalRoleEvidence(job.slug) : undefined;
      const reference = locale === "en" ? getEnglishRoleReference(job.slug)
        : translated ? translated.reference : copy && "revisit" in copy ? copy : undefined;
      const requirement = majorBound ? chrome.majorBound
        : advanced ? chrome.advanced
          : (locale === "zh" ? fallback : locale === "en" ? getEnglishFallbackRequirement(job) : translated?.fallbackRequirement) ?? chrome.unverified;
      const roleQuestion = locale === "en" ? getEnglishReferenceQuestion(job.slug, alternate)
        : translated ? getTraditionalReferenceQuestion(job.slug) ?? translated.questions?.[alternate]
          : roleReferenceQuestions[job.slug] ?? job.questions[alternate];
      const warnings = job.warnings.map(warning => roleWarning(locale, warning, reference?.deskCheck));
      const categories = locale === "en" ? job.categories.map(getEnglishRoleCategory)
        : locale === "zh-TW" ? job.categories.map(getTraditionalRoleCategory) : job.categories;

      return <article key={job.slug} className={edition.roleCard} data-reading-job={job.slug} data-role-variant="reference">
        <RoleHeading job={job} label={chrome.reference} locale={locale} />
        <div className={edition.roleCell} data-role-revisit><h5>{chrome.prerequisite}</h5><p>{reference?.revisit ?? requirement}</p>
          {roleQuestion && <p data-role-verify><strong>{chrome.example}</strong> {roleQuestion}</p>}
          {categories.length > 0 && <p className={edition.cardMeta}>{chrome.majors} · {categories.join(locale === "en" ? " / " : "、")}</p>}
          {warnings.map(warning => <p key={warning} className={edition.cardMeta}>{warning}</p>)}
        </div>
        <footer className={edition.roleFooter}><CareerLink job={job} locale={locale} /></footer>
      </article>;
    })}
  </div>;
}

export function RolesChapter({ report, locale = "zh", interestOnly = false }: {
  report: DeepReportData; locale?: Career94ReportLocale; interestOnly?: boolean;
}) {
  const chrome = roleChapterChrome[locale];
  const { primary, secondary } = readingRoles(report.directions);
  return <section id="chapter-3" className={ui.section}><SectionHeading number="03" title={chrome.title} />
    {(primary.length > 0 || secondary.length > 0) && <div className={edition.roleMap}>
      {primary.length > 0 && <><h3 className={edition.roleGroupHeading}>{report.shape.flat ? chrome.flatGroup : chrome.primaryGroup}</h3><RoleComparison report={report} jobs={primary} locale={locale} interestOnly={interestOnly} /></>}
      {secondary.length > 0 && <><h3 className={edition.roleGroupHeading}>{chrome.referenceGroup}</h3><RoleReferences jobs={secondary} locale={locale} /></>}
    </div>}
    {primary.length === 0 && secondary.length === 0 && <p className={edition.panel}>{chrome.empty}</p>}
  </section>;
}

const outside = { target: "_blank", rel: "noopener noreferrer" } as const;
export function StrategyChapter({ report, locale = "zh", interestOnly = false }: {
  report: DeepReportData; locale?: ChoiceLocale; interestOnly?: boolean;
}) {
  const copy = choiceCopy[locale];
  const { budget, incomeMatters } = getCareerChoiceCriteria(report, locale);
  const criteria = getPersonalJobCriteria(report, locale);
  const profile = getLocalizedChoiceProfile(locale, report.archetype.id);
  return <section id="chapter-5" className={ui.section}><SectionHeading number="05" title={copy.title} />
    <div className={edition.choiceSheet}>
      <section className={edition.choiceStandards} aria-labelledby="job-criteria-title">
        <h3 id="job-criteria-title">{copy.criteria}</h3>
        <p className={edition.readingFocus}>{interestOnly ? hollandChapterCopy[locale].criteria : copy.intro}</p>
        <dl>{criteria.map(({ kind, label, question }) => <div key={kind}
          data-choice-criterion={kind}
          data-choice-limits={kind === "limits" ? true : undefined}
          data-choice-pending={kind === "pending" ? true : undefined}>
          <dt>{label}</dt><dd>{question}</dd>
        </div>)}</dl>
      </section>
      {copy.sections.map(({ key, title }) => (
        <section key={key} className={edition.choiceReading}
          data-choice-pressure={key === "pressure" ? true : undefined}
          data-choice-team={key === "team" ? true : undefined}
          data-choice-cost={key === "cost" ? true : undefined}>
          <h3>{title}</h3>
          <p data-choice-scene>{profile[key].scene}</p>
          <p className={edition.choiceTradeoff} data-choice-tradeoff>{profile[key].tradeoff}</p>
          {key === "cost" && (budget || incomeMatters) && <dl className={edition.choiceCostDetails}>
            {budget && <div><dt>{copy.budget}</dt><dd>{budget}</dd></div>}
            {incomeMatters && <div><dt>{copy.income}</dt><dd>{copy.incomeCheck}</dd></div>}
          </dl>}
        </section>
      ))}
    </div>
  </section>;
}

export function HistoryChapter({ report, locale = "zh" }: { report: DeepReportData; locale?: Career94ReportLocale }) {
  const person = getLocalizedHistoryCase(locale, report.archetype.id, report.historyCase);
  const copy = historyChrome[locale];
  return <section id="chapter-6" className={ui.section}><SectionHeading number="06" title={copy.title} />
    <article data-reading-person={person.id} className={`${edition.panel} ${edition.person}`}>
      <Image src={`/images/global-history/${person.id}.jpg`} alt="" width={65} height={78} loading="eager" unoptimized />
      <div>
        <p className={edition.cardMeta}>{person.field}</p>
        <h3>{person.name}</h3>
        <p data-history-work>{person.work}</p>
        <p data-history-context>{person.context}</p>
        <Link prefetch={false} className={ui.inlineLink} href={person.href} {...outside}>{copy.link} ↗</Link>
      </div>
      <div className={edition.historyTrial}>
        <h4>{copy.exercise}</h4>
        <p data-history-trial>{person.trial}</p>
      </div>
    </article>
  </section>;
}

export function InsightsChapter({ report, locale = "zh", interestOnly = false }: {
  report: DeepReportData; locale?: Career94ReportLocale; interestOnly?: boolean;
}) {
  const profiles = getLocalizedProfileInsights(locale, report.archetype.id);
  const applicable = interestOnly ? [] : selectInsights(report);
  const interestInsight = report.shape.flat ? "flat-use-rhythm" :
    Object.values(report.interest).some(score => score !== null && score < 34) ? "low-score-filter" : "whose-priority";
  const contextCard = interestOnly ? career94Insights.find(card => card.id === interestInsight)
    : applicable.find(card => card.id === "many-priorities") ?? applicable[0];
  const contextCopy = contextCard && getLocalizedContextInsight(locale, contextCard);
  const reference = contextCard && getReportReference(contextCard.evidence_label);
  return <section id="chapter-7" className={ui.section}><SectionHeading number="07" title={insightChapterTitle[locale]} />
    <div className={edition.cardPairs}>
      {profiles.map(({ title, body }) => <article key={title} data-profile-insight className={`${edition.panel} ${edition.insight}`}>
        <h3>{title}</h3>
        {body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </article>)}
      {contextCard && contextCopy && reference && <article data-insight={contextCard.id} data-insight-group={contextCard.group} className={`${edition.panel} ${edition.insight}`}>
        <h3>{contextCopy.title}</h3>
        {contextCopy.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <a className={edition.citation} href={reference.href} {...outside}>{reference[locale]}</a>
      </article>}
    </div>
  </section>;
}

export function ActionChapter({ report, pdfHref, pdfAction, locale = "zh", interestOnly = false }: {
  report: DeepReportData; pdfHref?: string; pdfAction?: ReactNode; locale?: keyof typeof actionChapterCopy; interestOnly?: boolean;
}) {
  const { action: weeklyAction, milestones } = getLocalizedActionPlan(locale, report.archetype.id);
  const copy = actionChapterCopy[locale];
  return <section id="chapter-8" className={ui.section}><SectionHeading number="08" title={copy.title} />
    <ol className={edition.timeline} role="list" aria-label={copy.timeline}>{actionPlanPeriods.map(([period], index) => (
      <li key={period}><span className={edition.timelineMarker} aria-hidden="true">{index + 1}</span><div className={edition.timelineCard}>
        <h3>{copy.periods[period]}</h3>
        {period === "week" && <p className={edition.timelineFocus}>{interestOnly ? hollandChapterCopy[locale].start : copy.start[report.track]}</p>}
        {period === "week"
          ? <p className={edition.timelineAction} data-chapter-copy="action">{weeklyAction}</p>
          : <p className={edition.timelineAction} data-action-milestone={period}>{milestones[period]}</p>}
      </div></li>
    ))}</ol>
    <ReadingActions report={report} pdfHref={pdfHref} pdfAction={pdfAction} locale={locale} interestOnly={interestOnly} />
    <div className={edition.science}><h3>{copy.evidence}</h3>
      <p>{interestOnly ? hollandChapterCopy[locale].method : copy.method}</p>
      <p>{interestOnly ? hollandChapterCopy[locale].use : copy.use}</p>
      <ul>{reportReferences.map(reference => <li key={reference.href}><a href={reference.href} {...outside}>{reference[locale]}</a></li>)}</ul>
    </div>
  </section>;
}
