import QRCode from "qrcode";
import type { ArchetypeResult } from "./basicScoring";
import {
  colors,
  ids,
  names,
  dereProfile,
  localeIndex,
  type CardMode,
  type DereLocale,
} from "./dereProfiles";

export type DereResult = Extract<ArchetypeResult, { status: "complete" }>;
const scenes = [
  "01",
  "02",
  "03",
  "12",
  "13",
  "23",
  "012",
  "013",
  "023",
  "123",
  "0123",
];
let artwork: Promise<HTMLImageElement[]> | undefined;
async function load(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

// All outcomes fetch the same art. No answers, scores, or profile keys in asset requests.
function getArt() {
  return (artwork ??= Promise.all(
    ["friends", "scenes"].map((id) => load("/images/dere-en/" + id + ".webp")),
  ).catch((error) => {
    artwork = undefined;
    throw error;
  }));
}

export async function derePoster(
  result: DereResult,
  mode: CardMode,
  entry: string,
  locale: DereLocale,
) {
  const p = dereProfile(result, locale);
  const [portraits, groups] = await getArt();
  const [qr] = await Promise.all([
    QRCode.toDataURL(entry, { margin: 4, width: 202 }).then(load),
    document.fonts.ready,
  ]);
  const canvas = document.createElement("canvas");
  const story = mode === "story",
    full = mode === "full";
  canvas.width = 1080;
  canvas.height = story ? 1920 : 1440;
  canvas.lang = locale;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const ink = "#172139",
    paper = "#fff9ee",
    accent = p.tie ? "#146153" : colors[p.top[0]];
  const local = (...values: string[]) => values[localeIndex(locale)];
  const box = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  function text(
    v: string,
    x: number,
    y: number,
    size: number,
    max: number,
    c = ink,
    align: CanvasTextAlign = "center",
    serif = false,
  ) {
    ctx!.font =
      (serif ? "italic bold " : "bold ") +
      size +
      "px " +
      (serif && locale === "en" ? "Georgia,serif" : "Arial,sans-serif");
    ctx!.fillStyle = c;
    ctx!.textAlign = align;
    ctx!.fillText(v, x, y, max);
  }
  const header = story ? 236 : 96;
  box(0, 0, 1080, canvas.height, paper);
  box(0, 0, 1080, header, ink);
  text("FermatMind", 54, header - 32, 46, 445, "white", "left");
  text(
    local("DERE TYPE TEST", "傲娇类型测试", "傲嬌類型測驗"),
    story ? 926 : 1026,
    header - 33,
    33,
    395,
    "#ffe3ae",
    "right",
  );
  const solo = p.cast.length === 1;
  const h = full ? 358 : solo ? 616 : 450;
  if (solo) {
    const i = p.top[0],
      cell = portraits.width / 2;
    const sh = ((cell - 8) * h) / 1080;
    ctx.drawImage(
      portraits,
      (i % 2) * cell + 4,
      Math.floor(i / 2) * cell + (cell - sh) * [0.52, 0.4, 0.52, 0.38][i],
      cell - 8,
      sh,
      0,
      header,
      1080,
      h,
    );
  } else {
    const row = scenes.indexOf(p.scene);
    const sw = Math.min(950, (352 * 1080) / h);
    ctx.drawImage(
      groups,
      (960 - sw) / 2,
      row * 360 + 4,
      sw,
      352,
      0,
      header,
      1080,
      h,
    );
  }
  const y = header + h;
  p.cast.forEach((i, j) =>
    box((j * 1080) / p.cast.length, y, 1080 / p.cast.length, 12, colors[i]),
  );
  const x = story ? 495 : 540,
    w = story ? 820 : 960;
  const lead = p.labels.join(p.close ? "  /  " : " + ");
  text(p.badge, x, y + (full ? 65 : 86), 34, w, accent);
  const many = p.cast.length > 2 && locale === "en";
  if (many) {
    text(p.labels.slice(0, 2).join(" + "), x, y + (full ? 128 : 167), 64, w);
    text(
      "+ " + p.labels.slice(2).join(" + "),
      x,
      y + (full ? 190 : 235),
      64,
      w,
    );
  } else text(lead, x, y + (full ? 170 : 213), solo ? 106 : 84, w);
  const titleY = full ? y + 250 : solo ? y + 291 : y + 343;
  text(p.title, x, titleY, full ? 49 : 62, w, accent);
  const quoteY = full ? y + 318 : solo ? y + 398 : y + 490;
  text(
    local("“", "“", "「") + p.quote + local("”", "”", "」"),
    x,
    quoteY,
    full ? 48 : 56,
    w,
    ink,
    "center",
    true,
  );
  if (full) {
    const cx = 206,
      cy = 988,
      r = 142;
    const poly = (values: number[], fill: boolean) => {
      ctx.beginPath();
      values.forEach((n, i) => {
        const theta = ((i - 1) * Math.PI) / 2;
        ctx.lineTo(
          cx + ((r * n) / 16) * Math.cos(theta),
          cy + ((r * n) / 16) * Math.sin(theta),
        );
      });
      ctx.closePath();
      ctx.lineWidth = fill ? 6 : 3;
      ctx.strokeStyle = fill ? accent : "#c5c7c9";
      if (fill) {
        ctx.fillStyle = accent + "42";
        ctx.fill();
      }
      ctx.stroke();
    };
    [4, 8, 12, 16].forEach((v) => poly([v, v, v, v], false));
    poly(
      ids.map((id) => result.counts[id]),
      true,
    );
    ids.forEach((id, i) => {
      const theta = ((i - 1) * Math.PI) / 2,
        count = result.counts[id];
      ctx.beginPath();
      ctx.arc(
        cx + ((r * count) / 16) * Math.cos(theta),
        cy + ((r * count) / 16) * Math.sin(theta),
        9,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = colors[i];
      ctx.fill();
      text(
        String(i + 1),
        cx + 174 * Math.cos(theta),
        cy + 174 * Math.sin(theta) + 11,
        31,
        40,
        colors[i],
      );
      const row = 854 + i * 92;
      text(
        i + 1 + "  " + names[locale][i],
        421,
        row,
        38,
        375,
        colors[i],
        "left",
      );
      text(count + " / 16", 1026, row, 38, 190, ink, "right");
      for (let j = 0; j < 16; j++)
        box(422 + j * 38, row + 14, 32, 20, j < count ? colors[i] : "#deddd7");
    });
  }
  if (story) {
    box(96, 1364, 790, 3, accent);
    text(
      local(
        "Which line sounds like you?",
        "换作你，会怎么说？",
        "換作你，會怎麼說？",
      ),
      x,
      1460,
      52,
      w,
      accent,
    );
  }
  const foot = story ? 1524 : 1200;
  box(0, foot, 1080, canvas.height - foot, ink);
  text(
    local(
      "What’s your dere type?",
      "你是哪种表达风格？",
      "你是哪一種表達風格？",
    ),
    52,
    foot + 99,
    54,
    story ? 610 : 738,
    "white",
    "left",
  );
  text(
    local("Scan to play", "扫码开测", "掃碼測驗") + "   /   FermatMind.com",
    54,
    foot + 164,
    36,
    story ? 600 : 736,
    "#ffe0ac",
    "left",
  );
  ctx.drawImage(qr, story ? 696 : 834, foot + 19);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("PNG unavailable"))),
      "image/png",
    ),
  );
}
