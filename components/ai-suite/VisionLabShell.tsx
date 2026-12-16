import { ProfileBoard } from "./ProfileBoard";
import {
  ResultPage,
  ResultOverview,
  ResultSection,
} from "@/components/questionnaires/QuestionnaireResultPresentation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  analyzePersonalColor,
  type ManualColorPoints,
} from "../../lib/ai-suite/algorithms/colorAnalysis";
import { classifyFaceShape } from "../../lib/ai-suite/algorithms/faceShape";
import { computeProportions } from "../../lib/ai-suite/algorithms/proportions";
import { interpolate } from "../../lib/ai-suite/registry/i18n";
import {
  AI_SUITE_REGISTRY,
  buildToolPath,
  VISION_TAB_ORDER,
  getTabDefaultSlug,
} from "../../lib/ai-suite/registry/tools";
import type {
  AgeEstimateResult,
  AiSuiteLocale,
  ColorAnalysisResult,
  FaceMetrics,
  FaceShapeResult,
  ImageQualityIssueCode,
  ProportionResult,
  ToolContentPack,
  TwelveSeasonId,
  VisionTabId,
  VisionToolSlug,
} from "../../lib/ai-suite/schemas/types";
import {
  ImageDecodeError,
  prepareImageFromBlob,
  type PreparedImage,
} from "../../lib/ai-suite/vision/imagePipeline";
import { VisionWorkerClient, type ModelProgress } from "../../lib/ai-suite/vision/workerClient";
import { AgeResult } from "./AgeResult";
import { ColorStudio } from "./ColorStudio";
import { FaceOverlay } from "./FaceOverlay";
import { FaceShapePanel } from "./FaceShapePanel";
import { PhotoInput } from "./PhotoInput";
import { ProportionsPanel } from "./ProportionsPanel";
import { ShareCardModal } from "./ShareCardModal";
import type { SharedContentPack } from "./types";

interface VisionLabShellProps {
  onStage: (ready: boolean) => void;
  slug: VisionToolSlug;
  locale: AiSuiteLocale;
  isRtl: boolean;
  toolPack: ToolContentPack;
  sharedPack: SharedContentPack;
}

export function VisionLabShell({
  slug,
  onStage,
  locale,
  isRtl,
  toolPack,
  sharedPack,
}: VisionLabShellProps) {
  const entryTab = AI_SUITE_REGISTRY[slug].defaultTab as VisionTabId;
  const [activeTab, setActiveTab] = useState<VisionTabId>(entryTab);
  const [focusedTabIdx, setFocusedTabIdx] = useState<number>(
    VISION_TAB_ORDER.indexOf(entryTab),
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Lazy Web Worker ref (NOT instantiated until first image analysis)
  const workerRef = useRef<VisionWorkerClient | null>(null);
  const preparedRef = useRef<PreparedImage | null>(null);
  const activeTokenRef = useRef<string | null>(null);

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<FaceMetrics | null>(null);
  const [blockingError, setBlockingError] =
    useState<ImageQualityIssueCode | null>(null);
  const [warnings, setWarnings] = useState<ImageQualityIssueCode[]>([]);
  const [loadingStage, setLoadingStage] = useState<
    "idle" | "landmarks" | "age"
  >("idle");

  // Lazily computed per-tab results (strictly keyed to current imageToken)
  const [proportions, setProportions] = useState<ProportionResult | null>(null);
  const [hairlineOffset, setHairlineOffset] = useState<number>(0);
  const [faceShape, setFaceShape] = useState<FaceShapeResult | null>(null);
  const [color, setColor] = useState<ColorAnalysisResult | null>(null);
  const [wbCorrected, setWbCorrected] = useState<boolean>(true);
  const [manualPoints, setManualPoints] = useState<ManualColorPoints>({});
  const [selectedSeason, setSelectedSeason] = useState<
    TwelveSeasonId | undefined
  >(undefined);
  const [activeEyedropper, setActiveEyedropper] = useState<
    "skin" | "iris" | "hair" | null
  >(null);
  const [ageResult, setAgeResult] = useState<AgeEstimateResult | null>(null);
  const [realAgeInput, setRealAgeInput] = useState<string>("");

  // Share card modal state
  const [profile, setProfile] = useState(false);
  const profileDialog = useRef<HTMLDialogElement>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareInitialMode, setShareInitialMode] = useState<
    "single" | "combined"
  >("single");

  // Performance telemetry hook (in-memory only, zero network)
  const lastPerfRef = useRef<Record<string, number>>({});

  const [progress, setProgress] = useState<ModelProgress | null>(null);
  const [preparation, setPreparation] = useState<"idle"|"pending"|"ready"|"failed">("idle");
  const ensureWorker = () => {
    if (!workerRef.current) {
      workerRef.current = new VisionWorkerClient("/ai-suite/vision.worker.js", setProgress,
        ok => setPreparation(ok ? "ready" : "failed"));
    }
    return workerRef.current;
  };

  const [drape, setDrape] = useState("");
  const [highlight, highlightPart] = useState("");
  const revision = useRef(0);
  const resetAllData = useCallback(
    (terminateWorker = false) => {
      setProfile(false);
      setDrape("");
      highlightPart("");
      revision.current++;
      activeTokenRef.current = null;
      if (preparedRef.current) {
        preparedRef.current.dispose();
        preparedRef.current = null;
      }
      setPhotoUrl(null);
      setMetrics(null);
      setBlockingError(null);
      setWarnings([]);
      setLoadingStage("idle");
      setProportions(null);
      setHairlineOffset(0);
      setFaceShape(null);
      setColor(null);
      setWbCorrected(true);
      setManualPoints({});
      setSelectedSeason(undefined);
      setActiveEyedropper(null);
      setAgeResult(null);
      setRealAgeInput("");
      setShareOpen(false);
      setFocusedTabIdx(VISION_TAB_ORDER.indexOf(entryTab));
      setActiveTab(entryTab);
      setProgress(null);
      if (terminateWorker && workerRef.current) {
        setPreparation("idle");
        workerRef.current.terminate();
        workerRef.current = null;
      }
    },
    [entryTab],
  );

  // Complete privacy cleanup on pagehide, BFCache restore, and unmount
  useEffect(() => {
    const onPageHide = () => resetAllData(true);
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) resetAllData(true);
    };
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
      resetAllData(true);
    };
  }, [resetAllData]);

  const runAgeInference = useCallback(
    async (targetMetrics: FaceMetrics, prepared: PreparedImage) => {
      const token = prepared.imageToken;
      setLoadingStage("age");
      try {
        const simulateAgeFailure =
          typeof window !== "undefined" &&
          Boolean(
            (window as unknown as Record<string, unknown>)
              .__FM_SIMULATE_AGE_FAILURE__,
          );
        const res = await ensureWorker().estimateAge({
          imageToken: token,
          rgba: prepared.rgba,
          width: prepared.width,
          height: prepared.height,
          faceBbox: targetMetrics.bbox,
          simulateAgeFailure,
        });
        if (activeTokenRef.current !== token) return; // Stale result discarded!
        setAgeResult(res.result);
        lastPerfRef.current.ageLoadMs = res.timings.modelLoadMs;
        lastPerfRef.current.ageInferenceMs = res.timings.inferenceMs;
      } catch {
        if (activeTokenRef.current !== token) return;
        setAgeResult({
          imageToken: token,
          status: "unavailable",
          modelId: "onnxmodelzoo/age_googlenet (Adience age-only)",
          modelLicense: "Apache-2.0",
          rangeMin: 0,
          rangeMax: 0,
          centerEstimate: 0,
          brackets: [],
          inferenceMs: 0,
          errorMessage: "AGE_WORKER_ERROR",
        });
      } finally {
        if (activeTokenRef.current === token) {
          setLoadingStage("idle");
        }
      }
    },
    [],
  );

  const computeTabNow = useCallback(
    (tab: VisionTabId, targetMetrics: FaceMetrics, prepared: PreparedImage) => {
      const t0 = performance.now();
      if (tab === "proportions") {
        setProportions((prev) =>
          prev && prev.imageToken === prepared.imageToken
            ? prev
            : computeProportions(targetMetrics, 0),
        );
      } else if (tab === "face-shape") {
        setFaceShape((prev) =>
          prev && prev.imageToken === prepared.imageToken
            ? prev
            : classifyFaceShape(targetMetrics),
        );
      } else if (tab === "color") {
        setColor((prev) =>
          prev && prev.imageToken === prepared.imageToken
            ? prev
            : analyzePersonalColor({
                rgba: prepared.rgba,
                width: prepared.width,
                height: prepared.height,
                metrics: targetMetrics,
                wbCorrected: true,
              }),
        );
      } else if (tab === "age") {
        if (
          !ageResult ||
          ageResult.imageToken !== prepared.imageToken ||
          ageResult.status !== "ready"
        ) {
          void runAgeInference(targetMetrics, prepared);
        }
      }
      lastPerfRef.current[`tab_${tab}_ms`] = Math.round(performance.now() - t0);
    },
    [ageResult, runAgeInference],
  );

  const processBlob = useCallback(
    async (blob: Blob & { name?: string }) => {
      // Clear all prior photo data & derived states before decoding new photo
      resetAllData(false);
      const id = revision.current;
      setLoadingStage("landmarks");
      try {
        ensureWorker().prepare("face");
        const prepared = await prepareImageFromBlob(blob);
        if (id !== revision.current) {
          prepared.dispose();
          return;
        }
        preparedRef.current = prepared;
        activeTokenRef.current = prepared.imageToken;
        setPhotoUrl(prepared.previewObjectUrl);

        const simulateFailure =
          typeof window !== "undefined" &&
          Boolean(
            (window as unknown as Record<string, unknown>)
              .__FM_SIMULATE_MODEL_FAILURE__,
          );

        const res = await ensureWorker().analyzeLandmarks({
          imageToken: prepared.imageToken,
          rgba: prepared.rgba,
          width: prepared.width,
          height: prepared.height,
          simulateModelFailure: simulateFailure,
        });

        // Guard against stale async completion if user cleared or swapped photo
        if (activeTokenRef.current !== prepared.imageToken) return;

        lastPerfRef.current.landmarkLoadMs = res.timings.modelLoadMs;
        lastPerfRef.current.landmarkInferenceMs = res.timings.inferenceMs;

        if (!res.metrics || !res.quality.ok) {
          setBlockingError(res.quality.blockingIssue ?? "low_confidence");
          setWarnings(res.quality.warnings);
          setLoadingStage("idle");
          return;
        }

        setMetrics(res.metrics);
        setWarnings(res.quality.warnings);
        setBlockingError(null);
        setLoadingStage("idle");

        // STRICT RULE: First analysis ONLY executes the entry tool!
        setFocusedTabIdx(VISION_TAB_ORDER.indexOf(entryTab));
        setActiveTab(entryTab);
        computeTabNow(entryTab, res.metrics, prepared);
      } catch (err) {
        if (id !== revision.current) return;
        if (err instanceof ImageDecodeError) {
          setBlockingError(err.code);
        } else {
          setBlockingError("model_load_failed");
        }
        setLoadingStage("idle");
      }
    },
    [computeTabNow, entryTab, resetAllData],
  );

  const handleSelectSample = async (sampleUrl: string) => {
    const id = ++revision.current;
    try {
      setLoadingStage("landmarks");
      ensureWorker().prepare("face");
      const resp = await fetch(sampleUrl);
      if (!resp.ok) throw new Error("SAMPLE_FETCH_FAILED");
      const blob = await resp.blob();
      if (id === revision.current) await processBlob(blob);
    } catch {
      if (id === revision.current) {
        setLoadingStage("idle");
        setBlockingError("corrupt_image");
      }
    }
  };

  // Manual tab activation (never runs sensitive modules until explicitly confirmed if not entry)
  const activateTab = (tab: VisionTabId) => {
    setProfile(false);
    setActiveTab(tab);
    setActiveEyedropper(null);
    if (!metrics || !preparedRef.current) return;

    // Non-sensitive tabs (color, face-shape) compute immediately on explicit click if not cached
    if (tab === "color" && !color) {
      computeTabNow("color", metrics, preparedRef.current);
    } else if (tab === "face-shape" && !faceShape) {
      computeTabNow("face-shape", metrics, preparedRef.current);
    }
    // Sensitive tabs (proportions, age) when NOT already computed show explicit consent gate first
    // unless that tab was the entry tool (already computed on upload).
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const count = VISION_TAB_ORDER.length;
    let nextIdx = idx;
    if (e.key === "ArrowRight")
      nextIdx = isRtl ? (idx - 1 + count) % count : (idx + 1) % count;
    else if (e.key === "ArrowLeft")
      nextIdx = isRtl ? (idx + 1) % count : (idx - 1 + count) % count;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = count - 1;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activateTab(VISION_TAB_ORDER[idx]);
      return;
    } else {
      return;
    }
    // Manual activation: arrow keys move focus ONLY, do NOT trigger inference!
    e.preventDefault();
    setFocusedTabIdx(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  };

  const handleHairlineChange = (offset: number) => {
    setHairlineOffset(offset);
    if (metrics) {
      setProportions(computeProportions(metrics, offset));
    }
  };

  const recomputeColor = (
    nextWb: boolean,
    nextPoints: ManualColorPoints,
    nextSeason?: TwelveSeasonId,
  ) => {
    if (!metrics || !preparedRef.current) return;
    setColor(
      analyzePersonalColor({
        rgba: preparedRef.current.rgba,
        width: preparedRef.current.width,
        height: preparedRef.current.height,
        metrics,
        wbCorrected: nextWb,
        manualPoints: nextPoints,
        selectedTwelveSeason: nextSeason,
      }),
    );
  };

  const handleToggleWb = (nextWb: boolean) => {
    setWbCorrected(nextWb);
    recomputeColor(nextWb, manualPoints, selectedSeason);
  };

  const handlePickColorPoint = (
    target: "skin" | "iris" | "hair",
    pt: { x: number; y: number },
  ) => {
    const nextPoints: ManualColorPoints = { ...manualPoints, [target]: pt };
    setManualPoints(nextPoints);
    setActiveEyedropper(null);
    document
      .querySelector(".fm-swatch-picker-grid")
      ?.scrollIntoView({ block: "center" });
    recomputeColor(wbCorrected, nextPoints, selectedSeason);
  };

  const handleResetColor = () => {
    setWbCorrected(true);
    setManualPoints({});
    setSelectedSeason(undefined);
    setActiveEyedropper(null);
    recomputeColor(true, {}, undefined);
  };

  const handleSelectSeason = (season: TwelveSeasonId) => {
    setSelectedSeason(season);
    recomputeColor(wbCorrected, manualPoints, season);
  };

  const cleanEntryUrl =
    "https://fermatmind.com" +
    buildToolPath(locale, getTabDefaultSlug(activeTab));
  const activeHasResult =
    (activeTab === "proportions" && Boolean(proportions)) ||
    (activeTab === "face-shape" && Boolean(faceShape)) ||
    (activeTab === "color" && Boolean(color)) ||
    (activeTab === "age" && Boolean(ageResult && ageResult.status === "ready"));

  const completedCount =
    (proportions ? 1 : 0) +
    (faceShape ? 1 : 0) +
    (color ? 1 : 0) +
    (ageResult && ageResult.status === "ready" ? 1 : 0);

  const u = sharedPack.suite;
  const d = u.dashboard;
  const full = profile && completedCount === 4;
  const revealProfile = () => {
    const source = preparedRef.current;
    if (!source || !metrics) return;
    setActiveEyedropper(null);
    for (const id of VISION_TAB_ORDER) computeTabNow(id, metrics, source);
    setProfile(true);
  };
  useEffect(() => {
    if (!profile) return;
    if (
      ageResult &&
      ageResult.status !== "ready" &&
      loadingStage === "idle" &&
      !full
    ) {
      setProfile(false);
      setActiveTab("age");
      setFocusedTabIdx(VISION_TAB_ORDER.indexOf("age"));
    }
    if (full)
      document.querySelector<HTMLElement>(".ai-result-heading")?.focus();
  }, [profile, ageResult, loadingStage, full]);
  const openCard = (mode: "single" | "combined") => {
    setShareInitialMode(mode);
    setShareOpen(true);
  };
  useEffect(() => {
    onStage(!!metrics);
    if (metrics)
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLElement>(".ai-result-heading")
          ?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      });
  }, [metrics, onStage]);
  const summary =
    activeTab === "proportions" && proportions
      ? proportions.harmonyIndex + " / 100"
      : activeTab === "face-shape" && faceShape
        ? sharedPack.faceShapeUi.shapes[faceShape.primaryShape].name
        : activeTab === "color" && color
          ? sharedPack.colorUi.seasons12[color.activeTwelveSeason]
          : activeTab === "age" && ageResult?.status === "ready"
            ? ageResult.rangeMin +
              "–" +
              ageResult.rangeMax +
              " " +
              sharedPack.ageUi.yearsUnit
            : "";
  const tip =
    activeTab === "proportions" && proportions
      ? sharedPack.proportionsUi.adviceTexts[proportions.adviceIds[0]]
      : activeTab === "face-shape" && faceShape
        ? sharedPack.faceShapeUi.shapes[faceShape.primaryShape].glasses
        : activeTab === "color"
          ? u.colorTip
          : u.ageTip;
  const ageBusy = loadingStage === "age" || (loadingStage === "idle" && preparation === "pending");
  const current = progress?.stage === (ageBusy ? "age" : "face") ? progress : null;
  const wording = sharedPack.photoInput;
  return (
    <section
      className="fm-vision-shell"
      data-testid="vision-lab-shell"
      data-entry-slug={slug}
    >
      <PhotoInput
        shared={sharedPack}
        primaryCta={toolPack.hero.primaryCta}
        secondaryCta={toolPack.hero.secondaryCta}
        hasPhoto={Boolean(photoUrl)}
        isBusy={loadingStage !== "idle"}
        onSelectBlob={processBlob}
        onSelectSample={handleSelectSample}
        onClear={() => {
          resetAllData(true);
          window.scrollTo(0, 0);
        }}
        onCameraError={(code) => setBlockingError(code)}
      />

      {entryTab === "age" && !photoUrl && loadingStage === "idle" && (
        <div className="flex justify-center py-2">
          {preparation === "pending" ?
            <button type="button" className="fm-btn fm-btn-ghost fm-btn-sm" onClick={() => resetAllData(true)}>{wording.cancelPrep}</button>
            : preparation === "ready" ? <span role="status">{wording.modelReady}</span>
            : <button type="button" data-testid="prepare-age" className="fm-btn fm-btn-ghost fm-btn-sm" onClick={() => {
              setProgress(null);
              setPreparation("pending");
              try { ensureWorker().prepare("age"); } catch { setPreparation("failed"); }
            }}>{preparation === "failed" ? wording.retryPrep : wording.prepareAge}</button>}
        </div>
      )}
      {(loadingStage !== "idle" || (!photoUrl && preparation === "pending")) && (
        <div
          className="fm-loading-card"
          role="status"
          aria-live="polite"
          data-testid="vision-loading"
        >
          <div className="fm-spinner" />
          <div>
            {current && current.loaded < current.size ? (
              <>
                <span>{wording.download} · {(current.loaded / 1e6).toFixed(1)} / {(current.size / 1e6).toFixed(1)} MB</span>
                <progress className="block w-full" aria-label={wording.download} max={current.size} value={current.loaded} />
              </>
            ) : ageBusy ? wording.analyzingAge : wording.analyzingLandmarks}
            <small className="block">{wording.modelPrivacy}</small>
          </div>
        </div>
      )}

      {/* Blocking Recoverable Error */}
      {blockingError && (
        <div
          className="fm-alert-error"
          role="alert"
          data-testid="vision-error"
          data-error-code={blockingError}
        >
          <p>
            {sharedPack.errors[blockingError] ||
              sharedPack.errors.low_confidence}
          </p>
          <div className="fm-btn-group">
            <button
              type="button"
              className="fm-btn fm-btn-secondary fm-btn-sm"
              onClick={() => resetAllData(false)}
            >
              {sharedPack.errors.retryBtn}
            </button>
          </div>
        </div>
      )}

      {/* Non-blocking Quality Warnings */}
      {warnings.length > 0 && metrics && (
        <div className="fm-alert-warn" data-testid="vision-warnings">
          {warnings.map((w) => (
            <div key={w}>{sharedPack.errors[w]}</div>
          ))}
        </div>
      )}

      {/* Unified Result Workspace (Same URL, In-Memory Photo Reuse, Fixed 4 Tabs) */}
      {metrics && photoUrl && (
        <ResultPage
          variant="reflection"
          className="fm-result-workspace"
          data-testid="vision-result-workspace"
        >
          {/* Fixed 4-Tab Bar */}
          <div className="fm-tablist-wrap">
            <div
              role="tablist"
              aria-label={sharedPack.tabs.ariaLabel}
              className="fm-tablist"
              data-testid="vision-tablist"
            >
              {VISION_TAB_ORDER.map((tabId, idx) => {
                const isSelected = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`fm-tab-${tabId}`}
                    aria-selected={isSelected}
                    aria-controls={`fm-tabpanel-${tabId}`}
                    tabIndex={idx === focusedTabIdx ? 0 : -1}
                    className={`fm-tab-btn${isSelected ? " is-selected" : ""}`}
                    data-testid={`tab-${tabId}`}
                    onClick={() => {
                      setFocusedTabIdx(idx);
                      activateTab(tabId);
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {sharedPack.tabs[tabId]}
                  </button>
                );
              })}
            </div>
            <p className="fm-muted-xs fm-tab-hint">
              {sharedPack.tabs.manualHint}
            </p>
          </div>

          <div
            role="tabpanel"
            id={`fm-tabpanel-${activeTab}`}
            aria-labelledby={`fm-tab-${activeTab}`}
            className="fm-tabpanel-grid"
            data-testid={`tabpanel-${activeTab}`}
          >
            <ResultOverview className="ai-overview pf-shell">
              {activeHasResult ? (
                <ProfileBoard
                  s={sharedPack}
                  p={proportions}
                  f={faceShape}
                  c={color}
                  a={ageResult}
                  tab={activeTab}
                  full={full}
                  summary={summary}
                  photo={photoUrl}
                  open={(t) => {
                    setFocusedTabIdx(VISION_TAB_ORDER.indexOf(t));
                    activateTab(t);
                    window.scrollTo(0, 0);
                  }}
                >
                  <div
                    className="fm-panel-visual"
                    style={
                      activeTab === "color" && drape
                        ? { background: drape, padding: 10, borderRadius: 16 }
                        : undefined
                    }
                  >
                    <FaceOverlay
                      highlight={highlight}
                      imageUrl={photoUrl}
                      metrics={metrics}
                      activeTab={activeTab}
                      hairlineOffsetRatio={hairlineOffset}
                      colorResult={color}
                      activeEyedropper={activeEyedropper}
                      onPickColorPoint={handlePickColorPoint}
                    />
                  </div>
                </ProfileBoard>
              ) : (
                <h2 className="ai-result-heading" tabIndex={-1}>
                  {sharedPack.tabs[activeTab]}
                </h2>
              )}
              {activeHasResult && (
                <div className="pf-actions">
                  <p>{full ? sharedPack.shareCard.cardDisclaimer : tip}</p>
                  <div className="fm-share-footer">
                    {full ? (
                      <>
                        <button
                          className="fm-btn fm-btn-primary"
                          data-testid="btn-open-combined-card"
                          onClick={() => openCard("combined")}
                        >
                          {d.download}
                        </button>
                        <button
                          className="fm-btn fm-btn-secondary"
                          onClick={() => setProfile(false)}
                        >
                          {d.back}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="fm-btn fm-btn-primary"
                          data-testid="btn-view-profile"
                          disabled={loadingStage === "age"}
                          onClick={() =>
                            completedCount === 4
                              ? setProfile(true)
                              : profileDialog.current?.showModal()
                          }
                        >
                          {profile ? d.loading : d.view}
                        </button>
                        <button
                          className="fm-btn fm-btn-secondary"
                          data-testid="btn-open-single-card"
                          onClick={() => openCard("single")}
                        >
                          {u.save}
                        </button>
                        {completedCount > 1 && (
                          <button
                            className="fm-btn fm-btn-secondary"
                            data-testid="btn-open-combined-card"
                            onClick={() => openCard("combined")}
                          >
                            {d.partial}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
              <dialog
                ref={profileDialog}
                className="pf-dialog"
                aria-labelledby="pf-consent"
              >
                <h3 id="pf-consent">{d.ask}</h3>
                <p>{d.info}</p>
                <button
                  className="fm-btn fm-btn-primary"
                  data-testid="confirm-profile"
                  onClick={() => {
                    profileDialog.current?.close();
                    revealProfile();
                  }}
                >
                  {d.confirm}
                </button>
                <button
                  className="fm-btn fm-btn-ghost"
                  onClick={() => profileDialog.current?.close()}
                >
                  {d.cancel}
                </button>
              </dialog>
            </ResultOverview>
            {!full && (
              <ResultSection
                title={sharedPack.tabs[activeTab]}
                headingLevel={2}
                className="ai-reading"
              >
                <div className="fm-panel-content">
                  <h3
                    className="fm-panel-heading"
                    data-testid="active-panel-heading"
                  >
                    {interpolate(sharedPack.tabs.activePanelHeading, {
                      tab: sharedPack.tabs[activeTab],
                    })}
                  </h3>

                  {/* PROPORTIONS */}
                  {activeTab === "proportions" &&
                    (proportions ? (
                      <ProportionsPanel
                        highlight={highlight}
                        onHighlight={(id) => {
                          highlightPart(id);
                          document
                            .querySelector(".ai-overview")
                            ?.scrollIntoView({ block: "center" });
                        }}
                        result={proportions}
                        shared={sharedPack}
                        onHairlineChange={handleHairlineChange}
                      />
                    ) : (
                      <div
                        className="fm-consent-gate"
                        data-testid="gate-proportions"
                      >
                        <h4>{sharedPack.sensitiveGate.proportionsTitle}</h4>
                        <p>{sharedPack.sensitiveGate.proportionsDesc}</p>
                        <button
                          type="button"
                          className="fm-btn fm-btn-primary"
                          data-testid="btn-confirm-proportions"
                          onClick={() =>
                            preparedRef.current &&
                            computeTabNow(
                              "proportions",
                              metrics,
                              preparedRef.current,
                            )
                          }
                        >
                          {sharedPack.sensitiveGate.proportionsAction}
                        </button>
                      </div>
                    ))}

                  {/* FACE SHAPE */}
                  {activeTab === "face-shape" && faceShape && (
                    <FaceShapePanel result={faceShape} shared={sharedPack} />
                  )}

                  {/* PERSONAL COLOR */}
                  {activeTab === "color" && color && (
                    <ColorStudio
                      onDrape={setDrape}
                      result={color}
                      shared={sharedPack}
                      portraitUrl={photoUrl}
                      activeEyedropper={activeEyedropper}
                      onSelectEyedropper={(x) => {
                        setActiveEyedropper(x);
                        if (x)
                          document
                            .querySelector(".fm-panel-visual")
                            ?.scrollIntoView({ block: "center" });
                      }}
                      onToggleWb={handleToggleWb}
                      onResetColor={handleResetColor}
                      onSelectSeason={handleSelectSeason}
                    />
                  )}

                  {/* VISUAL AGE */}
                  {activeTab === "age" &&
                    (ageResult ? (
                      <AgeResult
                        locale={locale}
                        result={ageResult}
                        shared={sharedPack}
                        realAgeInput={realAgeInput}
                        onRealAgeChange={setRealAgeInput}
                        onRetryAge={() =>
                          preparedRef.current &&
                          void runAgeInference(metrics, preparedRef.current)
                        }
                      />
                    ) : (
                      <div className="fm-consent-gate" data-testid="gate-age">
                        <h4>{sharedPack.sensitiveGate.ageTitle}</h4>
                        <p>{sharedPack.sensitiveGate.ageDesc}</p>
                        <button
                          type="button"
                          className="fm-btn fm-btn-primary"
                          disabled={loadingStage === "age"}
                          data-testid="btn-confirm-age"
                          onClick={() =>
                            preparedRef.current &&
                            void runAgeInference(metrics, preparedRef.current)
                          }
                        >
                          {sharedPack.sensitiveGate.ageAction}
                        </button>
                      </div>
                    ))}
                </div>
              </ResultSection>
            )}
          </div>
        </ResultPage>
      )}

      {shareOpen && (
        <ShareCardModal
          drape={drape}
          metrics={metrics}
          open={shareOpen}
          initialMode={shareInitialMode}
          activeTab={activeTab}
          cleanEntryUrl={cleanEntryUrl}
          entryUrl={"https://fermatmind.com" + buildToolPath(locale, slug)}
          isRtl={isRtl}
          shared={sharedPack}
          avatarUrl={photoUrl}
          proportions={proportions}
          faceShape={faceShape}
          color={color}
          age={ageResult}
          onClose={() => setShareOpen(false)}
        />
      )}
    </section>
  );
}
