import React, { useEffect, useState } from "react";
import { interpolate } from "../../lib/ai-suite/registry/i18n";
import { VISION_TAB_ORDER } from "../../lib/ai-suite/registry/tools";
import { renderVisionShareCard } from "../../lib/ai-suite/sharing/cardRenderer";
import type {
  AgeEstimateResult,
  ColorAnalysisResult,
  FaceShapeResult,
  ProportionResult,
  VisionTabId,
} from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface ShareCardModalProps {
  drape: string;
  metrics: import("@/lib/ai-suite/schemas/types").FaceMetrics | null;
  open: boolean;
  initialMode: "single" | "combined";
  activeTab: VisionTabId;
  cleanEntryUrl: string;
  entryUrl: string;
  isRtl: boolean;
  shared: SharedContentPack;
  avatarUrl: string | null;
  proportions: ProportionResult | null;
  faceShape: FaceShapeResult | null;
  color: ColorAnalysisResult | null;
  age: AgeEstimateResult | null;
  onClose: () => void;
}

export function ShareCardModal({
  open,
  metrics,
  drape,
  initialMode,
  activeTab,
  cleanEntryUrl,
  entryUrl,
  isRtl,
  shared,
  avatarUrl,
  proportions,
  faceShape,
  color,
  age,
  onClose,
}: ShareCardModalProps) {
  const t = shared.shareCard;
  const [mode, setMode] = useState<"single" | "combined">(initialMode);
  const [includeAvatar, setIncludeAvatar] = useState(false); // STRICTLY OFF BY DEFAULT
  const [hideScore, setHideScore] = useState(false);
  const [hideAge, setHideAge] = useState(false);
  const [selectedTabs, setSelectedTabs] = useState<VisionTabId[]>([activeTab]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cardBlob, setCardBlob] = useState<Blob | null>(null);
  const [failed, fail] = useState(false);
  const [rendering, setRendering] = useState(false);

  const completedMap: Record<VisionTabId, boolean> = {
    proportions: Boolean(proportions),
    color: Boolean(color),
    "face-shape": Boolean(faceShape),
    age: Boolean(age && age.status === "ready"),
  };

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setIncludeAvatar(false);
    if (initialMode === "single") {
      setSelectedTabs(completedMap[activeTab] ? [activeTab] : []);
    } else {
      const done = VISION_TAB_ORDER.filter((tab) => completedMap[tab]);
      setSelectedTabs(done);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialMode, activeTab]);

  const effectiveTabs =
    mode === "single"
      ? completedMap[activeTab]
        ? [activeTab]
        : []
      : selectedTabs.filter((tab) => completedMap[tab]);

  const tabKey = effectiveTabs.join(",");
  const isFourInOne = mode === "combined" && effectiveTabs.length === 4;

  useEffect(() => {
    if (!open || effectiveTabs.length === 0) {
      setCardBlob(null);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      return;
    }

    let cancelled = false;
    setCardBlob(null);
    setPreviewUrl(null);
    fail(false);
    setRendering(true);

    const cardTitle =
      mode === "single"
        ? shared.tabs[activeTab]
        : isFourInOne
          ? t.fourInOneTitle
          : interpolate(t.partialCombinedTitle, {
              count: effectiveTabs.length,
            });

    const shapeLabels: Record<string, string> = {};
    for (const [k, v] of Object.entries(shared.faceShapeUi.shapes)) {
      shapeLabels[k] = (v as { name: string }).name;
    }

    renderVisionShareCard({
      mode,
      selectedTabs: effectiveTabs,
      metrics,
      drape,
      labels: shared,
      includeAvatar,
      hideScore,
      hideAge,
      avatarImageUrl: includeAvatar ? avatarUrl : null,
      cleanEntryUrl: mode === "combined" ? entryUrl : cleanEntryUrl,
      isRtl,
      proportions,
      faceShape,
      color,
      age,
      copy: {
        brandTitle: t.cardBrandTitle,
        previewBadge: t.cardPreviewBadge,
        cardTitle,
        cardSubtitle: t.cardDisclaimer,
        footerCta: t.cardFooterCta,
        footerDisclaimer: t.cardDisclaimer,
        qrCaption: t.cardQrCaption,
        sectionMetrics: t.sectionMetrics,
        sectionShape: t.sectionShape,
        sectionColor: t.sectionColor,
        sectionAge: t.sectionAge,
        sectionJobActions: t.sectionJobActions,
        avatarPlaceholderTitle: t.avatarPlaceholderTitle,
        avatarPlaceholderSub: t.avatarPlaceholderSub,
        metricLabels: {
          ...shared.proportionsUi.metricNames,
          harmonyIndex: shared.proportionsUi.harmonyLabel,
          lengthToCheekbone: shared.faceShapeUi.ratioLabels.lengthToCheekbone,
          jawToCheekbone: shared.faceShapeUi.ratioLabels.jawToCheekbone,
          undertone: shared.colorUi.axisUndertone,
          valueDepth: shared.colorUi.axisValue,
          chromaClarity: shared.colorUi.axisChroma,
        },
        shapeLabels,
        seasonLabels: shared.colorUi.seasons12,
        jobLabels: { delegatable: "", review: "", core: "", note: "" },
        jobActionTexts: {},
      },
    })
      .then((blob) => {
        if (cancelled) return;
        const nextUrl = URL.createObjectURL(blob);
        setCardBlob(blob);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextUrl;
        });
      })
      .catch(() => {
        if (!cancelled) {
          setCardBlob(null);
          fail(true);
        }
      })
      .finally(() => {
        if (!cancelled) setRendering(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    open,
    mode,
    tabKey,
    includeAvatar,
    hideScore,
    hideAge,
    cleanEntryUrl,
    entryUrl,
    isRtl,
  ]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const dialog = React.useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const root = dialog.current;
    if (!root) return;
    root.showModal();
    return () => root.close();
  }, []);
  if (!open) return null;

  const toggleTab = (tab: VisionTabId) => {
    if (!completedMap[tab]) return;
    setSelectedTabs((prev) =>
      prev.includes(tab) ? prev.filter((x) => x !== tab) : [...prev, tab],
    );
  };

  const handleDownload = () => {
    if (!cardBlob || rendering || !effectiveTabs.length) return;
    const url = URL.createObjectURL(cardBlob);
    const a = document.createElement("a");
    // Safe sanitized filename: never contains user name, age, or numeric score
    a.download =
      mode === "combined"
        ? "fermatmind-ai-style-profile.png"
        : `fermatmind-${activeTab}-card.png`;
    a.href = url;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={t.modalTitle}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      data-testid="share-card-modal"
    >
      <div className="fm-modal-panel">
        <div className="fm-row-between">
          <h3>{t.modalTitle}</h3>
          <button
            type="button"
            className="fm-btn fm-btn-ghost fm-btn-sm"
            onClick={onClose}
          >
            {t.closeBtn}
          </button>
        </div>

        <div className="fm-btn-group" style={{ marginTop: 12 }}>
          <button
            type="button"
            className={`fm-btn fm-btn-sm ${mode === "single" ? "fm-btn-primary" : "fm-btn-ghost"}`}
            data-testid="btn-card-mode-single"
            onClick={() => setMode("single")}
          >
            {t.modeSingle}
          </button>
          <button
            type="button"
            className={`fm-btn fm-btn-sm ${mode === "combined" ? "fm-btn-primary" : "fm-btn-ghost"}`}
            data-testid="btn-card-mode-combined"
            onClick={() => {
              setMode("combined");
              setSelectedTabs(
                VISION_TAB_ORDER.filter((tab) => completedMap[tab]),
              );
            }}
          >
            {t.modeCombined}
          </button>
        </div>

        <div className="fm-modal-grid">
          <div className="fm-modal-controls">
            {mode === "combined" && (
              <div className="fm-subcard">
                <div className="fm-label-bold">{t.moduleSelectionHeading}</div>
                <div className="fm-check-list">
                  {VISION_TAB_ORDER.map((tab) => {
                    const done = completedMap[tab];
                    const checked = effectiveTabs.includes(tab);
                    return (
                      <label
                        key={tab}
                        className={`fm-check-item${!done ? " is-disabled" : ""}`}
                        data-testid={`card-module-${tab}`}
                      >
                        <input
                          type="checkbox"
                          disabled={!done}
                          checked={checked}
                          onChange={() => toggleTab(tab)}
                        />
                        <span>
                          <strong>{shared.tabs[tab]}</strong>
                          {!done && (
                            <span className="fm-muted-xs">
                              {" "}
                              · {t.moduleNotCompleted}
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="fm-subcard">
              <label className="fm-check-item">
                <input
                  type="checkbox"
                  checked={includeAvatar}
                  data-testid="toggle-card-avatar"
                  onChange={(e) => setIncludeAvatar(e.target.checked)}
                />
                <span>{t.includeAvatarToggle}</span>
              </label>

              {effectiveTabs.includes("proportions") && (
                <label className="fm-check-item">
                  <input
                    type="checkbox"
                    checked={hideScore}
                    data-testid="toggle-card-hide-score"
                    onChange={(e) => setHideScore(e.target.checked)}
                  />
                  <span>{t.hideScoreToggle}</span>
                </label>
              )}

              {effectiveTabs.includes("age") && (
                <label className="fm-check-item">
                  <input
                    type="checkbox"
                    checked={hideAge}
                    data-testid="toggle-card-hide-age"
                    onChange={(e) => setHideAge(e.target.checked)}
                  />
                  <span>{t.hideAgeToggle}</span>
                </label>
              )}
            </div>

            <p className="fm-muted-xs">{t.noLoginNote}</p>

            <button
              type="button"
              className="fm-btn fm-btn-primary"
              disabled={!cardBlob || rendering || !effectiveTabs.length}
              data-testid="btn-download-png"
              onClick={handleDownload}
            >
              {t.downloadPngBtn}
            </button>
          </div>

          <div className="fm-modal-preview">
            {previewUrl ? (
              <picture>
                <img
                  src={previewUrl}
                  alt={t.modalTitle}
                  className="fm-card-preview-img"
                  data-testid="share-card-preview-img"
                />
              </picture>
            ) : (
              <div className="fm-card-preview-empty">
                {rendering
                  ? "…"
                  : failed
                    ? shared.suite.err
                    : t.moduleNotCompleted}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
