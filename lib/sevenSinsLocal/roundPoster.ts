import type { PageProps } from "./content";
import type { Scores } from "@/components/sevenSinsLocal/Radar";
import { order } from "./pilotOrder";
import { ray } from "./plot";
export function roundPoster(
  c: CanvasRenderingContext2D,
  qr: HTMLCanvasElement,
  copy: PageProps["copy"],
  u: string[],
  rows: Scores,
  line: (
    v: string,
    x: number,
    y: number,
    w: number,
    size: number,
    color?: string,
    align?: CanvasTextAlign,
  ) => void,
  lang: string,
  family: string,
) {
  const rtl = lang === "ar",
    dir = rtl ? -1 : 1;
  function width(t: string, size: number) {
    c.font = "700 " + size + 'px "' + family + '"';
    const m = c.measureText(t);
    return Math.max(
      m.width,
      m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
    );
  }
  const title = copy.h1 + (lang === "ja" ? " ｜ " : " · ") + u[34];
  const tones = ["#ffa2aa", "#f6d18b"];
  c.fillStyle = "#1c1a23";
  c.fillRect(0, 0, 1080, 1440);
  c.strokeStyle = "#937e62";
  c.lineWidth = 2;
  c.strokeRect(26, 26, 1028, 1170);
  line(width(title, 22) < 950 ? title : copy.h1, 540, 84, 950, 40);
  const axes = ["sin", "virtue"] as const;
  c.strokeStyle = "#6c5d54";
  for (const v of [25, 50, 75, 100]) {
    c.beginPath();
    c.arc(540, 550, v * 2.18, 0, Math.PI * 2);
    c.stroke();
  }
  c.beginPath();
  c.moveTo(540, 332);
  c.lineTo(540, 768);
  c.stroke();
  axes.forEach((t, j) => {
    const x = 52 + j * 500,
      col = tones[j],
      max = Math.max(...rows.map((row) => row[t]));
    const names = copy.pairs
      .filter((_, i) => rows[i][t] === max)
      .map((p) => p[t]);
    c.fillStyle = j ? "#45372d" : "#432734";
    c.strokeStyle = col;
    c.lineWidth = 2;
    c.beginPath();
    c.roundRect(
      rtl ? 1080 - x - 476 : x,
      116,
      476,
      lang === "ja" ? 164 : 190,
      20,
    );
    c.fill();
    c.stroke();
    line(
      u[3 + j] +
        " · " +
        copy.report.peak +
        (names.length > 1 && lang === "ja" ? "（同点）" : ""),
      x + 22,
      162,
      340,
      26,
      col,
      "left",
    );
    line(String(Math.round(max)), x + 452, 169, 110, 48, col, "right");
    const separator = lang === "ja" ? "・" : " · ";
    let size = 32,
      lines: string[] = [];
    for (; size >= 21; size--) {
      lines = [];
      for (const name of names) {
        const last = lines.length - 1;
        if (
          last >= 0 &&
          width(lines[last] + separator + name, size) <= 428 &&
          !(
            lang === "ja" &&
            names.length > 4 &&
            lines.length === 1 &&
            lines[0].split(separator).length >= Math.ceil(names.length / 2)
          )
        )
          lines[last] += separator + name;
        else lines.push(name);
      }
      if (
        lines.length <= (size >= 29 ? 2 : size >= 24 ? 3 : 4) &&
        lines.every((t) => width(t, size) <= 428)
      )
        break;
    }
    if (size < 21) throw Error("Peak labels do not fit " + lang);
    const spacing = lines.length === 4 ? 30 : lines.length === 3 ? 37 : 43;
    lines.forEach((t, k) =>
      line(
        t,
        x + 22,
        (lang === "ja"
          ? lines.length > 1
            ? 213
            : 230
          : 248 - ((lines.length - 1) * spacing) / 2) +
          k * spacing,
        432,
        size,
        undefined,
        "left",
      ),
    );
    const coords = order.map((n, i) => {
      const [a, b] = ray(t, i, 218);
      c.strokeStyle = "#756354";
      c.beginPath();
      c.moveTo(540, 550);
      c.lineTo(540 + dir * a, 550 + b);
      c.stroke();
      line(
        j ? copy.pairs[n].shortVirtue : copy.pairs[n].shortSin,
        j ? 778 : 302,
        560 + (i - 3) * 67,
        266,
        29,
        col,
        j ? "left" : "right",
      );
      const [dx, dy] = ray(t, i, rows[n][t] * 2.18);
      return [540 + dir * dx, 550 + dy] as const;
    });
    c.beginPath();
    c.moveTo(540, 550);
    for (const pt of coords) c.lineTo(...pt);
    c.closePath();
    c.strokeStyle = col;
    c.lineWidth = 4;
    c.fillStyle = col + "25";
    c.fill();
    c.stroke();
    for (const pt of coords) {
      c.fillStyle = col;
      c.beginPath();
      c.arc(...pt, 6, 0, 7);
      c.fill();
    }
    line(
      (j ? copy.report.gold : copy.report.red) + " · " + u[3 + j],
      x + 28,
      824,
      415,
      28,
      col,
      "left",
    );
    rows.forEach((r, i) => {
      const y = 874 + 48 * i;
      const label = copy.pairs[i][t];
      line(
        width(label, 21) > 315
          ? j
            ? copy.pairs[i].shortVirtue
            : copy.pairs[i].shortSin
          : label,
        x + 28,
        y,
        315,
        30,
        undefined,
        "left",
      );
      line(
        String(Math.round(r[t])),
        x + 430,
        y,
        96,
        30,
        r[t] === max ? col : undefined,
        "right",
      );
    });
  });
  for (const v of [0, 25, 50, 75, 100]) {
    c.fillStyle = "#1c1a23";
    c.fillRect(517, 535 + v * 2.18, 46, 30);
    line(String(v), 540, 558 + v * 2.18, 46, 22);
  }
  c.fillStyle = "#f2c779";
  c.fillRect(0, 1210, 1080, 230);
  c.drawImage(qr, rtl ? 844 : 48, 1231);
  line(u[38], 278, 1300, 765, 38, "#211b18", "left");
  line(u[1], 278, 1354, 765, 25, "#38291c", "left");
  line("FermatMind  /  fermatmind.com", 278, 1400, 765, 25, "#38291c", "left");
}
