"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Download } from "lucide-react";
import { interestCodeSummary, readingRoles, RIASEC_DIMENSIONS, type DeepReportData } from "./model";
import { getReportPortrait, type Career94ReportLocale } from "@/content/career94/report-copy";
import { interestOverviewCopy } from "@/content/career94/interest-report-copy";
import { getReportRoleTitle } from "@/content/career94/localizedRoleCopy";
import { interestIcons } from "./interestIcons";
import ui from "./result.module.css";

const shareCopy = {
  zh: {
    button: "导出探索坐标分享卡 PNG", title: "职业兴趣分享卡", close: "关闭预览",
    interests: "本次职业兴趣", explore: "可探索职业", priority: "优先探索职业", separator: "、",
    save: "保存高清 PNG 分享卡", loading: "正在生成…", saved: "已发起 PNG 下载",
    unavailable: "图片生成失败", error: "生成失败，请重试", filename: "FermatMind-职业兴趣分享卡.png",
    font: '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif',
  },
  "zh-TW": {
    button: "匯出職涯興趣分享卡 PNG", title: "職涯興趣分享卡", close: "關閉預覽",
    interests: "本次職涯興趣", explore: "可探索的職業", priority: "優先探索的職業", separator: "、",
    save: "儲存高畫質 PNG 分享卡", loading: "正在產生…", saved: "已開始下載 PNG",
    unavailable: "無法產生圖片", error: "產生失敗，請重試", filename: "FermatMind-職涯興趣分享卡.png",
    font: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif',
  },
  en: {
    button: "Export Interest Card as PNG", title: "Career Interest Card", close: "Close preview",
    interests: "Career interests", explore: "Careers to explore", priority: "Careers to explore first", separator: ", ",
    save: "Save high-resolution PNG", loading: "Generating…", saved: "PNG download started",
    unavailable: "Could not create the image", error: "Could not save the image. Try again.", filename: "FermatMind-Career-Interest-Card.png",
    font: 'system-ui, sans-serif',
  },
} as const;

export const shareButtonLabel = {
  zh: shareCopy.zh.button, "zh-TW": shareCopy["zh-TW"].button, en: shareCopy.en.button,
} as const;
const colors = { R: "#38738a", I: "#7453a5", A: "#a55077", S: "#2e786a", E: "#926220", C: "#4a699f" } as const;

function drawCard(canvas: HTMLCanvasElement, title: string, codes: readonly (keyof typeof colors)[],
  interestStatus: string, jobs: readonly string[], jobLabel: string, legendIcons: readonly HTMLImageElement[], locale: Career94ReportLocale) {
  const context = canvas.getContext("2d");
  if (!context) return false;
  const ctx = context;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  const overview = interestOverviewCopy[locale];
  const ink = "#143e36";
  const muted = "#45675d";

  function text(line: string, x: number, y: number, size: number, color = ink, weight = 650, width = 408) {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px ${shareCopy[locale].font}`;
    ctx.fillText(line, x, y, width);
  }
  function box(x: number, y: number, width: number, height: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fillStyle = color;
    ctx.fill();
  }

  const paper = ctx.createLinearGradient(0, 0, 455, 620);
  paper.addColorStop(0, "#f7f6eb");
  paper.addColorStop(.63, "#e1efe3");
  paper.addColorStop(1, "#f5f6eb");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 480, 620);
  text(title, 36, 117, 42, ink, 790);

  box(30, 151, 420, 215, 17, "#f4f8ef");
  text(codes.length ? overview.code : overview.distribution, 49, 185, 15, muted, 700);
  if (codes.length) {
    const x = 130;
    const y = 260;
    const points = Array.from({ length: 6 }, (_, index) => {
      const angle = (index * Math.PI) / 3 - Math.PI / 2;
      return [x + Math.cos(angle) * 62, y + Math.sin(angle) * 62] as const;
    });
    ctx.beginPath();
    points.forEach(([px, py], index) => index ? ctx.lineTo(px, py) : ctx.moveTo(px, py));
    ctx.closePath();
    ctx.fillStyle = "#f6f8ef";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    points.forEach(([px, py], index) => {
      const next = points[(index + 1) % points.length];
      const code = RIASEC_DIMENSIONS[index];
      ctx.beginPath();
      ctx.moveTo(px + (next[0] - px) * .075, py + (next[1] - py) * .075);
      ctx.lineTo(next[0] - (next[0] - px) * .075, next[1] - (next[1] - py) * .075);
      ctx.strokeStyle = codes.includes(code) ? colors[code] : "#b4c8bf";
      ctx.stroke();
    });
    ctx.textAlign = "center";
    text(codes.join(""), x, 278, 46, ink, 800, 104);
    ctx.textAlign = "left";
    codes.forEach((code, index) => {
      const line = 228 + index * 40;
      ctx.drawImage(legendIcons[index], 237, line - 19, 23, 23);
      text(overview.labels[code][0], 271, line, 20, colors[code], 700, 148);
    });
  } else {
    text(interestStatus, 49, 270, 36, ink, 740, 378);
  }

  if (jobs.length) {
    box(30, 388, 420, 177, 17, "#fafbf1");
    text(jobLabel, 49, 423, 14, muted, 730);
    jobs.forEach((job, index) => text(job, 49, 458 + index * 36, 19, ink, 700, 385));
  }
  return true;
}

async function loadLegendIcon(svg: SVGSVGElement) {
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await image.decode();
  return image;
}

async function saveCard(canvas: HTMLCanvasElement, filename: string) {
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(value => value ? resolve(value) : reject(new Error("PNG unavailable")), "image/png"));
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ShareDialog({ report, onClose, locale = "zh" }: { report: DeepReportData; onClose: () => void; locale?: Career94ReportLocale }) {
  const copy = shareCopy[locale];
  const overview = interestOverviewCopy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const legend = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const poster = useMemo(() => {
    const title = getReportPortrait(locale, report.archetype.id, report.archetype.name_zh).title;
    const { codes, complete } = interestCodeSummary(report.interest, report.shape);
    const jobs = [...new Set(readingRoles(report.directions).primary.map(job => getReportRoleTitle(locale, job)))].slice(0, 3);
    const jobLabel = report.shape.flat ? copy.explore : copy.priority;
    const interestStatus = !complete ? overview.incomplete : report.shape.flat ? overview.flat : overview.tied;
    return { title, codes, jobs, jobLabel, interestStatus };
  }, [report, locale, copy, overview]);
  const { title, codes, jobs, jobLabel, interestStatus } = poster;
  const interestText = codes.length ? `${codes.join("")} · ${codes.map(code => overview.labels[code][0]).join(copy.separator)}` : interestStatus;
  const summary = [title, `${copy.interests} · ${interestText}`, jobs.length ? `${jobLabel} · ${jobs.join(copy.separator)}` : ""].filter(Boolean).join("\n");

  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => {
    let active = true;
    const icons = Array.from(legend.current?.querySelectorAll("svg") ?? [], loadLegendIcon);
    Promise.all([document.fonts.ready, Promise.all(icons)]).then(([, images]) => {
      if (!active || !canvas.current) return;
      if (drawCard(canvas.current, poster.title, poster.codes, poster.interestStatus, poster.jobs, poster.jobLabel, images, locale)) setReady(true);
      else setStatus(copy.unavailable);
    }).catch(() => { if (active) setStatus(copy.unavailable); });
    return () => { active = false; };
  }, [poster, copy, locale]);

  return <dialog ref={dialog} className={ui.shareDialog} aria-labelledby="career94-share-title" onClose={onClose}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
    <div className={ui.dialogInner}>
      <div className={ui.dialogTop}>
        <h2 id="career94-share-title">{copy.title}</h2>
        <button type="button" className={ui.secondary} onClick={() => dialog.current?.close()}>{copy.close}</button>
      </div>
      <div className={ui.shareLayout}>
        <div hidden ref={legend}>
          {codes.map(code => {
            const Icon = interestIcons[code];
            return <Icon key={code} size={48} strokeWidth={1.65} color={colors[code]} />;
          })}
        </div>
        <canvas className={ui.sharePoster} ref={canvas} width={960} height={1240} data-share-preview role="img" aria-label={summary} />
        <div className={ui.shareDownload}>
          <button type="button" disabled={!ready || busy} className={ui.primary} onClick={async () => {
            if (!canvas.current) return;
            setBusy(true);
            try { await saveCard(canvas.current, copy.filename); setStatus(copy.saved); }
            catch { setStatus(copy.error); }
            finally { setBusy(false); }
          }}><Download size={16} aria-hidden="true" />{busy ? copy.loading : copy.save}</button>
          <span role="status">{status}</span>
        </div>
      </div>
    </div>
  </dialog>;
}
