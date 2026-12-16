import {
  ResultPage,
  ResultOverview,
  ResultSection,
} from "@/components/questionnaires/QuestionnaireResultPresentation";
import { QuestionnaireTakeSession } from "@/components/questionnaires/QuestionnaireTakeSession";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import React, { useEffect, useState } from "react";
import { interpolate } from "../../lib/ai-suite/registry/i18n";
import {
  buildToolPath,
  getVerifiedExternalSiteLinks,
} from "../../lib/ai-suite/registry/tools";
import {
  JOB_QUESTIONS,
  OCCUPATION_CATEGORIES,
  scoreJobAssessment,
} from "../../lib/ai-suite/scoring/jobAssessment";
import { renderJobShareCard } from "../../lib/ai-suite/sharing/cardRenderer";
import type {
  AiSuiteLocale,
  JobAssessmentResult,
} from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

import { JobLookup, type DirectoryRow } from "./JobLookup";
interface JobAssessmentProps {
  directory?: DirectoryRow[];
  onStage?: (r: boolean) => void;
  focused?: boolean;
  onFocus?: (r: boolean) => void;
  locale: AiSuiteLocale;
  isRtl: boolean;
  sharedPack: SharedContentPack;
}

/**
 * Completely standalone pure-frontend 12-question task-level AI job assessment.
 * Imports ZERO vision scripts, workers, or models.
 */
export function JobAssessment({
  directory = [],
  locale,
  onStage,
  onFocus,
  focused,
  isRtl,
  sharedPack,
}: JobAssessmentProps) {
  const t = sharedPack.jobUi;
  const v = t.v2;
  const [picks, setPicks] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const sc = sharedPack.shareCard;
  const links = getVerifiedExternalSiteLinks(locale);

  const [occupation, setOccupation] = useState<string>("unspecified");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<JobAssessmentResult | null>(null);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [cardBlob, setCardBlob] = useState<Blob | null>(null);

  useEffect(() => {
    return () => {
      if (cardUrl) URL.revokeObjectURL(cardUrl);
    };
  }, [cardUrl]);

  const currentQuestion = JOB_QUESTIONS[stepIdx];
  const currentVal = answers[currentQuestion.id];
  const allAnswered = JOB_QUESTIONS.every(
    (q) => typeof answers[q.id] === "number",
  );

  const answeredAt = React.useRef(-Infinity);
  const version = React.useRef(0);
  const clearPreview = () => {
    version.current++;
    setCardBlob(null);
    setCardUrl(null);
  };
  useEffect(() => {
    onStage?.(!!result);
    if (result || focused) window.scrollTo(0, 0);
  }, [focused, result, onStage]);
  useEffect(() => {
    const generation = version;
    const clear = () => {
      version.current++;
      setCardUrl(null);
      setCardBlob(null);
      setResult(null);
      setOccupation("unspecified");
      setPicks([]);
      setFailed(false);
      setAnswers({});
      setStepIdx(0);
      onFocus?.(false);
    };
    window.addEventListener("pagehide", clear);
    return () => {
      generation.current++;
      window.removeEventListener("pagehide", clear);
    };
  }, [onFocus]);
  useEffect(() => {
    if (focused && !result)
      document.getElementById("ai-prompt")?.focus({ preventScroll: true });
  }, [stepIdx, focused, result]);
  const handleSelectOption = (val: number) => {
    if (performance.now() - answeredAt.current < 180) return;
    answeredAt.current = performance.now();
    onFocus?.(true);
    clearPreview();
    const nextAnswers = { ...answers, [currentQuestion.id]: val };
    setAnswers(nextAnswers);
    if (stepIdx < JOB_QUESTIONS.length - 1) {
      setStepIdx(stepIdx + 1);
    }
  };

  const handleSubmit = () => {
    if (!allAnswered || !Object.values(answers).some(Boolean)) return;
    const computed = scoreJobAssessment(answers, occupation);
    setResult(computed);
  };

  const handleRestart = () => {
    setOccupation("unspecified");
    setPicks([]);
    setFailed(false);
    version.current++;
    onFocus?.(false);
    setAnswers({});
    setStepIdx(0);
    setResult(null);
    setCardBlob(null);
    if (cardUrl) {
      URL.revokeObjectURL(cardUrl);
      setCardUrl(null);
    }
  };

  const handleExportCard = async () => {
    if (!result) return;
    const cleanEntryUrl =
      "https://fermatmind.com" +
      buildToolPath(
        locale === "pseudo-xx" ? "en" : locale,
        "will-ai-replace-my-job",
      );
    const id = ++version.current;
    const blob = await renderJobShareCard({
      cleanEntryUrl,
      dimensionLabels: v.dims,
      dimensionValues: v.dims.map(
        (_: string, i: number) =>
          answers[JOB_QUESTIONS[2 * i].id] +
          answers[JOB_QUESTIONS[2 * i + 1].id],
      ),
      isRtl,
      result,
      occupationLabel:
        t.occupations[result.occupationCategory] || result.occupationCategory,
      copy: {
        brandTitle: sharedPack.brandName,
        previewBadge: sc.cardPreviewBadge,
        cardTitle: t.resultHeading,
        cardSubtitle: t.distributionNote,
        footerCta: sharedPack.suite.job,
        footerDisclaimer: v.short,
        qrCaption: sharedPack.suite.jt,
        sectionMetrics: sc.sectionMetrics,
        sectionShape: sc.sectionShape,
        sectionColor: sc.sectionColor,
        sectionAge: sc.sectionAge,
        sectionJobActions: t.actionsHeading,
        avatarPlaceholderTitle: "",
        avatarPlaceholderSub: "",
        metricLabels: {},
        shapeLabels: {},
        seasonLabels: {},
        jobLabels: {
          delegatable: t.bucketDelegatable,
          review: t.bucketReview,
          core: t.bucketCore,
          note: t.distributionNote,
        },
        jobActionTexts: t.actions,
      },
    });
    if (id !== version.current) return;
    const url = URL.createObjectURL(blob);
    setCardBlob(blob);
    setCardUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });

    const a = document.createElement("a");
    a.download = "fermatmind-ai-task-profile.png";
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const scores = result
    ? [result.delegatableDraftPct, result.humanReviewPct, result.humanCorePct]
    : [];
  const labels = [t.bucketDelegatable, t.bucketReview, t.bucketCore];
  const ranks = [...scores].sort((x, y) => y - x);
  const winner = ranks[0] - ranks[1] <= 1 ? 3 : scores.indexOf(ranks[0]);
  const edit = (i: number) => {
    clearPreview();
    setFailed(false);
    setStepIdx(i);
    setResult(null);
    onFocus?.(true);
  };
  const noData = allAnswered && !Object.values(answers).some(Boolean);
  const question = !result ? (
    <div className="fm-subcard" data-stage="answer" data-testid="job-quiz-form">
      {focused && (
        <button
          className="fm-btn fm-btn-ghost"
          onClick={() => onFocus?.(false)}
        >
          {sharedPack.suite.back} ↗
        </button>
      )}
      {stepIdx === 0 && (
        <div className="fm-job-header-row">
          <label htmlFor="fm-job-occ" className="fm-label-bold">
            {t.occupationLabel}
          </label>
          <select
            id="fm-job-occ"
            className="fm-select"
            value={occupation}
            data-testid="select-occupation"
            onChange={(e) => setOccupation(e.target.value)}
          >
            {OCCUPATION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t.occupations[cat]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="fm-progress-meta">
        <span>
          {interpolate(t.progressLabel, {
            current: stepIdx + 1,
            total: JOB_QUESTIONS.length,
          })}
        </span>
        <div className="fm-bar-track" style={{ marginTop: 6 }}>
          <div
            className="fm-bar-fill"
            style={{
              width: `${Math.round((Object.keys(answers).length / JOB_QUESTIONS.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="fm-job-question-box">
        <p className="j7-context">{v.freq}</p>
        <h3 tabIndex={-1} id="ai-prompt" data-testid="job-question-prompt">
          {t.questions[currentQuestion.id]}
        </h3>
        <V2LikertScale
          key={currentQuestion.id}
          questionId={currentQuestion.id}
          labelledBy="ai-prompt"
          appearance="numbered"
          positiveEnd="last"
          options={t.scaleLabels.map((text: string, i: number) => ({
            code: String(i),
            text: text.replace(/^\d · /, ""),
          }))}
          value={currentVal == null ? undefined : String(currentVal)}
          onChange={(x) => handleSelectOption(Number(x))}
        />
      </div>

      {noData && (
        <p role="alert" className="j7-alert">
          {v.zero}
        </p>
      )}
      <div className="fm-row-between" style={{ marginTop: 16 }}>
        <button
          type="button"
          className="fm-btn fm-btn-ghost"
          disabled={stepIdx === 0}
          data-testid="job-btn-prev"
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
        >
          {t.prevBtn}
        </button>
        <div className="fm-btn-group">
          {stepIdx < JOB_QUESTIONS.length - 1 ? (
            <button
              type="button"
              className="fm-btn fm-btn-secondary"
              disabled={typeof currentVal !== "number"}
              data-testid="job-btn-next"
              onClick={() =>
                setStepIdx((i) => Math.min(JOB_QUESTIONS.length - 1, i + 1))
              }
            >
              {t.nextBtn}
            </button>
          ) : (
            <button
              type="button"
              className="fm-btn fm-btn-primary"
              disabled={!allAnswered || noData}
              data-testid="job-btn-submit"
              onClick={handleSubmit}
            >
              {t.submitBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  ) : null;
  return (
    <section className="fm-job-shell" data-testid="job-assessment-shell">
      {!result && !focused && (
        <JobLookup
          locale={locale}
          picks={picks}
          setPicks={setPicks}
          rows={directory}
          copy={v}
        />
      )}
      {!result ? (
        focused ? (
          <QuestionnaireTakeSession
            autoStart={false}
            autoAdvance={false}
            locale={locale === "en" ? "en" : "zh"}
            minutes={2}
            title={sharedPack.suite.job}
            landing={buildToolPath(locale, "will-ai-replace-my-job")}
          >
            {question}
          </QuestionnaireTakeSession>
        ) : (
          question
        )
      ) : (
        <ResultPage
          variant="reflection"
          className="fm-result-body"
          data-testid="job-result-panel"
        >
          <ResultOverview className="j7-hero">
            <div>
              <small>
                {t.resultHeading} · {t.occupations[result.occupationCategory]}
              </small>
              <h2>{v.heads[winner]}</h2>
              <p>{v.lead[winner]}</p>
              <button
                type="button"
                className="fm-btn fm-btn-primary"
                data-testid="job-btn-export-card"
                onClick={() => {
                  setFailed(false);
                  void handleExportCard().catch(() => setFailed(true));
                }}
              >
                {sharedPack.suite.save} ↓
              </button>
              {failed && <p role="alert">{v.err}</p>}
            </div>
            <div className="j7-chart">
              <h3>{v.score}</h3>
              <div className="fm-stacked-bar" data-testid="job-stacked-bar">
                {scores.map((n, i) => (
                  <i key={i} style={{ width: n + "%" }} />
                ))}
              </div>
              {scores.map((n, i) => (
                <div key={i} className="j7-row">
                  <span>{labels[i]}</span>
                  <strong
                    data-testid={
                      "job-pct-" + ["delegatable", "review", "core"][i]
                    }
                  >
                    {n}%
                  </strong>
                </div>
              ))}
              <p>{t.distributionNote}</p>
            </div>
          </ResultOverview>
          {new Set(Object.values(answers)).size === 1 ? (
            <p className="j7-alert">{v.same}</p>
          ) : (
            Object.values(answers).filter(Boolean).length < 3 && (
              <p className="j7-alert">{v.thin}</p>
            )
          )}
          <div className="j7-controls">
            <button
              className="fm-btn fm-btn-ghost"
              data-testid="job-btn-edit"
              onClick={() => edit(11)}
            >
              {t.editAnswersBtn}
            </button>
            <button
              className="fm-btn fm-btn-ghost"
              data-testid="job-btn-restart"
              onClick={handleRestart}
            >
              {t.restartBtn}
            </button>
          </div>
          <ResultSection title={v.why} headingLevel={2} className="j7-break">
            <div className="j7-grid">
              {v.dims.map((name: string, i: number) => {
                const qs = JOB_QUESTIONS.slice(i * 2, i * 2 + 2),
                  n = answers[qs[0].id] + answers[qs[1].id];
                return (
                  <article key={name}>
                    <h3>
                      {name}
                      <b>{n} / 8</b>
                    </h3>
                    <progress value={n} max="8" />
                    {qs.map((q, j) => (
                      <button key={q.id} onClick={() => edit(i * 2 + j)}>
                        <span>{t.questions[q.id]}</span>
                        <b>{t.scaleLabels[answers[q.id]]} ↗</b>
                      </button>
                    ))}
                  </article>
                );
              })}
            </div>
            <details>
              <summary>{v.method}</summary>
              <p>{v.math}</p>
            </details>
          </ResultSection>
          <ResultSection title={v.action} headingLevel={2} className="j7-break">
            <ol className="j7-plan" data-testid="job-actions-list">
              {result.actionIds.map((id, i) => (
                <li key={id}>
                  <b>0{i + 1}</b>
                  {t.actions[id]}
                </li>
              ))}
            </ol>
          </ResultSection>
          {picks.length > 0 && (
            <JobLookup
              readonly
              locale={locale}
              picks={picks}
              setPicks={setPicks}
              rows={directory}
              copy={v}
            />
          )}
          {cardUrl && cardBlob && (
            <picture>
              <img
                src={cardUrl}
                alt={t.resultHeading}
                className="fm-card-preview-img"
                style={{ maxWidth: 260 }}
                data-testid="job-card-preview-img"
              />
            </picture>
          )}
          <section className="j7-next">
            <h2>{v.future}</h2>
            <p>{v.futureNote}</p>
            <a className="fm-btn fm-btn-primary" href={links.career94}>
              {v.next} →
            </a>
            <nav>
              <a href={links.careerHub}>{t.linkCareerHub} ↗</a>
              <a href={links.careerHub + "/compare"}>{v.compareLink} ↗</a>
              <a href={links.holland}>{t.linkHolland} ↗</a>
            </nav>
          </section>
        </ResultPage>
      )}
    </section>
  );
}
