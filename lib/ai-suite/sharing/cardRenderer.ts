import { roundedParts } from "../algorithms/proportions";
import QRCode from "qrcode";
import type {
  AgeEstimateResult,
  ColorAnalysisResult,
  FaceShapeResult,
  JobAssessmentResult,
  ProportionResult,
  VisionTabId,
} from "../schemas/types";

export interface ShareCardCopy {
  brandTitle: string;
  previewBadge: string;
  cardTitle: string;
  cardSubtitle: string;
  footerCta: string;
  footerDisclaimer: string;
  qrCaption: string;
  sectionMetrics: string;
  sectionShape: string;
  sectionColor: string;
  sectionAge: string;
  sectionJobActions: string;
  avatarPlaceholderTitle: string;
  avatarPlaceholderSub: string;
  metricLabels: Record<string, string>;
  shapeLabels: Record<string, string>;
  seasonLabels: Record<string, string>;
  jobLabels: {
    delegatable: string;
    review: string;
    core: string;
    note: string;
  };
  jobActionTexts: Record<string, string>;
}

export interface VisionCardOptions {
  metrics?: import("../schemas/types").FaceMetrics | null;
  labels: import("@/components/ai-suite/types").SharedContentPack;
  drape?: string;
  mode: "single" | "combined";
  selectedTabs: VisionTabId[];
  includeAvatar: boolean;
  hideScore: boolean;
  hideAge: boolean;
  avatarImageUrl?: string | null;
  cleanEntryUrl: string;
  isRtl?: boolean;
  copy: ShareCardCopy;
  proportions?: ProportionResult | null;
  faceShape?: FaceShapeResult | null;
  color?: ColorAnalysisResult | null;
  age?: AgeEstimateResult | null;
}

export interface JobCardOptions {
  dimensionLabels?: string[];
  dimensionValues?: number[];
  cleanEntryUrl: string;
  isRtl?: boolean;
  copy: ShareCardCopy;
  result: JobAssessmentResult;
  occupationLabel: string;
}

const CARD_W = 1080;
const CARD_H = 1920;
const FONT_SANS =
  '"PingFang TC", "PingFang SC", "Noto Sans CJK TC", "Noto Sans CJK SC", "Hiragino Sans GB", "Microsoft JhengHei", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
): number {
  const chars = Array.from(text);
  const lines: string[] = [];
  let line = "";
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      lines.push(line);
      line = ch === " " ? "" : ch;
      if (lines.length >= maxLines) break;
    } else {
      line = test;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);

  let curY = y;
  for (const l of lines) {
    ctx.fillText(l, x, curY);
    curY += lineHeight;
  }
  return curY;
}

async function drawQrCode(
  ctx: CanvasRenderingContext2D,
  url: string,
  x: number,
  y: number,
  size: number,
) {
  const qrCanvas = document.createElement("canvas");
  await QRCode.toCanvas(qrCanvas, url, {
    width: size,
    margin: 3,
    color: { dark: "#07111c", light: "#ffffff" },
  });
  roundRectPath(ctx, x - 12, y - 12, size + 24, size + 24, 18);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.drawImage(qrCanvas, x, y, size, size);
  qrCanvas.width = 0;
  qrCanvas.height = 0;
}

async function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("AVATAR_LOAD_FAILED"));
    img.src = src;
  });
}

function drawBaseBackground(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
  grad.addColorStop(0, "#102338");
  grad.addColorStop(0.5, "#17324d");
  grad.addColorStop(1, "#0f2033");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  // Subtle geometric decorative arc (original FermatMind motif)
  ctx.save();
  ctx.fillStyle = "rgba(167, 233, 52, 0.08)";
  ctx.beginPath();
  ctx.arc(CARD_W - 80, 140, 320, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(13, 148, 136, 0.1)";
  ctx.beginPath();
  ctx.arc(120, CARD_H - 280, 360, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export async function renderVisionShareCard(
  o: VisionCardOptions,
): Promise<Blob> {
  const {
    proportions: p,
    faceShape: f,
    color: c,
    age: a,
    copy,
    selectedTabs: tabs,
    labels: l,
  } = o;
  if (
    !tabs.length ||
    tabs.some(
      (t) =>
        !{
          proportions: p,
          color: c,
          "face-shape": f,
          age: a?.status === "ready",
        }[t],
    )
  )
    throw Error("INCOMPLETE");
  const u = l.suite,
    one = tabs.length === 1,
    mode = one ? tabs[0] : "profile",
    H = one ? 720 : 960;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 2 * H;
  const g = canvas.getContext("2d")!;
  g.scale(2, 2);
  g.textBaseline = "middle";
  const shape = mode === "face-shape",
    color = mode === "color",
    light = shape || color;
  const fg = shape ? "#103e33" : color ? "#442d27" : "#f4f8ff",
    bg = shape ? "#f0f8ef" : color ? "#fff9ee" : one ? "#152748" : "#304e7d",
    pane = shape ? "#d5ede2" : "#192f50";
  const accent = ["#a7cbff", "#66dfca", "#ffc98f", "#eea6c1", "#c6afff"];
  const img =
    o.includeAvatar && o.avatarImageUrl
      ? await loadImageElement(o.avatarImageUrl)
      : null;
  const rect = (
    x: number,
    y: number,
    w: number,
    h: number,
    col: string,
    r = 14,
  ) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = col;
    g.fill();
  };
  const text = (
    str: string | number,
    x: number,
    y: number,
    size: number,
    w: number,
    col = fg,
    weight = 650,
    center = false,
  ) => {
    g.font = weight + " " + size + "px system-ui, sans-serif";
    g.fillStyle = col;
    g.direction = o.isRtl ? "rtl" : "ltr";
    g.textAlign = center ? "center" : o.isRtl ? "right" : "left";
    g.fillText(String(str), x + (center ? w / 2 : o.isRtl ? w : 0), y, w);
  };
  const path = (ps: number[][], col: string, width = 1, fill = "") => {
    g.beginPath();
    ps.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.strokeStyle = col;
    g.lineWidth = width;
    g.stroke();
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
  };
  const dot = (x: number, y: number, r: number, col: string) => {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fillStyle = col;
    g.fill();
  };
  const photo = (
    x: number,
    y: number,
    w: number,
    h: number,
    lines = false,
    circle = false,
  ) => {
    g.save();
    g.beginPath();
    g.roundRect(x, y, w, h, circle ? w / 2 : 16);
    g.clip();
    if (img) {
      const z =
        Math.max(w / img.width, h / img.height) *
        (o.metrics
          ? Math.max(1, Math.min(1.45, 0.58 / o.metrics.bbox.height))
          : 1);
      const iw = img.width * z,
        ih = img.height * z,
        b = o.metrics?.bbox;
      const ox =
          x +
          Math.min(
            0,
            Math.max(w - iw, w / 2 - iw * (b ? b.x + b.width / 2 : 0.5)),
          ),
        oy =
          y +
          Math.min(
            0,
            Math.max(h - ih, h * 0.45 - ih * (b ? b.y + b.height / 2 : 0.45)),
          );
      g.drawImage(img, ox, oy, iw, ih);
      if (lines && o.metrics) {
        const lm = o.metrics.landmarks;
        const pt = (i: number) => [ox + iw * lm[i].x, oy + ih * lm[i].y];
        const seg = (ids: number[]) => {
          path(ids.map(pt), "#ffffffdf", 1.3);
          for (const i of ids) {
            const [a, b] = pt(i);
            dot(a, b, 2, "white");
          }
        };
        if (shape) {
          seg([
            10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365,
            379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93,
            234, 127, 162, 21, 54, 103, 67, 109, 10,
          ]);
        }
        g.setLineDash([3, 3]);
        seg([10, 152]);
        if (shape) {
          seg([103, 332]);
          seg([234, 454]);
          seg([172, 397]);
        } else {
          seg([33, 133, 362, 263]);
          seg([33, 2, 263]);
          seg([33, 152, 263]);
        }
      }
    } else {
      rect(x, y, w, h, light ? "#c3e3d8" : "#243e63");
      const cx = x + w / 2,
        cy = y + h * 0.47;
      g.beginPath();
      g.ellipse(cx, cy, w * 0.31, h * 0.36, 0, 0, Math.PI * 2);
      g.strokeStyle = light ? fg : accent[0];
      g.lineWidth = 2;
      g.stroke();
      g.setLineDash([4, 3]);
      for (const n of [-0.14, 0.1])
        path(
          [
            [cx - w * 0.32, cy + n * h],
            [cx + w * 0.32, cy + n * h],
          ],
          fg,
        );
      path(
        [
          [cx, cy - h * 0.38],
          [cx, cy + h * 0.38],
        ],
        fg,
      );
    }
    g.restore();
  };
  const wheel = (x: number, y: number, r: number, avatar: boolean) => {
    const palette = c!.palette,
      arr = [...palette.primary, ...palette.accent, ...palette.neutral];
    arr.forEach((v, i) => {
      g.beginPath();
      g.moveTo(x, y);
      g.arc(
        x,
        y,
        r,
        (i * 2 * Math.PI) / arr.length,
        ((i + 1) * 2 * Math.PI) / arr.length,
      );
      g.closePath();
      g.fillStyle = v;
      g.fill();
      g.strokeStyle = bg;
      g.stroke();
    });
    dot(x, y, r * 0.7, one ? bg : pane);
    if (img && avatar)
      photo(x - r * 0.68, y - r * 0.68, r * 1.36, r * 1.36, false, true);
    else
      text(
        c!.activeTwelveSeason.replace("-", " ").toUpperCase(),
        x - r * 0.58,
        y,
        18,
        r * 1.16,
        fg,
        700,
        true,
      );
  };
  const season = () => copy.seasonLabels[c!.activeTwelveSeason];
  const glasses = (x: number, y: number, w: number, round: boolean) => {
    g.save();
    g.translate(x, y);
    g.scale(w / 144, w / 144);
    g.lineWidth = 4;
    g.strokeStyle = fg;
    g.stroke(
      new Path2D(
        round
          ? "M5 22Q35 22 65 29Q58 67 30 59Q10 55 5 22M79 29Q109 22 139 22Q134 55 114 59Q86 67 79 29M65 33Q72 27 79 33"
          : "M7 27Q39 20 65 28L60 54Q38 64 14 55Z M79 28Q105 20 137 27L130 55Q106 64 84 54Z M65 32Q72 26 79 32",
      ),
    );
    g.restore();
  };
  const ageText = () =>
    o.hideAge
      ? u.guess
      : a!.rangeMin + " – " + a!.rangeMax + " " + l.ageUi.yearsUnit;
  const harmony = () =>
    o.hideScore ? copy.sectionMetrics : p!.harmonyIndex + " / 100";
  rect(0, 0, 540, H, bg, 0);
  if (mode === "age" && img) {
    photo(-1, -1, 542, 722);
    const grad = g.createLinearGradient(0, 0, 0, 720);
    grad.addColorStop(0, "#0611268a");
    grad.addColorStop(0.29, "#06112600");
    grad.addColorStop(0.5, "#06112611");
    grad.addColorStop(0.95, "#061126f5");
    g.fillStyle = grad;
    g.fillRect(0, 0, 540, 720);
  }
  for (let i = 0; i < 3; i++)
    path(
      [
        [29 + i * 6, 45 + i * 2],
        [39 + i * 5, 28 + i * 5],
        [55, 28 + i * 5],
      ],
      fg,
      3,
    );
  text("FermatMind", 64, 38, 21, 131);
  rect(203, 37, 134, 1, light ? "#163d3555" : "#ffffff55");
  text(one ? l.tabs[tabs[0]] : u.partial, 349, 37, 15, 161, fg, 650, true);
  if (mode === "proportions") {
    text(u.balance, 28, 103, 38, 484);
    photo(28, 150, 253, 327, true);
    rect(294, 150, 218, 327, pane);
    text(l.proportionsUi.harmonyLabel, 314, 183, 19, 179);
    if (!o.hideScore) {
      text(p!.harmonyIndex, 312, 242, 84, 107, accent[0]);
      text("/ 100", 428, 261, 18, 60);
      const pt = (i: number, r: number) => [
        402 + r * Math.sin(i * Math.PI * 0.4),
        370 - r * Math.cos(i * Math.PI * 0.4),
      ];
      for (let n = 1; n <= 5; n++)
        path(
          Array.from({ length: 6 }, (_, i) => pt(i, 14 * n)),
          "#c7dfff77",
        );
      const ps = p!.subScores.map((v, i) => pt(i, v.score * 0.7));
      path([...ps, ps[0]], accent[0], 2, "#8ebaff66");
      ps.forEach(([x, y], i) => {
        dot(x, y, 4, accent[i]);
        const [tx, ty] = pt(i, 88);
        text(p!.subScores[i].score, tx - 13, ty, 14, 26, accent[i], 700, true);
      });
      p!.subScores.forEach((v, i) => {
        dot(34 + 98 * i, 511, 4, accent[i]);
        text(copy.metricLabels[v.id], 44 + 98 * i, 511, 14, 79);
        text(v.score, 44 + 98 * i, 546, 27, 60);
      });
    } else {
      p!.subScores.forEach((v, i) =>
        text(copy.metricLabels[v.id], 315, 230 + 45 * i, 16, 170, accent[i]),
      );
      text(u.ratio, 30, 524, 19, 468);
    }
    text(l.proportionsUi.adviceTexts[p!.adviceIds[0]], 29, 591, 17, 482);
  } else if (mode === "face-shape") {
    text(copy.shapeLabels[f!.primaryShape], 28, 105, 47, 236);
    text(
      l.faceShapeUi.secondaryLabel +
        " · " +
        copy.shapeLabels[f!.secondaryShape],
      275,
      111,
      17,
      235,
    );
    photo(28, 151, 265, 325, true);
    rect(306, 151, 206, 325, pane);
    f!.ranking.slice(0, 2).forEach((v, i) => {
      const y = 207 + 99 * i;
      text(copy.shapeLabels[v.shape], 327, y - 14, 18, 164);
      text(v.matchDegree + " / 100", 327, y + 19, 23, 154);
      rect(327, y + 43, 163, 6, "#c0d9cd");
      rect(327, y + 43, v.matchDegree * 1.63, 6, fg);
    });
    text(copy.metricLabels.lengthToCheekbone, 327, 401, 15, 163);
    text(f!.ratios.lengthToCheekbone, 327, 441, 29, 160);
    text(u.frame, 29, 522, 20, 190);
    glasses(239, 480, 109, false);
    glasses(376, 480, 109, true);
    text(l.faceShapeUi.shapes[f!.primaryShape].glasses, 30, 585, 17, 478);
  } else if (mode === "color") {
    wheel(365, 230, 148, true);
    c!.activeTwelveSeason
      .toUpperCase()
      .split("-")
      .forEach((w, i) => text(w, 28, 124 + i * 35, 27, 177, "#ac432b"));
    text(season(), 26, 236, 46, 178);
    text(o.drape || u.colorLabel, 29, 313, 18, 175);
    if (o.drape) rect(29, 341, 145, 16, o.drape);
    const pal = c!.palette;
    [pal.primary, pal.neutral, pal.accent].forEach((arr, i) => {
      const y = 406 + 70 * i;
      text(
        [
          l.colorUi.palettePrimary,
          l.colorUi.paletteNeutral,
          l.colorUi.paletteAccent,
        ][i],
        29,
        y + 29,
        16,
        102,
      );
      arr.forEach((v, j) => {
        const w = 374 / arr.length;
        rect(140 + j * w, y, w - 6, 55, v, 9);
        const rgb = [1, 3, 5].map((n) => parseInt(v.slice(n, n + 2), 16));
        text(
          v,
          149 + j * w,
          y + 37,
          13,
          w - 22,
          rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11 < 135
            ? "#fff"
            : "#211a19",
        );
      });
    });
  } else if (mode === "age") {
    if (!img) {
      for (let i = 0; i < 4; i++) {
        g.beginPath();
        g.arc(270, 263, 74 + i * 34, 0, 7);
        g.strokeStyle = "#cddcff55";
        g.lineWidth = 1.5;
        g.stroke();
      }
      text("?", 174, 261, 158, 192, "#ffef98", 750, true);
    }
    for (let i = 0; i < 4; i++) {
      const x = i % 2 ? 467 : 73,
        y = i < 2 ? 99 : 435;
      path(
        [
          [x + (i % 2 ? -35 : 35), y],
          [x, y],
          [x, y + (i < 2 ? 35 : -35)],
        ],
        "#fff6a2",
        2,
      );
    }
    text(u.guess, 28, 484, 25, 480);
    text(o.hideAge ? "?" : ageText(), 25, 559, 86, 484, "#fff6a2", 750);
  } else {
    text(tabs.length === 4 ? u.profile : copy.cardTitle, 28, 102, 36, 484);
    const has = (t: VisionTabId) => tabs.includes(t);
    const first = has("proportions") ? "proportions" : tabs[0];
    const labels = (t: VisionTabId) =>
      t === "proportions"
        ? harmony()
        : t === "face-shape"
          ? copy.shapeLabels[f!.primaryShape]
          : t === "color"
            ? season()
            : ageText();
    rect(28, 149, 204, 403, pane);
    photo(28, 149, 204, 270);
    text(labels(first), 44, 465, 36, 172, accent[0]);
    text(l.tabs[first], 44, 512, 18, 171);
    rect(244, 149, 268, 403, pane);
    if (has("proportions") && !o.hideScore) {
      text(l.proportionsUi.subScoresHeading, 262, 189, 19, 225);
      p!.subScores.forEach((v, i) => {
        const y = 232 + i * 42;
        rect(262, y - 10, 20, 20, accent[i], 5);
        text(copy.metricLabels[v.id], 290, y, 15, 94);
        rect(390, y - 4, 70, 8, "#456180");
        rect(390, y - 4, v.score * 0.7, 8, accent[i]);
        text(v.score, 470, y, 16, 30);
      });
      text(u.ratio, 263, 462, 16, 223);
      roundedParts(p!.thirdsRatios).forEach((v, i) => {
        rect(263 + i * 76, 486, 70, 7, accent[i]);
        text(v + "%", 264 + i * 76, 515, 16, 64);
      });
    } else if (has("color")) {
      wheel(377, 333, 109, false);
      text(season(), 262, 489, 23, 232, fg, 700, true);
    } else if (has("face-shape")) {
      f!.ranking.slice(0, 3).forEach((v, i) => {
        text(copy.shapeLabels[v.shape], 265, 210 + i * 103, 19, 156);
        text(v.matchDegree, 457, 211 + i * 103, 20, 42);
        rect(265, 247 + i * 103, v.matchDegree * 2.15, 9, accent[i]);
      });
    } else {
      text(u.bounds, 262, 265, 22, 223);
      text(u.guess, 262, 342, 24, 224);
    }
    const rest = tabs
      .filter((t) => t !== first)
      .sort((a, b) => Number(a === "color") - Number(b === "color"));
    rest.forEach((tab, i) => {
      const x =
          rest.length === 1
            ? 28
            : rest.length === 3 && i === 2
              ? 244
              : rest.length === 2 && i === 1
                ? 244
                : 28,
        y = rest.length === 3 && i === 1 ? 720 : 566,
        w = rest.length === 1 ? 484 : x === 28 ? 204 : 268,
        h = rest.length === 3 && i !== 2 ? 141 : 295;
      rect(x, y, w, h, pane);
      text(l.tabs[tab], x + 16, y + 26, 15, w - 32);
      text(
        labels(tab),
        x + 16,
        y + 69,
        27,
        w - 32,
        tab === "age" || tab === "color" ? accent[2] : fg,
      );
      if (tab === "face-shape") {
        glasses(x + 15, y + 89, 65, false);
        text(copy.shapeLabels[f!.secondaryShape], x + 89, y + 107, 15, w - 102);
      }
      if (tab === "color") {
        wheel(x + w / 2, y + 170, 71, false);
        [...c!.palette.primary, ...c!.palette.neutral].forEach((v, k) =>
          rect(
            x + 15 + (k * (w - 30)) / 7,
            y + 253,
            (w - 30) / 7 - 3,
            25,
            v,
            4,
          ),
        );
      }
      if (tab === "age" && h > 160) text(u.ageTip, x + 16, y + 151, 17, w - 32);
    });
  }
  rect(28, H - 91, 484, 1, light ? "#23362855" : "#ffffff66");
  text(
    mode === "color"
      ? u.pocket
      : mode === "face-shape"
        ? u.shapeQ.replaceAll("*", "")
        : u.bounds,
    29,
    H - 61,
    16,
    382,
  );
  text("fermatmind.com ↗", 29, H - 33, 15, 360);
  g.resetTransform();
  await drawQrCode(g, o.cleanEntryUrl, 900, canvas.height - 150, 120);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => {
      canvas.width = 0;
      if (b) resolve(b); else reject(Error("CARD_EXPORT_FAILED"));
    }, "image/png"),
  );
}
export async function renderJobShareCard(
  options: JobCardOptions,
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("CANVAS_UNAVAILABLE");

  drawBaseBackground(ctx);
  const pad = 64;
  ctx.direction = options.isRtl ? "rtl" : "ltr";
  ctx.textAlign = options.isRtl ? "right" : "left";
  const textX = options.isRtl ? CARD_W - pad : pad;

  ctx.fillStyle = "#a7e934";
  ctx.font = `700 38px ${FONT_SANS}`;
  ctx.fillText(options.copy.brandTitle, textX, 108, 900);

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 54px ${FONT_SANS}`;
  drawWrappedText(
    ctx,
    options.copy.cardTitle,
    textX,
    220,
    CARD_W - pad * 2,
    68,
    2,
  );

  ctx.fillStyle = "rgba(235,243,250,0.78)";
  ctx.font = `500 28px ${FONT_SANS}`;
  ctx.fillText(options.occupationLabel, textX, 344);

  // Stacked 100% Task Profile Card
  const boxY = 396;
  roundRectPath(ctx, pad, boxY, CARD_W - pad * 2, 460, 28);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.stroke();

  const buckets = [
    {
      label: options.copy.jobLabels.delegatable,
      pct: options.result.delegatableDraftPct,
      color: "#f4a261",
    },
    {
      label: options.copy.jobLabels.review,
      pct: options.result.humanReviewPct,
      color: "#15b8ab",
    },
    {
      label: options.copy.jobLabels.core,
      pct: options.result.humanCorePct,
      color: "#9dbbff",
    },
  ];

  // Stacked horizontal bar
  const barX = pad + 40;
  const barY = boxY + 60;
  const barW = CARD_W - pad * 2 - 80;
  let curX = barX;
  for (const b of buckets) {
    const segW = (barW * b.pct) / 100;
    ctx.fillStyle = b.color;
    ctx.fillRect(curX, barY, segW, 44);
    curX += segW;
  }

  let by = boxY + 170;
  for (const b of buckets) {
    ctx.fillStyle = b.color;
    ctx.font = `800 44px ${FONT_SANS}`;
    ctx.fillText(`${b.pct}%`, options.isRtl ? CARD_W - pad - 40 : pad + 40, by);
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 30px ${FONT_SANS}`;
    ctx.fillText(
      b.label,
      options.isRtl ? CARD_W - pad - 180 : pad + 180,
      by - 4,
    );
    by += 78;
  }

  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.font = `400 22px ${FONT_SANS}`;
  drawWrappedText(
    ctx,
    options.copy.jobLabels.note,
    options.isRtl ? CARD_W - pad - 40 : pad + 40,
    boxY + 412,
    barW,
    30,
    2,
  );

  // Actions Card
  const actY = 900;
  roundRectPath(ctx, pad, actY, CARD_W - pad * 2, 620, 28);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.stroke();

  const aTextX = options.isRtl ? CARD_W - pad - 40 : pad + 40;
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillText(options.copy.sectionJobActions, aTextX, actY + 72);

  let ay = actY + 148;
  for (let i = 0; i < options.result.actionIds.length; i++) {
    const id = options.result.actionIds[i];
    const txt = options.copy.jobActionTexts[id] || id;
    ctx.fillStyle = "#a7e934";
    ctx.font = `700 28px ${FONT_SANS}`;
    ctx.fillText(`0${i + 1}`, aTextX, ay);
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.font = `500 27px ${FONT_SANS}`;
    ay =
      drawWrappedText(
        ctx,
        txt,
        options.isRtl ? aTextX - 60 : aTextX + 60,
        ay,
        CARD_W - pad * 2 - 150,
        38,
        3,
      ) + 28;
  }

  // Footer + QR
  if (options.dimensionLabels && options.dimensionValues && ay < 1360) {
    ctx.save();
    ctx.textAlign = "left";
    ctx.direction = "ltr";
    options.dimensionLabels.forEach((name, i) => {
      const x = pad + 40 + (i % 3) * 297,
        y = 1384 + Math.floor(i / 3) * 86;
      ctx.fillStyle = "#e0f1ff";
      ctx.font = "600 23px " + FONT_SANS;
      ctx.fillText(name, x, y, 195);
      const n = options.dimensionValues![i];
      ctx.fillText(n + " / 8", x + 206, y, 66);
      ctx.fillStyle = "#446279";
      ctx.fillRect(x, y + 17, 258, 10);
      ctx.fillStyle = "#67d8c8";
      ctx.fillRect(x, y + 17, (258 * n) / 8, 10);
    });
    ctx.restore();
  }
  const footerY = 1608;
  const qrSize = 210;
  const qrX = options.isRtl ? pad + 12 : CARD_W - pad - qrSize - 12;
  await drawQrCode(ctx, options.cleanEntryUrl, qrX, footerY + 14, qrSize);

  ctx.fillStyle = "#ffffff";
  ctx.font = `700 34px ${FONT_SANS}`;
  ctx.fillText(options.copy.footerCta, textX, footerY + 72);
  ctx.fillStyle = "#a7e934";
  ctx.font = `600 24px ${FONT_SANS}`;
  drawWrappedText(
    ctx,
    options.cleanEntryUrl,
    textX,
    footerY + 122,
    CARD_W - pad * 2 - qrSize - 64,
    32,
    2,
  );
  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.font = `400 22px ${FONT_SANS}`;
  drawWrappedText(
    ctx,
    options.copy.qrCaption,
    textX,
    footerY + 204,
    CARD_W - pad * 2 - qrSize - 64,
    30,
    2,
  );

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("CARD_EXPORT_FAILED"))),
      "image/png",
    );
  });
  canvas.width = 0;
  canvas.height = 0;
  return blob;
}
