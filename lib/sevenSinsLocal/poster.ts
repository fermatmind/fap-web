import { ray } from "./plot";
import { test, origin } from "./registry";
import type { PageProps } from "./content";
import type { Scores } from "@/components/sevenSinsLocal/Radar";

export async function poster({
  copy,
  lang,
  u,
  rows,
}: PageProps & { rows: Scores }) {
  const QRCode = (await import("qrcode")).default;
  const qr = await QRCode.toCanvas(origin + "/" + lang + test, {
    width: 188,
    margin: 4,
    errorCorrectionLevel: "M",
  });
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas");
  const font = '700 32px "Sins Local"';
  const faces = await document.fonts.load(
    font,
    copy.h1 + copy.pairs.map((p) => p.shortSin + p.shortVirtue).join(""),
  );
  if (!faces.length || !document.fonts.check(font)) throw Error("Font");
  const ink = "#fff6e4",
    wine = "#271822",
    colors = ["#ff97a2", "#f8d58a"];
  const grad = ctx.createLinearGradient(0, 0, 1080, 1440);
  grad.addColorStop(0, "#552333");
  grad.addColorStop(0.55, wine);
  grad.addColorStop(1, "#18171d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1440);
  function line(
    value: string,
    x: number,
    y: number,
    max: number,
    size: number,
    color = ink,
    align: CanvasTextAlign = "center",
  ) {
    if (!ctx) throw Error("Canvas");
    ctx.textAlign = align;
    ctx.font = "700 " + size + 'px "Sins Local"';
    let m = ctx.measureText(value);
    while (
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) >
        max &&
      size > 21
    ) {
      size--;
      ctx.font = "700 " + size + 'px "Sins Local"';
      m = ctx.measureText(value);
    }
    if (
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) >
        max ||
      m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > size * 1.35
    )
      throw Error("Overflow: " + value);
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }
  const r = copy.report;
  line("FermatMind    /    " + u[34], 540, 58, 960, 30, colors[1]);
  line(copy.h1, 540, 120, 980, 34);
  const axes = ["sin", "virtue"] as const;
  axes.forEach((axis, j) => {
    const color = colors[j],
      x = 70 + j * 505;
    const shape = (value?: number) => {
      ctx.beginPath();
      ctx.moveTo(540, 502);
      rows.forEach((row, i) => {
        const [dx, dy] = ray(axis, i, value ?? row[axis]);
        ctx.lineTo(540 + dx * 2.2, 502 + dy * 2.2);
      });
      ctx.closePath();
      ctx.strokeStyle = value ? "#876976" : color;
      ctx.lineWidth = value ? 2 : 5;
      if (!value) {
        ctx.fillStyle = color + "38";
        ctx.fill();
      }
      ctx.stroke();
    };
    for (const v of [25, 50, 75, 100]) shape(v);
    rows.forEach((_, i) => {
      const [dx, dy] = ray(axis, i, 100);
      ctx.beginPath();
      ctx.moveTo(540, 502);
      ctx.lineTo(540 + dx * 2.2, 502 + dy * 2.2);
      ctx.stroke();
      line(
        copy.pairs[i][j ? "shortVirtue" : "shortSin"],
        j ? 785 : 295,
        510 + (i - 3) * 66,
        270,
        24,
        color,
        j ? "left" : "right",
      );
    });
    shape();
    line([r.red, r.gold][j] + " · " + u[3 + j], x, 793, 440, 30, color, "left");
    const highest = Math.max(...rows.map((r) => r[axis]));
    const leaders = rows.filter((row) => row[axis] === highest).length;
    line(
      u[3 + j] + " · " + r.peak + " " + Math.round(highest),
      x,
      195,
      440,
      28,
      color,
      "left",
    );
    line(
      leaders > 1
        ? r.tie + " × " + leaders
        : copy.pairs[rows.findIndex((row) => row[axis] === highest)][
            j ? "shortVirtue" : "shortSin"
          ],
      x,
      239,
      440,
      27,
      ink,
      "left",
    );
    rows.forEach((row, i) => {
      const value = row[axis],
        y = 865 + i * 51;
      const shade = value === highest ? color : ink;
      line(String(i + 1), x, y, 31, 22, shade, "left");
      line(
        copy.pairs[i][j ? "shortVirtue" : "shortSin"],
        x + 43,
        y,
        298,
        26,
        shade,
        "left",
      );
      line(String(Math.round(value)), x + 432, y, 75, 30, shade, "right");
    });
  });
  ctx.drawImage(qr, 70, 1215);
  line(u[38], 299, 1270, 727, 30, ink, "left");
  line(u[1], 299, 1327, 730, 23, ink, "left");
  line("fermatmind.com · " + lang, 299, 1380, 727, 26, colors[1], "left");
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(Error("PNG"))), "image/png"),
  );
}
