import React, { useEffect, useRef, useState } from "react";
import { DEMO_SAMPLES } from "../../lib/ai-suite/registry/tools";
import { detectVisionCapabilities } from "../../lib/ai-suite/vision/capabilities";
import type { ImageQualityIssueCode } from "../../lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";

interface PhotoInputProps {
  shared: SharedContentPack;
  primaryCta: string;
  secondaryCta: string;
  hasPhoto: boolean;
  isBusy: boolean;
  onSelectBlob: (blob: Blob & { name?: string }) => void;
  onSelectSample: (sampleUrl: string) => void;
  onClear: () => void;
  onCameraError: (code: ImageQualityIssueCode) => void;
}

export function PhotoInput({
  shared,
  primaryCta,
  secondaryCta,
  hasPhoto,
  isBusy,
  onSelectBlob,
  onSelectSample,
  onClear,
  onCameraError,
}: PhotoInputProps) {
  const t = shared.photoInput;
  const galleryRef = useRef<HTMLInputElement | null>(null);
  const captureRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);

  const cameraId = useRef(0);
  const stopCameraStream = () => {
    cameraId.current++;
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        try {
          track.stop();
        } catch {
          // ignore
        }
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => {
    const onPageHide = () => stopCameraStream();
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      stopCameraStream();
    };
  }, []);

  // Wait for React to mount the video. A scheduled frame can run before commit.
  useEffect(() => {
    if (!cameraOpen) return;
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream) return;
    video.srcObject = stream;
    let active = true;
    video.play().catch(() => {
      if (!active || streamRef.current !== stream) return;
      stopCameraStream();
      onCameraError("camera_unavailable");
    });
    return () => {
      active = false;
      if (video.srcObject === stream) video.srcObject = null;
    };
  }, [cameraOpen, onCameraError]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return; // Cancel never starts model loading
    stopCameraStream();
    onSelectBlob(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onSelectBlob(file);
  };

  const handleOpenLiveCamera = async () => {
    const caps = detectVisionCapabilities();
    const id = ++cameraId.current;
    if (!caps.secureContext) {
      onCameraError("camera_insecure_context");
      return;
    }
    if (!caps.mediaDevices) {
      onCameraError("camera_unavailable");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 960 },
          height: { ideal: 1280 },
        },
        audio: false,
      });
      if (id !== cameraId.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      streamRef.current = stream;
      setCameraOpen(true);
    } catch (err) {
      const name = err instanceof Error ? err.name : "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        onCameraError("camera_denied");
      } else {
        onCameraError("camera_unavailable");
      }
    }
  };

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      stopCameraStream();
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0);
      canvas.toBlob(
        (blob) => {
          canvas.width = 0;
          canvas.height = 0;
          stopCameraStream();
          if (blob) onSelectBlob(blob);
        },
        "image/jpeg",
        0.92,
      );
    } else {
      stopCameraStream();
    }
  };

  return (
    <div className="fm-ai-input-wrap" data-testid="photo-input">
      {/* Hidden gallery & native device capture inputs kept separate per spec */}
      <input
        ref={galleryRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
        className="fm-sr-only"
        data-testid="file-input-gallery"
        onChange={handleFileChange}
      />
      <input
        ref={captureRef}
        type="file"
        accept="image/*"
        capture="user"
        className="fm-sr-only"
        data-testid="file-input-capture"
        onChange={handleFileChange}
      />

      {!hasPhoto ? (
        <div
          className={`fm-ai-dropzone${dragActive ? " is-drag" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
        >
          <div className="fm-ai-action-row">
            <button
              type="button"
              className="fm-btn fm-btn-primary"
              disabled={isBusy}
              data-testid="btn-choose-photo"
              onClick={() => galleryRef.current?.click()}
            >
              {primaryCta || t.choosePhoto}
            </button>
            <button
              type="button"
              className="fm-btn fm-btn-secondary"
              disabled={isBusy}
              data-testid="btn-try-default-sample"
              onClick={() => onSelectSample(DEMO_SAMPLES[0].url)}
            >
              {secondaryCta}
            </button>
            <button
              type="button"
              className="fm-btn fm-btn-ghost"
              disabled={isBusy}
              data-testid="btn-native-capture"
              onClick={() => captureRef.current?.click()}
            >
              {t.takePhotoNative}
            </button>
            <button
              type="button"
              className="fm-btn fm-btn-ghost"
              disabled={isBusy}
              data-testid="btn-live-camera"
              onClick={handleOpenLiveCamera}
            >
              {t.openLiveCamera}
            </button>
          </div>
          <p className="fm-ai-drop-hint">{t.dropHint}</p>
          <p className="fm-ai-privacy-pill" data-testid="privacy-notice">
            {t.privacyNotice}
          </p>

          <div className="fm-ai-samples-bar">
            <span className="fm-ai-samples-title">{shared.suite.pick}</span>
            <div className="fm-ai-samples-grid">
              {DEMO_SAMPLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="fm-sample-chip"
                  disabled={isBusy}
                  data-testid={`btn-sample-${s.id}`}
                  onClick={() => {
                    stopCameraStream();
                    onSelectSample(s.url);
                  }}
                >
                  <picture>
                    <img
                      src={s.url.replace(".jpg", ".webp")}
                      alt={t[s.labelKey]}
                      width={44}
                      height={44}
                      loading="lazy"
                    />
                  </picture>
                  <span>{t[s.labelKey]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="fm-ai-toolbar-loaded">
          {!isBusy && <span className="fm-badge-ok">{t.readyBadge}</span>}
          <div className="fm-ai-toolbar-actions">
            <button
              type="button"
              className="fm-btn fm-btn-ghost fm-btn-sm"
              disabled={isBusy}
              data-testid="btn-change-photo"
              onClick={() => galleryRef.current?.click()}
            >
              {t.changePhoto}
            </button>
            <button
              type="button"
              className="fm-btn fm-btn-danger fm-btn-sm"
              data-testid="btn-clear-photo"
              onClick={() => {
                stopCameraStream();
                onClear();
              }}
            >
              {t.clearPhoto}
            </button>
          </div>
        </div>
      )}

      {cameraOpen && (
        <div
          className="fm-camera-modal"
          role="dialog"
          aria-modal="true"
          data-testid="camera-modal"
        >
          <div className="fm-camera-box">
            <video
              ref={videoRef}
              playsInline
              muted
              className="fm-camera-video"
            />
            <p className="fm-muted-sm">{t.cameraNote}</p>
            <div className="fm-ai-action-row">
              <button
                type="button"
                className="fm-btn fm-btn-primary"
                data-testid="btn-camera-capture"
                onClick={handleCaptureFrame}
              >
                {t.cameraCaptureBtn}
              </button>
              <button
                type="button"
                className="fm-btn fm-btn-ghost"
                data-testid="btn-camera-cancel"
                onClick={stopCameraStream}
              >
                {t.cameraCancelBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
