"use client";

import { last } from "@/lib/browser/compat";
import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties } from "react";
import { CalendarDays, UserRound } from "lucide-react";
import {
  assignEnneagramObservation,
  fetchEnneagramObservation,
  submitEnneagramObservationDay3,
  submitEnneagramObservationDay7,
  type EnneagramObservationDay3Payload,
  type EnneagramObservationDay7Payload,
  type EnneagramObservationStateV1,
} from "@/lib/api/v0_3";
import { PdfDownloadButton } from "@/components/big5/pdf/PdfDownloadButton";
import { SectionRenderer } from "@/components/big5/report/SectionRenderer";
import { Alert } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import type { AttemptReportAccessView } from "@/lib/access/unifiedAccess";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { buildEnneagramTakeHref } from "@/lib/enneagram/forms";
import type {
  EnneagramCanonicalSection,
  EnneagramPairComparison,
  EnneagramResultViewModel,
} from "@/lib/enneagram/resultAssembler";
import { useResultCopyLoader } from "@/components/result/TaiwanResultMessages";
import { assessmentDisplayPath } from "@/lib/tests/traditionalAssessmentDisplay";
import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import { buildEnneagramPublicContentPath, resolveEnneagramPublicRouteEntry } from "@/lib/personality/enneagramPublicRoutes";
import styles from "./enneagramResult.module.css";
import { EnneagramE105Applications } from "./EnneagramE105Applications";

function confidenceLabel(level: string) {
  const labels: Record<string, string> = {
    clear: "候選類型較明確", close_call: "候選類型的分數接近", diffuse: "分數分散",
    low_quality: "作答品質受限", high: "高", medium: "中", moderate: "中", low: "低",
  };
  return labels[level] ?? "未提供";
}

const originalText = (source: string) => source;
const EnneagramDisplay = createContext<{ locale: DisplayLocale; text: (source: string) => string }>({
  locale: "en",
  text: originalText,
});

function useEnneagramDisplay() {
  const display = useContext(EnneagramDisplay);
  return {
    ...display,
    copy: (source: string, taiwan: string) => display.locale === "zh-TW" ? taiwan : source,
  };
}

const CHAPTERS = [
  ["chapter-1", "01", "你的九型人格测试结果", "Your Enneagram test results"],
  ["chapter-2", "02", "理解你的核心模式", "Understanding your core pattern"],
  ["chapter-3", "03", "优势与容易付出的代价", "Strengths and their costs"],
  ["chapter-4", "04", "你在关系中的样子", "You in relationships"],
  ["chapter-5", "05", "你在工作中的样子", "You at work"],
  ["chapter-6", "06", "压力下的变化与恢复", "Stress, change and recovery"],
  ["chapter-7", "07", "接下来如何观察自己", "What to observe next"],
] as const;
const CHAPTER_SECTIONS: Record<string, string[]> = {
  "chapter-2": ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6"],
  "chapter-3": ["3.1", "3.2", "3.3"],
  "chapter-4": ["4.1", "4.2", "4.3"],
  "chapter-5": ["5.1", "5.2", "5.3"],
  "chapter-6": ["6.1", "6.2", "6.3", "6.4", "6.5"],
};
const COLORS = [
  "#587aa0",
  "#a56b92",
  "#cc6c45",
  "#d4953f",
  "#839b54",
  "#3c907c",
  "#347da2",
  "#595e9c",
  "#7f628e",
];

function polarPoint(radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return { x: Math.cos(radians) * radius, y: Math.sin(radians) * radius };
}

function DistributionChart({
  viewModel,
  locale,
}: {
  viewModel: EnneagramResultViewModel;
  locale: Locale;
}) {
  const { copy } = useEnneagramDisplay();
  const max = Math.max(
    ...viewModel.distribution.map((row) => row.scoreDisplay),
    1,
  );
  return (
    <figure className={styles.resultChart}>
      <div className={styles.polarChartWrap}>
        <svg
          viewBox="35 50 500 390"
          role="img"
          aria-labelledby="enneagram-chart-title enneagram-chart-description"
        >
          <title id="enneagram-chart-title">
            {locale === "zh"
              ? copy("九型完整相对分布", "九型完整相對分布")
              : "Full nine-type relative distribution"}
          </title>
          <desc id="enneagram-chart-description">
            {locale === "zh"
              ? copy("每个扇区的径向长度来自本次真实计分结果。", "每個扇區的徑向長度來自本次真實計分結果。")
              : "Each sector radius comes from this attempt's scored result."}
          </desc>
          <g transform="translate(285 285)">
            {viewModel.distribution.map((score, index) => {
              const radius = Math.max(24, (score.scoreDisplay / max) * 250);
              const start = polarPoint(radius, index * 40 + 0.5);
              const end = polarPoint(radius, (index + 1) * 40 - 0.5);
              const innerStart = polarPoint(3, index * 40 + 0.5);
              const innerEnd = polarPoint(3, (index + 1) * 40 - 0.5);
              const label = polarPoint(radius + 15, index * 40 + 20);
              return (
                <g key={score.typeId} className={styles.pieItem}>
                  <path
                    d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y} L ${innerEnd.x} ${innerEnd.y} A 3 3 0 0 0 ${innerStart.x} ${innerStart.y} Z`}
                    fill={COLORS[index]}
                  >
                    <title>{`${score.typeId}: ${score.scoreDisplay}`}</title>
                  </path>
                  <text
                    transform={`translate(${label.x} ${label.y})`}
                    fill={COLORS[index]}
                    className={styles.chartLabel}
                  >
                    {score.typeId}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      <div className="mx-auto max-w-full overflow-x-auto">
        <table className="w-full text-left text-sm" aria-label={locale === "zh" ? copy("九型分布数值", "九型分布數值") : "Nine-type distribution values"}>
          <thead><tr><th scope="col">{locale === "zh" ? copy("类型", "類型") : "Type"}</th><th scope="col">{locale === "zh" ? "本次排序" : "Rank in this result"}</th><th scope="col">{locale === "zh" ? copy("本题本分数", "本題本分數") : "Form-specific score"}</th></tr></thead>
          <tbody>{viewModel.distribution.map((row) => <tr key={row.typeId}><th scope="row">{row.typeId}</th><td>{row.rank}</td><td>{row.scoreDisplay}</td></tr>)}</tbody>
        </table>
      </div>
      <figcaption className={styles.chartCaption}>
        {locale === "zh"
          ? copy("仅用于同一题型内的相对比较。", "僅用於同一題型內的相對比較。")
          : "For relative comparison within this form only."}
        {viewModel.formCode === "enneagram_likert_105"
          ? (locale === "zh" ? copy(" 105题：Likert强度，原始强度线性映射至0–100展示，不是人群百分位。", "105題：Likert強度，原始強度線性換算至0–100展示，不是人群百分位。") : " 105 items: Likert intensity, displayed on a normalized 0–100 scale, not a population percentile.")
          : viewModel.formCode === "enneagram_forced_choice_144"
            ? (locale === "zh" ? copy(" 144题：迫选选择率，0–100展示；不代表绝对强度，不与105题直接换算。", "144題：強迫選擇題的選擇率，0–100展示；不代表絕對強度，不與105題直接換算。") : " 144 items: forced-choice selection rate on a 0–100 display; not absolute intensity and not convertible to the 105-item score.")
            : (locale === "zh" ? copy(" 本次题本单位未提供。", "本次題本單位未提供。") : " The unit for this form was not provided.")}
      </figcaption>
    </figure>
  );
}

function Section({ section }: { section: EnneagramCanonicalSection }) {
  const { text: displayText } = useEnneagramDisplay();
  return (
    <section
      id={`section-${section.sectionId}`}
      data-section-id={section.sectionId}
      className={styles.reportSection}
    >
      <div className={styles.sectionNumber}>{section.sectionId}</div>
      <div className={styles.sectionBody}>
        <h3>{displayText(section.title ?? "")}</h3>
        <p className={styles.lead}>{displayText(section.lead ?? "")}</p>
        {section.paragraphs.map((paragraph) => (
          <p key={displayText(paragraph ?? "")}>{displayText(paragraph ?? "")}</p>
        ))}
        <ul className={styles.pointList}>
          {section.points.map((point) => (
            <li key={displayText(point ?? "")}>{displayText(point ?? "")}</li>
          ))}
        </ul>
        {section.levels.length === 9 ? (
          <div className={styles.levels}>
            <ol>
              {section.levels.map((level) => (
                <li key={level.level}>
                  <span>{level.level}</span>
                  <p>
                    <strong>{displayText(level.title ?? "")}</strong>
                    <br />
                    {displayText(level.description ?? "")}
                    <br />
                    <em>{displayText(level.observationPrompt ?? "")}</em>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        ) : null}
        <div className={styles.reflection} role="note">
          <strong>
            {section.sectionId === "6.4"
              ? "OBSERVATION · NOT AN ASSIGNMENT"
              : "REFLECTION"}
          </strong>
          <p>{displayText(section.reflectionQuestion ?? "")}</p>
        </div>
      </div>
    </section>
  );
}

const PAIR_DIMENSION_LABELS = {
  core_motivation: ["核心动机", "Core motivation"],
  core_concern: ["主要担忧", "Core concern"],
  stress_reaction: ["压力反应", "Stress response"],
  relationship_pattern: ["关系表现", "Relationship pattern"],
  work_pattern: ["工作表现", "Work pattern"],
} as const;

function PairComparisonCard({ comparison, locale }: { comparison: EnneagramPairComparison; locale: Locale }) {
  const { copy, text: displayText } = useEnneagramDisplay();
  const isZh = locale === "zh";
  return (
    <section className={styles.pairComparison} data-testid="enneagram-pair-comparison" aria-labelledby="enneagram-pair-comparison-title">
      <header className={styles.pairHeader}>
        <div>
          <span>{isZh ? copy("接近结果辨析", "接近結果辨析") : "CLOSE-CALL COMPARISON"}</span>
          <h3 id="enneagram-pair-comparison-title">
            {displayText(comparison.candidateOrder[0].typeName ?? "")} <em>vs</em> {displayText(comparison.candidateOrder[1].typeName ?? "")}
          </h3>
        </div>
        <p>{displayText(comparison.shortCompareCopy ?? "")}</p>
      </header>
      <p className={styles.pairShared}>{displayText(comparison.sharedSurfaceSimilarity ?? "")}</p>
      <div className={styles.pairDimensions}>
        {comparison.dimensions.map((dimension) => (
          <section key={dimension.dimensionKey}>
            <h4>{displayText(PAIR_DIMENSION_LABELS[dimension.dimensionKey][isZh ? 0 : 1])}</h4>
            <div>
              {dimension.sides.map((side) => (
                <article key={side.typeId} style={{ "--candidate-accent": COLORS[(Number(side.typeId) - 1) % COLORS.length] } as CSSProperties}>
                  <strong>#{side.rank} · {displayText(side.typeName ?? "")}</strong>
                  <p>{displayText(side.copy ?? "")}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className={styles.pairObservation} role="note">
        <strong>{isZh ? copy("七天核对问题", "七天核對問題") : "Seven-day observation"}</strong>
        <p>{displayText(comparison.sevenDayObservationQuestion ?? "")}</p>
        <small>{displayText(comparison.resonanceFeedbackPrompt ?? "")}</small>
      </div>
    </section>
  );
}

function ObservationPanel({
  locale,
  attemptId,
  selectedActionId,
  state,
  loading,
  error,
  refresh,
}: {
  locale: Locale;
  attemptId: string;
  selectedActionId: string;
  state: EnneagramObservationStateV1 | null;
  loading: boolean;
  error: string | null;
  refresh: (next: EnneagramObservationStateV1 | null) => void;
}) {
  const { copy, text: displayText } = useEnneagramDisplay();
  const isZh = locale === "zh";
  const [busy, setBusy] = useState(false);
  const [day3, setDay3] = useState<EnneagramObservationDay3Payload>({
    more_like: "unclear",
    evidence_sentence: "",
    confidence_self_rating: 3,
    scene_type: "other",
  });
  const [day7, setDay7] = useState<EnneagramObservationDay7Payload>({
    final_resonance: "still_uncertain",
    wants_fc144: false,
    wants_retake_same_form: false,
  });
  if (loading)
    return <p>{isZh ? copy("正在读取观察状态…", "正在讀取觀察狀態…") : "Loading observation state…"}</p>;
  return (
    <div
      className={styles.feedbackGrid}
      data-testid="enneagram-observation-panel"
    >
      {error ? <Alert>{displayText(error)}</Alert> : null}
      <p data-testid="enneagram-observation-guidance">
        {isZh
          ? copy("前三候选与行动仅作为七天观察假设；反馈不会静默改写系统测量结果。", "前三候選與行動僅作為七天觀察假設；回饋不會靜默改寫系統測量結果。")
          : "The Top 3 and actions are seven-day observation hypotheses only; feedback never silently rewrites the measured result."}
      </p>
      {!state ? (
        <div>
          <strong>
            {isZh ? copy("启动七天观察", "啟動七天觀察") : "Start seven-day observation"}
          </strong>
          <button
            data-testid="enneagram-observation-assign"
            type="button"
            disabled={busy || selectedActionId === ""}
            onClick={async () => {
              setBusy(true);
              try {
                refresh(
                  (await assignEnneagramObservation({ attemptId, selectedActionId }))
                    .observation_state_v1 ?? null,
                );
              } finally {
                setBusy(false);
              }
            }}
          >
            {selectedActionId === ""
              ? isZh
                ? copy("先选择一个行动", "先選擇一個行動")
                : "Choose an action first"
              : isZh
                ? copy("开始 7 天观察", "開始 7 天觀察")
                : "Start observation"}
          </button>
        </div>
      ) : (
        <>
          <div>
            <strong>Day 3</strong>
            {state.day3_observation_feedback ? (
              <p data-testid="enneagram-observation-day3-summary">
                {isZh ? copy("已记录", "已記錄") : "Recorded"}
              </p>
            ) : (
              <form
                data-testid="enneagram-observation-day3-form"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setBusy(true);
                  try {
                    refresh(
                      (
                        await submitEnneagramObservationDay3({
                          attemptId,
                          payload: day3,
                        })
                      ).observation_state_v1 ?? null,
                    );
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <label>
                  {isZh ? copy("更像哪个候选", "更像哪個候選") : "More like"}
                  <select
                    value={day3.more_like}
                    onChange={(e) =>
                      setDay3({
                        ...day3,
                        more_like: e.target
                          .value as EnneagramObservationDay3Payload["more_like"],
                      })
                    }
                  >
                    <option value="top1">top1</option>
                    <option value="top2">top2</option>
                    <option value="unclear">unclear</option>
                    <option value="other">other</option>
                  </select>
                </label>
                <label>
                  {isZh ? copy("证据句", "證據句") : "Evidence sentence"}
                  <textarea
                    required
                    value={day3.evidence_sentence}
                    onChange={(e) =>
                      setDay3({ ...day3, evidence_sentence: e.target.value })
                    }
                  />
                </label>
                <button disabled={busy}>
                  {isZh ? "提交 Day 3" : "Submit Day 3"}
                </button>
              </form>
            )}
          </div>
          <div>
            <strong>Day 7</strong>
            {state.day7_resonance_feedback ? (
              <p data-testid="enneagram-observation-user-confirmed">
                {isZh
                  ? copy(`已记录；自我观察确认 ${state.user_confirmed_type ?? "未定"}，系统结果保持不变。`, `已記錄。自我觀察確認的類型為 ${state.user_confirmed_type ?? "未定"}，原測驗結果維持不變。`)
                  : `Recorded; self-observation ${state.user_confirmed_type ?? "uncertain"}, measured result unchanged.`}
              </p>
            ) : (
              <form
                data-testid="enneagram-observation-day7-form"
                onSubmit={async (event) => {
                  event.preventDefault();
                  setBusy(true);
                  try {
                    refresh(
                      (
                        await submitEnneagramObservationDay7({
                          attemptId,
                          payload: day7,
                        })
                      ).observation_state_v1 ?? null,
                    );
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <label>
                  {isZh ? copy("最终共鸣", "最終共鳴") : "Final resonance"}
                  <select
                    value={day7.final_resonance}
                    onChange={(e) =>
                      setDay7({
                        ...day7,
                        final_resonance: e.target
                          .value as EnneagramObservationDay7Payload["final_resonance"],
                      })
                    }
                  >
                    <option value="top1">top1</option>
                    <option value="top2">top2</option>
                    <option value="top3">top3</option>
                    <option value="still_uncertain">still uncertain</option>
                    <option value="other">other</option>
                  </select>
                </label>
                <label>
                  {isZh ? copy("自我观察确认号码", "自我觀察確認號碼") : "Self-observed type"}
                  <input
                    value={day7.user_confirmed_type ?? ""}
                    onChange={(e) =>
                      setDay7({
                        ...day7,
                        user_confirmed_type: e.target.value || null,
                      })
                    }
                  />
                </label>
                <button disabled={busy}>
                  {isZh ? "提交 Day 7" : "Submit Day 7"}
                </button>
              </form>
            )}
          </div>
        </>
      )}
    </div>
  );
}

type EnneagramResultProps = {
  onDownloadPdf?: () => Promise<void>;
  locale: Locale;
  attemptId: string;
  reportLocked: boolean;
  accessProjection?: AttemptReportAccessView | null;
  viewModel: EnneagramResultViewModel;
  displayLocale?: DisplayLocale;
};

export function EnneagramResultShell(props: EnneagramResultProps) {
  const displayLocale = props.displayLocale ?? props.locale;
  const [translate, setTranslate] = useState<((source: string) => string) | null>(null);
  const [failed, setFailed] = useState(false);
  const loadCopy = useResultCopyLoader();
  useEffect(() => {
    if (displayLocale !== "zh-TW") return;
    let active = true;
    void loadCopy().then(
      (convert) => { if (active) setTranslate(() => convert); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [loadCopy, displayLocale]);

  if (displayLocale !== "zh-TW") return <EnneagramResultContent {...props} />;
  if (failed) return <p role="status">繁體報告暫時無法載入，請稍後再試。</p>;
  if (!translate) return <p role="status">正在載入繁體報告…</p>;
  return <EnneagramDisplay.Provider value={{ locale: displayLocale, text: translate }}>
    <EnneagramResultContent {...props} />
  </EnneagramDisplay.Provider>;
}

function EnneagramResultContent({
  locale,
  displayLocale = locale,
  attemptId,
  reportLocked,
  accessProjection,
  viewModel,
  onDownloadPdf,
}: EnneagramResultProps) {
  const { copy, text: displayText } = useEnneagramDisplay();
  const isZh = locale === "zh";
  const report = viewModel.reportV2;
  const [selectedType, setSelectedType] = useState(
    viewModel.candidates[0]?.typeId ?? "",
  );
  const [activeChapter, setActiveChapter] = useState("chapter-1");
  const [selectedAction, setSelectedAction] = useState("");
  const [observationState, setObservationState] =
    useState<EnneagramObservationStateV1 | null>(null);
  const [observationLoading, setObservationLoading] = useState(true);
  const [observationError, setObservationError] = useState<string | null>(null);
  const candidate =
    viewModel.candidates.find((item) => item.typeId === selectedType) ??
    viewModel.candidates[0];
  const publicTypeEntry = candidate
    ? resolveEnneagramPublicRouteEntry([`type-${candidate.typeId}`])
    : null;
  const overview = report?.moduleMap.result_overview?.content ?? {};
  const sourceRetake = buildEnneagramTakeHref(
    SCALE_CANONICAL_SLUG_MAP.ENNEAGRAM,
    locale,
  );
  const retakeHref = displayLocale === "zh-TW" ? sourceRetake.replace(/^\/zh(?=\/)/u, "/zh-TW") : sourceRetake;
  const pdfAttemptId = accessProjection?.attemptId ?? attemptId;
  const chapters = useMemo(
    () =>
      CHAPTERS.map(([id, number, zh, en]) => ({
        id,
        number,
        title: isZh ? displayText(zh) : en,
      })),
    [isZh, displayText],
  );
  useEffect(() => {
    let active = true;
    void fetchEnneagramObservation({ attemptId })
      .then((response) => {
        if (active) setObservationState(response.observation_state_v1 ?? null);
      })
      .catch((cause) => {
        if (active)
          setObservationError(
            cause instanceof Error ? cause.message : String(cause),
          );
      })
      .finally(() => {
        if (active) setObservationLoading(false);
      });
    return () => {
      active = false;
    };
  }, [attemptId]);
  useEffect(() => {
    const update = () => {
      const line = Math.max(96, window.innerHeight * 0.12);
      const current = last(chapters
        .map((chapter) => document.getElementById(chapter.id))
        .filter((node): node is HTMLElement => Boolean(node))
        .filter((node) => node.getBoundingClientRect().top <= line));
      if (current) setActiveChapter(current.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [chapters]);
  if (!report || report.pages.length !== 7 || !candidate) {
    if (viewModel.authority?.mode === "immutable_legacy_snapshot")
      return (
        <article data-testid="enneagram-legacy-snapshot" className="space-y-8">
          <h1>{isZh ? copy("九型人格历史结果", "九型人格歷史結果") : "Historical Enneagram result"}</h1>
          {viewModel.visibleSections.map((section) => (
            <SectionRenderer
              key={section.key ?? section.title ?? "legacy"}
              section={section}
              locked={false}
              locale={locale}
              scaleCode="ENNEAGRAM"
            />
          ))}
        </article>
      );
    return (
      <Alert data-testid="enneagram-canonical-payload-unavailable">
        {isZh
          ? copy("结果内容暂不可用，请稍后重试。", "結果內容暫不可用，請稍後重試。")
          : "Result content is temporarily unavailable. Please try again later."}
        <button type="button" className="ml-3 min-h-11 rounded-lg border px-4 py-2" onClick={() => window.location.reload()}>{isZh ? copy("重新载入结果", "重新載入結果") : "Reload result"}</button>
      </Alert>
    );
  }
  return (
    <div
      className={styles.page}
      data-testid="enneagram-result-shell"
      data-interpretation-scope={viewModel.interpretationScope}
      data-form-variant={viewModel.formVariant}
      data-enneagram-source-hash={viewModel.sourceHash ?? undefined}
      data-reading-copy-revision={viewModel.displayCopy?.revision}
      data-reading-source-hash={viewModel.displayCopy?.sourceHash}
    >
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>
            {isZh
              ? copy("九型人格类型测评结果", "九型人格類型測評結果")
              : "Enneagram type assessment results"}
          </h1>
          <hr className={styles.heroRule} />
          <div className={styles.heroResultMeta}>
            <span>
              <UserRound size={20} aria-hidden="true" />
              {isZh ? copy("个人测评", "個人測評") : "Personal assessment"}
            </span>
            <span>
              <CalendarDays size={20} aria-hidden="true" />
              {displayLocale === "zh-TW" && viewModel.formCode === "enneagram_likert_105"
                ? "九型人格 · 105 題量表版"
                : displayLocale === "zh-TW" && viewModel.formCode === "enneagram_forced_choice_144"
                  ? "九型人格 · 144 題強迫選擇版"
                  : displayText(viewModel.formSummaryLabel ?? "")}
            </span>
          </div>
        </div>
        <div className={styles.heroMark} aria-hidden="true">
          <span>1</span>
          <span>5</span>
          <span>9</span>
        </div>
      </header>
      <div className={styles.reportShell}>
        <aside className={styles.leftRail}>
          <nav
            className={styles.chapterNav}
            aria-label={isZh ? copy("报告章节", "報告章節") : "Report chapters"}
          >
            <p className={styles.railHeading}>
              {isZh ? copy("章节导航", "章節導航") : "CHAPTERS"}
            </p>
            <div className={styles.navInner}>
              {chapters.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  aria-current={
                    activeChapter === chapter.id ? "location" : undefined
                  }
                >
                  <span>{chapter.number}</span>
                  {chapter.title}
                </a>
              ))}
            </div>
          </nav>
        </aside>
        <article className={styles.report}>
          <section id="chapter-1" tabIndex={-1} className={styles.chapter}>
            <header className={styles.resultOverview}>
              <div className={styles.resultOverviewHeader}>
                <span>01</span>
                <div>
                  <h2>{chapters[0].title}</h2>
                  <p>{displayText(String(overview.body ?? ""))}</p>
                </div>
              </div>
              <div className={styles.resultOverviewGrid}>
                <DistributionChart viewModel={viewModel} locale={locale} />
                <section
                  className={styles.aboutType}
                  style={
                    {
                      "--candidate-accent":
                        COLORS[(Number(candidate.typeId) - 1) % COLORS.length],
                    } as CSSProperties
                  }
                >
                  <div className={styles.aboutTitle}>
                    <h3>
                      {isZh
                        ? `${copy("当前阅读候选：", "目前閱讀的候選類型：")}${displayText(candidate.typeName)}`
                        : `Current reading candidate: ${candidate.typeName}`}
                    </h3>
                  </div>
                  <p className={styles.aboutLead}>
                    {displayText(candidate.sectionMap["2.1"].lead ?? "")}
                  </p>
                  <p>{displayText(candidate.sectionMap["2.1"].paragraphs[0] ?? "")}</p>
                  <dl className={styles.candidateLens}>
                    <div>
                      <dt>{isZh ? copy("有余地时", "有餘地時") : "With capacity"}</dt>
                      <dd>{displayText(candidate.sectionMap["3.1"].lead ?? "")}</dd>
                    </div>
                    <div>
                      <dt>{isZh ? copy("倾向过量时", "傾向過量時") : "When overused"}</dt>
                      <dd>{displayText(candidate.sectionMap["3.2"].lead ?? "")}</dd>
                    </div>
                    <div>
                      <dt>
                        {isZh ? copy("优先寻找的反例", "優先尋找的反例") : "Counter-evidence to seek"}
                      </dt>
                      <dd>{displayText(candidate.sectionMap["2.5"].reflectionQuestion ?? "")}</dd>
                    </div>
                  </dl>
                  {publicTypeEntry ? (
                    <Link
                      href={assessmentDisplayPath(buildEnneagramPublicContentPath(locale, publicTypeEntry).replace(/^\/(?:zh|en)(?=\/)/u, ""), displayLocale, locale)}
                      className={buttonVariants({ variant: "outline", className: "h-auto max-w-full text-center" })}
                      prefetch={false}
                    >
                      {isZh
                        ? `${copy("阅读", "閱讀")}${displayText(candidate.typeName)}${copy("的公开解释", "的公開解釋")}`
                        : `Read the public guide to ${candidate.typeName}`}
                    </Link>
                  ) : null}
                  <div className={styles.resultMethodNote} role="note">
                    <strong>
                      {displayText(String(overview.title ?? chapters[0].title))}
                    </strong>
                    <p>
                      {displayText(String(overview.methodology_copy ?? ""))}{" "}
                      {displayText(String(overview.score_space_boundary ?? ""))}
                    </p>
                  </div>
                </section>
              </div>
            </header>
            <div
              className={styles.candidatePicker}
              role="group"
              aria-label={
                isZh ? copy("切换当前阅读候选", "切換目前閱讀候選") : "Switch reading candidate"
              }
            >
              {viewModel.candidates.map((item) => (
                <button
                  key={item.typeId}
                  type="button"
                  aria-pressed={item.typeId === candidate.typeId}
                  onClick={() => {
                    setSelectedType(item.typeId);
                    setSelectedAction("");
                  }}
                  style={
                    {
                      "--candidate-accent":
                        COLORS[(Number(item.typeId) - 1) % COLORS.length],
                    } as CSSProperties
                  }
                >
                  <strong>
                    #{item.rank} · {displayText(item.typeName ?? "")}
                  </strong>
                  <span>{displayText(item.shortTitle ?? "")}</span>
                </button>
              ))}
            </div>
            <div className={styles.resultMethodNote} role="note">
              <p>{isZh ? copy("候选与近分状态来自本次报告。切换只改变阅读视角，不改变计分或确定唯一人格。第二高分不自动是翼型；翼型只讨论相邻类型，未测的健康层级、本能与临床结论不属于本次成绩。", "候選與近分狀態來自本次報告。切換只改變閱讀視角，不改變計分或確定唯一人格。第二高分不自動是翼型；翼型只討論相鄰類型，未測的健康層級、本能與臨床結論不屬於本次成績。") : "Candidates and close-score status come from this report. Switching changes the reading perspective, not scores or a fixed identity. The second-highest score is not automatically a wing; wings concern adjacent types. Unmeasured health levels, instincts and clinical conclusions are not test results."}</p>
              <p>{isZh ? `${copy("本次解释状态：", "本次解讀狀態：")}${({ clear: copy("候选较清晰", "候選較清晰"), close_call: copy("候选接近", "候選接近"), diffuse: copy("分布分散", "分布分散"), low_quality: copy("作答质量受限", "作答品質受限"), unavailable: "不可用", unknown: "未提供" })[viewModel.interpretationScope]}。${copy("信心说明：", "判讀信心：")}${displayLocale === "zh-TW" ? confidenceLabel(report.classification.confidenceLevel) : report.classification.confidenceLevel || "未提供"}。` : `Interpretation status: ${viewModel.interpretationScope}; confidence note: ${report.classification.confidenceLevel || "not provided"}.`}</p>
              <label className="block">{isZh ? copy("一次近期冲突：发生了什么、想保护什么、担心失去什么？再记一个不符合候选动机的经历。（本人自述）", "一次近期衝突：發生了什麼、想保護什麼、擔心失去什麼？再記一個不符合候選動機的經歷。（本人自述）") : "A recent conflict: what happened, what did you want to protect and what did you fear losing? Add one experience that does not fit a candidate motivation. (Your account)"}<textarea rows={4} className="mt-2 block w-full rounded-lg border p-3" /></label>
              <p>{isZh ? copy("同一行为可能有不同动机；对照候选正文与反例再选一个回应练习。自述只在本页，刷新会清空，不自动发送。", "同一行為可能有不同動機；對照候選正文與反例再選一個回應練習。自述只在本頁，重新整理會清空，不自動傳送。") : "The same behavior can have different motivations. Compare candidate descriptions and counterexamples, then choose one response practice. Notes stay on this page, clear on refresh and are not sent automatically."}</p>
            </div>
            {report.pairComparison ? <PairComparisonCard comparison={report.pairComparison} locale={locale} /> : null}
          </section>
          {chapters.slice(1, 6).map((chapter) => (
            <section
              id={chapter.id}
              tabIndex={-1}
              className={styles.chapter}
              key={`${candidate.typeId}-${chapter.id}`}
            >
              <header className={styles.chapterHeader}>
                <span>{chapter.number}</span>
                <h2>{chapter.title}</h2>
              </header>
              <div className={styles.typeContent}>
                {(CHAPTER_SECTIONS[chapter.id] ?? []).map((id) => (
                  <Section key={id} section={candidate.sectionMap[id]} />
                ))}
              </div>
            </section>
          ))}
          <section id="chapter-7" tabIndex={-1} className={styles.chapter}>
            <header className={styles.chapterHeader}>
              <span>07</span>
              <h2>{chapters[6].title}</h2>
            </header>
            <section className={styles.reportSection}>
              <div className={styles.sectionNumber}>7.1</div>
              <div className={styles.sectionBody}>
                <h3>
                  {isZh
                    ? copy("与这种模式对应的具体成长建议", "與這種模式對應的具體成長建議")
                    : "Concrete growth actions for this pattern"}
                </h3>
                <p className={styles.lead}>
                  {isZh
                    ? copy("选择一个足够小、能够观察结果的行动。选择不会改写系统测量结果。", "選擇一個足夠小、能夠觀察結果的行動。選擇不會改寫系統測量結果。")
                    : "Choose one small action with an observable outcome. Your choice never rewrites the measured result."}
                </p>
              </div>
            </section>
            <div className={styles.actionChooser}>
              {candidate.growthActions.map((action) => (
                <button
                  type="button"
                  key={action.actionId}
                  aria-pressed={selectedAction === action.actionId}
                  onClick={() => setSelectedAction(action.actionId)}
                >
                  <span>{selectedAction === action.actionId ? "✓" : ""}</span>
                  <strong>{displayText(action.title ?? "")}</strong>
                  <p>
                    {displayText(action.instruction ?? "")} · {displayText(action.observableOutcome ?? "")}
                  </p>
                </button>
              ))}
            </div>
            <ObservationPanel
              locale={locale}
              attemptId={attemptId}
              selectedActionId={selectedAction}
              state={observationState}
              loading={observationLoading}
              error={observationError}
              refresh={setObservationState}
            />
          </section>
          {report.e105ReportAssets && !reportLocked ? (
            <EnneagramE105Applications
              assets={report.e105ReportAssets}
              candidateId={candidate.typeId}
              candidateScores={viewModel.candidates.map((entry) => `${displayText(entry.typeName)} ${entry.scoreDisplay ?? entry.scoreNorm ?? ""}`).join(" · ")}
              locale={displayLocale}
              displayText={displayText}
            />
          ) : null}
          <footer className={styles.chapter}>
            <div className={styles.localTools}>
              {pdfAttemptId ? (
                <PdfDownloadButton
                  attemptId={pdfAttemptId}
                  onDownloadPdf={onDownloadPdf}
                  locked={reportLocked}
                  accessProjection={accessProjection}
                  locale={locale}
                  filenamePrefix="enneagram-report"
                  taiwanPdf={displayLocale === "zh-TW" && accessProjection?.traditionalPdfAvailable ? { accessToken: null } : undefined}
                  safetyDisabled={!accessProjection?.completePdfAvailable}
                  safetyDisabledLabel={
                    isZh ? copy("PDF 暂不可用", "PDF 暫不可用") : "PDF unavailable"
                  }
                />
              ) : null}
              <Link
                href={retakeHref}
                className={buttonVariants({ variant: "outline" })}
              >
                {isZh ? copy("重新测试", "重新測評") : "Retake test"}
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
