import React, { useState } from "react";
import type {
  ColorAnalysisResult,
  FaceMetrics,
  VisionTabId,
} from "../../lib/ai-suite/schemas/types";
import { LANDMARK_IDX } from "../../lib/ai-suite/vision/faceMetrics";

interface FaceOverlayProps {
  highlight: string;
  imageUrl: string;
  metrics: FaceMetrics;
  activeTab: VisionTabId;
  hairlineOffsetRatio?: number;
  colorResult?: ColorAnalysisResult | null;
  activeEyedropper?: "skin" | "iris" | "hair" | null;
  onPickColorPoint?: (
    target: "skin" | "iris" | "hair",
    pt: { x: number; y: number },
  ) => void;
}

export function FaceOverlay({
  highlight,
  imageUrl,
  metrics,
  activeTab,
  hairlineOffsetRatio = 0,
  colorResult,
  activeEyedropper,
  onPickColorPoint,
}: FaceOverlayProps) {
  const [hoverPt, setHoverPt] = useState<{ x: number; y: number } | null>(null);
  const lm = metrics.landmarks;
  const fL = lm[LANDMARK_IDX.FOREHEAD_LEFT];
  const fR = lm[LANDMARK_IDX.FOREHEAD_RIGHT];
  const cL = lm[LANDMARK_IDX.CHEEK_LEFT];
  const cR = lm[LANDMARK_IDX.CHEEK_RIGHT];
  const jL = lm[LANDMARK_IDX.JAW_LEFT];
  const jR = lm[LANDMARK_IDX.JAW_RIGHT];
  const fTop = lm[LANDMARK_IDX.FOREHEAD_TOP];
  const chin = lm[LANDMARK_IDX.CHIN];
  const brow = lm[LANDMARK_IDX.BROW_MID];
  const nose = lm[LANDMARK_IDX.NOSE_BASE];
  const eLO = lm[LANDMARK_IDX.LEFT_EYE_OUTER];
  const eLI = lm[LANDMARK_IDX.LEFT_EYE_INNER];
  const eRI = lm[LANDMARK_IDX.RIGHT_EYE_INNER];
  const eRO = lm[LANDMARK_IDX.RIGHT_EYE_OUTER];

  const baseSpan = Math.max(0.01, chin.y - fTop.y);
  const adjHairY = Math.max(0.02, fTop.y - hairlineOffsetRatio * baseSpan);

  const handlePointerEvent = (
    e: React.MouseEvent<HTMLDivElement>,
    commit: boolean,
  ) => {
    if (activeTab !== "color" || !activeEyedropper || !onPickColorPoint) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(
      0.01,
      Math.min(0.99, (e.clientX - rect.left) / rect.width),
    );
    const y = Math.max(
      0.01,
      Math.min(0.99, (e.clientY - rect.top) / rect.height),
    );
    setHoverPt({ x, y });
    if (commit) {
      onPickColorPoint(activeEyedropper, { x, y });
    }
  };

  return (
    <div
      className={`fm-overlay-stage${activeTab === "color" && activeEyedropper ? " is-eyedropper" : ""}`}
      data-testid="face-overlay"
      onPointerMove={(e) => handlePointerEvent(e, false)}
      onPointerDown={(e) => handlePointerEvent(e, false)}
      style={{ touchAction: activeEyedropper ? "none" : "auto" }}
      onMouseLeave={() => setHoverPt(null)}
      onClick={(e) => handlePointerEvent(e, true)}
    >
      <picture>
        <img
          src={imageUrl}
          alt=""
          className="fm-overlay-img"
          draggable={false}
        />
      </picture>
      <svg
        className="fm-overlay-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {activeTab === "proportions" && (
          <g>
            {/* Vertical midline */}
            <line
              x1={metrics.midlineX * 100}
              y1={adjHairY * 100}
              x2={metrics.midlineX * 100}
              y2={chin.y * 100}
              stroke="#a7e934"
              strokeWidth="0.55"
              strokeDasharray="1.8 1.4"
            />
            {/* Facial thirds horizontal guides */}
            {[adjHairY, brow.y, nose.y, chin.y].map((y, idx) => (
              <line
                key={idx}
                x1={cL.x * 100}
                y1={y * 100}
                x2={cR.x * 100}
                y2={y * 100}
                stroke={idx === 0 ? "#f4a261" : "#15b8ab"}
                strokeWidth={idx === 0 ? "0.65" : "0.45"}
                strokeDasharray={idx === 0 ? "2 1.2" : undefined}
              />
            ))}
            {/* Five-eyes vertical guides */}
            {[cL.x, eLO.x, eLI.x, eRI.x, eRO.x, cR.x].map((x, idx) => (
              <line
                key={`e${idx}`}
                x1={x * 100}
                y1={(eLO.y - 0.05) * 100}
                x2={x * 100}
                y2={(eLO.y + 0.05) * 100}
                stroke="#ffffff"
                strokeOpacity="0.82"
                strokeWidth="0.4"
              />
            ))}
          </g>
        )}

        {activeTab === "face-shape" && (
          <g>
            {/* Forehead width */}
            <line
              x1={fL.x * 100}
              y1={fL.y * 100}
              x2={fR.x * 100}
              y2={fR.y * 100}
              stroke="#f4a261"
              strokeWidth="0.7"
            />
            {/* Cheekbone width */}
            <line
              x1={cL.x * 100}
              y1={cL.y * 100}
              x2={cR.x * 100}
              y2={cR.y * 100}
              stroke="#a7e934"
              strokeWidth="0.75"
            />
            {/* Jaw width */}
            <line
              x1={jL.x * 100}
              y1={jL.y * 100}
              x2={jR.x * 100}
              y2={jR.y * 100}
              stroke="#15b8ab"
              strokeWidth="0.7"
            />
            {/* Face length */}
            <line
              x1={fTop.x * 100}
              y1={fTop.y * 100}
              x2={chin.x * 100}
              y2={chin.y * 100}
              stroke="#ffffff"
              strokeWidth="0.55"
              strokeDasharray="1.8 1.2"
            />
            {/* Jaw contour polygon */}
            <polyline
              points={`${fL.x * 100},${fL.y * 100} ${cL.x * 100},${cL.y * 100} ${jL.x * 100},${jL.y * 100} ${chin.x * 100},${chin.y * 100} ${jR.x * 100},${jR.y * 100} ${cR.x * 100},${cR.y * 100} ${fR.x * 100},${fR.y * 100}`}
              fill="none"
              stroke="rgba(167,233,52,0.6)"
              strokeWidth="0.5"
            />
          </g>
        )}

        {activeTab === "color" && colorResult && (
          <g>
            {[
              {
                key: "skin",
                pt: colorResult.skin.point,
                hex: colorResult.skin.hex,
              },
              {
                key: "iris",
                pt: colorResult.iris.point,
                hex: colorResult.iris.hex,
              },
              {
                key: "hair",
                pt: colorResult.hair.point,
                hex: colorResult.hair.hex,
              },
            ].map((item) => (
              <g key={item.key}>
                <circle
                  cx={item.pt.x * 100}
                  cy={item.pt.y * 100}
                  r="2.4"
                  fill={item.hex}
                  stroke="#ffffff"
                  strokeWidth="0.7"
                />
                <circle
                  cx={item.pt.x * 100}
                  cy={item.pt.y * 100}
                  r="3.2"
                  fill="none"
                  stroke="#07111c"
                  strokeWidth="0.4"
                />
              </g>
            ))}
          </g>
        )}

        {activeTab === "age" && (
          <rect
            x={metrics.bbox.x * 100}
            y={metrics.bbox.y * 100}
            width={metrics.bbox.width * 100}
            height={metrics.bbox.height * 100}
            rx="2"
            fill="none"
            stroke="#a7e934"
            strokeWidth="0.65"
            strokeDasharray="2 1.4"
          />
        )}
        {activeTab === "proportions" && highlight && (
          <g stroke="#fff192" strokeWidth="1.25" fill="none">
            {(
              {
                symmetry: [
                  [10, 152],
                  [33, 263],
                ],
                "five-eyes": [[33, 133, 362, 263]],
                "facial-thirds": [[10, 168, 2, 152]],
                "jaw-cheek": [[234, 172, 152, 397, 454]],
                "width-length": [
                  [234, 454],
                  [10, 152],
                ],
              } as Record<string, number[][]>
            )[highlight]?.map((ids, i) => (
              <polyline
                key={i}
                points={ids
                  .map((id) => [lm[id].x * 100, lm[id].y * 100].join(","))
                  .join(" ")}
              />
            ))}
          </g>
        )}
      </svg>

      {/* Magnified loupe when user is picking color points */}
      {activeTab === "color" && activeEyedropper && hoverPt && (
        <div
          className="fm-color-loupe"
          style={{
            left: `${Math.min(82, Math.max(8, hoverPt.x * 100))}%`,
            top: `${Math.max(8, hoverPt.y * 100 - 16)}%`,
            backgroundImage: `url(${imageUrl})`,
            backgroundPosition: `${hoverPt.x * 100}% ${hoverPt.y * 100}%`,
            backgroundSize: "400% 400%",
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
