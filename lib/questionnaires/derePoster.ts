import QRCode from "qrcode";
import type { ArchetypeResult } from "./basicScoring";

export type DereResult = Extract<ArchetypeResult, { status: "complete" }>;
const styles = [
  ["tsundere", "Tsundere", "#b8322b", "I played it cool. I saved you a seat."],
  ["kuudere", "Kuudere", "#116085", "You said it once. I remembered."],
  ["dandere", "Dandere", "#704b90", "I’ll tell you when it’s just us."],
  ["deredere", "Deredere", "#aa4900", "I saw you and forgot to play it cool."],
];

async function load(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export async function derePoster(result: DereResult, full: boolean, entry: string) {
  const winners = styles.filter(([id]) => result.profileIds.includes(id));
  const n = winners.length;
  const [art, qr] = await Promise.all([
    load("/images/dere-en/friends.webp"),
    QRCode.toDataURL(entry, { margin: 4, width: 202 }).then(load),
    document.fonts.ready,
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d");
  if (!ctx || !n) throw new Error("Card unavailable");
  const ink = "#192037";
  const accent = n === 1 ? winners[0][2] : "#125f54";
  function box(x: number, y: number, w: number, h: number, color: string) {
    ctx!.fillStyle = color;
    ctx!.fillRect(x, y, w, h);
  }
  function label(
    value: string,
    x: number,
    y: number,
    size: number,
    width: number,
    color = ink,
    align: CanvasTextAlign = "left",
    serif = false,
  ) {
    ctx!.textAlign = align;
    ctx!.fillStyle = color;
    ctx!.font = serif ? "italic bold " + size + "px Georgia, serif" : "bold " + size + "px Arial, sans-serif";
    ctx!.fillText(value, x, y, width);
  }
  box(0, 0, 1080, 1440, "#fffaf0");
  box(0, 0, 1080, 104, ink);
  label("FermatMind", 48, 69, 48, 430, "white");
  label("DERE TYPE TEST", 1032, 67, 35, 460, "white", "right");
  const height = full ? 440 : 720;
  const width = 1080 / n;
  const cell = art.width / 2;
  winners.forEach((theme, index) => {
    const pos = styles.indexOf(theme);
    const scale = (cell - 8) / Math.max(width, height);
    const sw = width * scale,
      sh = height * scale;
    ctx.drawImage(
      art,
      (pos % 2) * cell + (cell - sw) / 2,
      Math.floor(pos / 2) * cell + (cell - sh) * (n === 1 && full ? [0.51, 0.38, 0.51, 0.35][pos] : 0.35),
      sw,
      sh,
      index * width,
      104,
      width,
      height,
    );
    box(index * width, height + 104, width, 15, theme[2]);
  });
  const base = height + 119;
  label(
    n === 1 ? "MY DERE TYPE" : ["", "", "TWO", "THREE", "FOUR"][n] + "-WAY TIE",
    540,
    base + 60,
    34,
    850,
    accent,
    "center",
  );
  const names = winners.map((t) => t[1]);
  const lines =
    n < 3 ? [names.join("  +  ")] : [names.slice(0, 2).join("  +  "), names.slice(2).join("  +  ")];
  lines.forEach((line, index) =>
    label(
      line,
      540,
      base + (n > 2 ? 137 + index * 75 : 198),
      n > 2 ? 75 : n === 2 ? 88 : 136,
      990,
      ink,
      "center",
    ),
  );
  label(
    "“" + (n === 1 ? winners[0][3] : "I have more than one way to say I care.") + "”",
    540,
    base + 291,
    50,
    981,
    accent,
    "center",
    true,
  );
  if (full)
    styles.forEach(([id, name, color], i) => {
      const y = 934 + 69 * i;
      label(name, 53, y, 39, 231);
      const count = result.counts[id];
      for (let j = 0; j < 16; j++) box(305 + j * 34, y - 30, 28, 32, j < count ? color : "#dfdcd6");
      label(count + " / 16", 1027, y, 39, 170, ink, "right");
    });
  box(0, 1200, 1080, 240, ink);
  label("What’s your dere type?", 51, 1305, 57, 731, "white");
  label("Scan to play   /   FermatMind.com", 53, 1374, 37, 732, "#ffe0ac");
  ctx.drawImage(qr, 843, 1219);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG unavailable"))), "image/png"),
  );
}
