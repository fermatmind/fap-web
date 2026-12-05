import type { DisplayLocale } from "@/lib/i18n/locales";
import { sevenSinsCardPeaks, sevenSinsPosterSize, sevenSinsResultRadar, sevenSinsResultRadarAxes, sevenSinsResultRadarPoint, type SevenSinsCardRow } from "./sevenSinsCard";
import { sevenSinsResultTitles, sevenSinsShareCopy, sevenSinsTrackLabel } from "./sevenSinsShareCopy";

const tracks = ["sin", "virtue"] as const;
const colors = { sin: "#ffa0aa", virtue: "#f5d18c" };
const ink = "#f9ebd6";

export async function renderSevenSinsPoster(rows: SevenSinsCardRow[], locale: DisplayLocale, url: string) {
  const { default: QRCode } = await import("qrcode");
  await document.fonts.ready;
  const qr = await QRCode.toCanvas(url, { width: 154, margin: 4, errorCorrectionLevel: "M", color: { dark: "#211b18", light: "#ffffff" } });
  const canvas = document.createElement("canvas");
  canvas.width = sevenSinsPosterSize.width;
  canvas.height = sevenSinsPosterSize.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas unavailable");
  const ctx = context;

  const copy = sevenSinsShareCopy[locale];
  const peaks = sevenSinsCardPeaks(rows);
  function text(value: string, x: number, y: number, size: number, color = ink, align: CanvasTextAlign = "left", maxWidth?: number) {
    ctx.fillStyle = color;
    ctx.font = `650 ${size}px system-ui, sans-serif`;
    ctx.textAlign = align;
    ctx.fillText(value, x, y, maxWidth);
  }
  const bg = ctx.createLinearGradient(0, 0, 1080, 1250);
  bg.addColorStop(0, "#31212c");
  bg.addColorStop(.65, "#151824");
  bg.addColorStop(1, "#241c24");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1440);
  ctx.strokeStyle = "#9a754a";
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 1032, 1216);
  const title = sevenSinsResultTitles[locale];
  const titleSize = 32;
  const titlePadding = 9;
  const titleGap = 7;
  ctx.font = `650 ${titleSize}px system-ui, sans-serif`;
  const beforeWidth = ctx.measureText(title.before).width;
  const highlightWidth = ctx.measureText(title.test).width + titlePadding * 2;
  const afterWidth = ctx.measureText(title.after).width;
  const titleStart = (canvas.width - beforeWidth - highlightWidth - afterWidth - titleGap * 2) / 2;
  const highlightStart = titleStart + beforeWidth + titleGap;

  ctx.fillStyle = "#a33d3b";
  ctx.beginPath();
  ctx.roundRect(highlightStart, 44, highlightWidth, 44, 7);
  ctx.fill();
  text(title.before, titleStart, 78, titleSize);
  text(title.test, highlightStart + titlePadding, 78, titleSize, "#fff");
  text(title.after, highlightStart + highlightWidth + titleGap, 78, titleSize);

  tracks.forEach((track, index) => {
    const x = 58 + index * 488;
    const leaders = peaks[track];
    ctx.fillStyle = track === "sin" ? "#472936" : "#493a2e";
    ctx.beginPath();
    ctx.roundRect(x, 104, 476, 166, 22);
    ctx.fill();
    ctx.strokeStyle = colors[track];
    ctx.stroke();
    text(track === "sin" ? copy.shadow : copy.light, x + 20, 141, 23, colors[track]);
    text(String(Math.round(leaders[0].scores[track])), x + 450, 156, 47, colors[track], "right");
    const names = leaders.map(row => sevenSinsTrackLabel(row, track, locale));
    const middle = names.length > 4 ? Math.ceil(names.length / 2) : names.length;
    text(names.slice(0, middle).join(" · "), x + 20, 202, 30, ink, "left", 435);
    if (middle < names.length) text(names.slice(middle).join(" · "), x + 20, 237, 29, ink, "left", 435);
    else if (names.length > 1) text(copy.tied, x + 20, 238, 20, colors[track]);
  });

  const showAxisScores = locale === "zh";
  const { center, radius, labelRadius, ticks } = sevenSinsResultRadar;
  const axesByTrack = {
    sin: sevenSinsResultRadarAxes(rows, "sin", showAxisScores),
    virtue: sevenSinsResultRadarAxes(rows, "virtue", showAxisScores),
  };
  const axes = [...axesByTrack.sin, ...axesByTrack.virtue];
  const ringAxes = [...axesByTrack.sin, ...[...axesByTrack.virtue].reverse()];
  function trace(points: ReturnType<typeof sevenSinsResultRadarPoint>[]) {
    ctx.beginPath();
    for (const [index, point] of points.entries()) {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    }
  }

  ctx.save();
  const radarScale = 1.42;
  ctx.translate(canvas.width / 2 - center.x * radarScale, 283);
  ctx.scale(radarScale, radarScale);
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#dbb78345";
  for (const tick of ticks) {
    const distance = radius * tick / 100;
    if (showAxisScores) {
      trace(ringAxes.map(({ track, index }) => sevenSinsResultRadarPoint(track, index, distance)));
      ctx.closePath();
    } else {
      ctx.beginPath();
      ctx.arc(center.x, center.y, distance, 0, Math.PI * 2);
    }
    ctx.stroke();
  }
  for (const { track, index } of axes) {
    trace([center, sevenSinsResultRadarPoint(track, index, radius)]);
    ctx.stroke();
  }
  ctx.strokeStyle = "#dbb78375";
  trace([{ x: center.x, y: center.y - radius }, { x: center.x, y: center.y + radius }]);
  ctx.stroke();

  for (const track of tracks) {
    const points = axesByTrack[track].map(({ index, score }) => sevenSinsResultRadarPoint(track, index, radius * score / 100));
    trace([center, ...points]);
    ctx.closePath();
    ctx.fillStyle = `${colors[track]}26`;
    ctx.fill();

    trace(showAxisScores ? [center, ...points, center] : points);
    ctx.strokeStyle = colors[track];
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash(!showAxisScores && track === "sin" ? [5, 4] : []);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = colors[track];
    ctx.strokeStyle = "#211a21";
    ctx.lineWidth = 1;
    for (const { x, y } of points) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  if (!showAxisScores) {
    for (const tick of [0, ...ticks]) {
      const y = center.y + radius * tick / 100;
      ctx.font = "650 13px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 3;
      ctx.strokeText(String(tick), center.x, y);
      text(String(tick), center.x, y, 13, ink, "center");
    }
  }
  for (const { track, index, row, score } of axes) {
    const { x, y } = sevenSinsResultRadarPoint(track, index, labelRadius);
    text(sevenSinsTrackLabel(row, track, locale), x, showAxisScores ? y - 4 : y, 16, colors[track], "center");
    if (showAxisScores) text(String(Math.round(score)), x, y + 18, 16, colors[track], "center");
  }
  ctx.restore();

  tracks.forEach((track, side) => {
    const x = 64 + side * 488;
    text(copy.legend[side], x, 795, 24, colors[track]);
    rows.forEach((row, index) => {
      const y = 842 + index * 46;
      text(sevenSinsTrackLabel(row, track, locale), x, y, 29);
      text(String(Math.round(row.scores[track])), x + 438, y, 29, colors[track], "right");
    });
  });

  ctx.fillStyle = "#ebbd73";
  ctx.fillRect(0, 1252, 1080, 188);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qr, 46, 1269);
  text(copy.scan, 230, 1331, 37, "#251b19", "left", 805);
  text(copy.scanSub, 230, 1385, 26, "#33231f", "left", 805);

  return new Promise<Blob>((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("PNG unavailable")), "image/png"));
}
