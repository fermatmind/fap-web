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
    const m = ctx.measureText(value);
    if (
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) >
        max ||
      m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > size * 1.35
    )
      throw Error("Overflow: " + value);
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }
  line("FermatMind    /    VII + VII", 540, 66, 920, 27, colors[1]);
  line(copy.h1, 540, 142, 980, 34);
  const pos = (i: number, r: number) => [
    540 + Math.sin((i * 2 * Math.PI) / 7) * r,
    492 - Math.cos((i * 2 * Math.PI) / 7) * r,
  ];
  const shape = (points: number[], stroke: string, fill: string) => {
    ctx.beginPath();
    points.forEach((v, i) => {
      const [x, y] = pos(i, v * 2.34);
      ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.stroke();
  };
  for (const v of [25, 50, 75, 100])
    shape(
      rows.map(() => v),
      "#80656f",
      "transparent",
    );
  for (let i = 0; i < 7; i++) {
    const [x, y] = pos(i, 234);
    ctx.beginPath();
    ctx.moveTo(540, 492);
    ctx.lineTo(x, y);
    ctx.stroke();
    const [tx, ty] = pos(i, 273);
    line(String(i + 1), tx, ty + 10, 60, 28);
  }
  const axes = ["sin", "virtue"] as const;
  axes.forEach((axis, j) => {
    const color = colors[j],
      x = 70 + j * 505;
    ctx.lineWidth = 5;
    shape(
      rows.map((r) => r[axis]),
      color,
      color + "33",
    );
    line(u[j + 3], x, 805, 430, 34, color, "left");
    const highest = Math.max(...rows.map((r) => r[axis]));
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
  line(u[38], 299, 1300, 727, 30, ink, "left");
  line("fermatmind.com · " + lang, 299, 1363, 727, 26, colors[1], "left");
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(Error("PNG"))), "image/png"),
  );
}
