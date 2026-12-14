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
  const rtl = lang === "ar";

  const family = ["ja", "ko", "th", "vi", "ru", "ar"].includes(lang)
    ? "Sins " + lang
    : "Sins Local";
  const font = '700 32px "' + family + '"';
  const sample =
    copy.h1 + copy.pairs.map((p) => p.shortSin + p.shortVirtue).join("");
  let drawFamily = family;
  try {
    const faces = await document.fonts.load(font, sample);
    if (!faces.length || !document.fonts.check(font)) throw Error("Font");
  } catch (error) {
    if (family === "Sins Local") throw error;
    // An errored CSS FontFace cannot be loaded again. Use a new face on recovery.
    drawFamily = family + " Poster";
    const retry = new FontFace(
      drawFamily,
      'url("/fonts/seven-sins-local/' + lang + '.woff2")',
      { weight: "700" },
    );
    await retry.load();
    document.fonts.add(retry);
    if (!document.fonts.check('700 32px "' + drawFamily + '"', sample))
      throw Error("Font");
  }
  const ink = "#fff6e4";
  const bounds: { left: number; right: number; top: number; bottom: number }[] =
    [];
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
    if (rtl) {
      ctx.direction = /[\u0600-\u06ff]/u.test(value) ? "rtl" : "ltr";
      x = 1080 - x;
      align = align === "left" ? "right" : align === "right" ? "left" : align;
    }
    ctx.textAlign = align;
    ctx.font = "700 " + size + 'px "' + drawFamily + '"';
    let m = ctx.measureText(value);
    while (
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) >
        max &&
      size > 21
    ) {
      size--;
      ctx.font = "700 " + size + 'px "' + drawFamily + '"';
      m = ctx.measureText(value);
    }
    if (
      Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) >
        max ||
      (lang !== "th" &&
        !rtl &&
        m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > size * 1.35)
    )
      throw Error("Overflow: " + value);
    {
      const left = x - m.actualBoundingBoxLeft,
        right = x + m.actualBoundingBoxRight,
        top = y - m.actualBoundingBoxAscent,
        bottom = y + m.actualBoundingBoxDescent;
      if (
        left < 0 ||
        top < 0 ||
        right > canvas.width ||
        bottom > canvas.height ||
        bounds.some(
          (b) =>
            left < b.right &&
            right > b.left &&
            top < b.bottom &&
            bottom > b.top,
        )
      )
        throw Error("Text bounds: " + value);
      bounds.push({ left, right, top, bottom });
    }
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  }
  const { roundPoster } = await import("./roundPoster");
  roundPoster(ctx, qr, copy, u, rows, line, lang, drawFamily);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(Error("PNG"))), "image/png"),
  );
}
