"use client";
import { useState } from "react";
import { language, type L } from "@/components/quickplay/copy";
import { trackEvent } from "@/lib/analytics";
import { slug } from "./logic";
import s from "./board.module.css";
type Chart = { values: number[]; labels: string[] };
const point = (i: number, r: number) =>
  [Math.sin((i * Math.PI) / 3) * r, -Math.cos((i * Math.PI) / 3) * r].map(
    (n) => Math.round(n * 100) / 100,
  );
const ring = (values: number[]) =>
  values.map((n, i) => point(i, n * 16).join(",")).join(" ");
export function Radar({ values, labels }: Chart) {
  return (
    <div className={s.radar}>
      <svg viewBox="-112 -112 224 224" aria-hidden="true">
        {[2, 4, 6].map((n) => (
          <polygon
            key={n}
            points={ring(Array(6).fill(n))}
            stroke="#54708e"
            fill="none"
          />
        ))}
        {values.map((n, i) => (
          <line
            key={i}
            x2={point(i, 96)[0]}
            y2={point(i, 96)[1]}
            stroke="#54708e"
            strokeDasharray="3 4"
          />
        ))}
        <polygon
          points={ring(values)}
          fill="#72f1cb44"
          stroke="#72F1CB"
          strokeWidth={3}
        />
        {values.map((n, i) => (
          <circle
            key={i}
            cx={point(i, n * 16)[0]}
            cy={point(i, n * 16)[1]}
            fill="#ffd083"
            r={4}
          />
        ))}
      </svg>
      <ol>
        {labels.map((x, i) => (
          <li key={x}>
            {x}{" "}
            <b>
              {values[i]}/6 · {Math.round((values[i] * 100) / 6)}%
            </b>
          </li>
        ))}
      </ol>
    </div>
  );
}
function draw(
  title: string,
  tag: string,
  lines: string[],
  footer: string,
  prompt: string,
  badges: string,
  values?: number[],
  labels?: string[],
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error();
  const mint = "#72f1cb",
    gold = "#ffd083";
  ctx.fillStyle = "#10182d";
  ctx.fillRect(0, 0, 1080, 1440);
  ctx.strokeStyle = "#203154";
  ctx.lineWidth = 2;
  for (let i = -9; i < 20; i++)
    for (const d of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, i * 104);
      ctx.lineTo(1080, i * 104 + 540 * d);
      ctx.stroke();
    }
  ctx.strokeStyle = mint;
  ctx.strokeRect(36, 36, 1008, 1368);
  ctx.textAlign = "center";
  const row = (text: string, y: number, size: number, color: string) => {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px sans-serif";
    ctx.fillText(text, 540, y, 926);
  };
  row("FERMATMIND    /    " + tag, 130, 36, mint);
  const titles = title.split(" × ");
  titles.forEach((x, i) =>
    row((i ? "×  " : "") + x, 252 + 94 * i, 72, "white"),
  );
  const badge = (
    x: number,
    y: number,
    scale: number,
    id: string,
    color: string,
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.fill(new Path2D("M" + ring([6, 6, 6, 6, 6, 6]) + "Z"));
    ctx.fillStyle = "#10182d";
    ctx.save();
    ctx.rotate(((id.charCodeAt(0) - 65) * Math.PI) / 5);
    ctx.fill(new Path2D("M-29 -106 L0 -60 L29 -106 Z"));
    ctx.restore();
    ctx.font = "bold 92px sans-serif";
    ctx.fillText(id, 0, 31);
    ctx.restore();
  };
  if (values && labels) {
    badge(134, 125, 0.52, badges[0], gold);
    ctx.save();
    ctx.translate(540, 592);
    ctx.scale(2.35, 2.35);
    for (const n of [2, 4, 6, 0]) {
      const path = new Path2D("M" + ring(n ? Array(6).fill(n) : values) + "Z");
      ctx.strokeStyle = n ? "#54708e" : mint;
      ctx.stroke(path);
      if (!n) {
        ctx.fillStyle = "#72f1cb55";
        ctx.fill(path);
      }
    }
    ctx.restore();
    labels.forEach((label, i) => {
      const [x, y] = point(i, 300);
      ctx.fillStyle = gold;
      ctx.font = "bold 32px sans-serif";
      ctx.fillText(
        label + " " + values[i] + "/6",
        540 + Math.sign(x) * 334,
        601 + y,
        276,
      );
    });
  } else {
    badge(365, 516, 1.28, badges[0], mint);
    badge(715, 516, 1.28, badges[1], gold);
  }
  const size = 40;
  const wrapped: string[][] = [];
  for (const groupLines of [lines, lines.slice(0, 2), lines.slice(0, 1)]) {
    wrapped.length = 0;
    ctx.font = "bold " + size + "px sans-serif";
    for (const line of groupLines) {
      const group: string[] = [];
      let buf = "";
      for (const token of line.match(/[a-zA-Z’'-]+|./gu) ?? []) {
        if (ctx.measureText(buf + token).width > 918) {
          group.push(buf);
          buf = "";
        }
        buf += token;
      }
      group.push(buf);
      wrapped.push(group);
    }
    let y = values ? 976 : 708;
    const height = wrapped.flat().length * (size + 10) + wrapped.length * 10;
    if (y + height > 1280) {
      if (groupLines.length === 1) throw Error("Card text does not fit");
      continue;
    }
    for (const group of wrapped) {
      for (const text of group) {
        row(text, y, size, "white");
        y += size + 10;
      }
      y += 10;
    }
    break;
  }

  row(prompt, 1280, 36, mint);
  row(footer, 1352, 32, gold);
  return canvas.toDataURL("image/png");
}
export function Save({
  l,
  label,
  badges,
  title,
  tag,
  lines,
  values,
  labels,
}: {
  l: L;
  label: string;
  badges: string;
  title: string;
  tag: string;
  lines: string[];
  values?: number[];
  labels?: string[];
}) {
  const [src, set] = useState(""),
    t = language(l),
    prompt = values
      ? t(
          "Would you save or spend next round?",
          "下一轮你会存钱还是花钱？",
          "下一回合你會存錢還是花錢？",
        )
      : t("Who changes plans first?", "谁先改计划？", "誰先改計畫？"),
    footer = t(
      "Unofficial • No publisher affiliation",
      "非官方趣味测试 · 与游戏发行方无关",
      "非官方趣味測驗 · 與遊戲發行商無關",
    );
  async function preview() {
    try {
      await document.fonts?.ready;
      set(draw(title, tag, lines, footer, prompt, badges, values, labels));
    } catch {
      set("error");
    }
  }
  return (
    <>
      <button className={s.primary} onClick={preview}>
        {label} ↓
      </button>
      {src && (
        <div className={s.preview}>
          {src === "error" ? (
            <textarea
              aria-label={t("Copy text", "复制文字", "複製文字")}
              readOnly
              onFocus={(e) => e.target.select()}
              value={[tag, title, ...lines, footer].join("\n")}
            />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- local canvas preview for long press */}
              <img src={src} width={1080} height={1440} alt={title} />
              <a
                href={src}
                download={"fermatmind-" + (values ? "solo" : "duo") + ".png"}
                onClick={() =>
                  trackEvent("quick_game_download_trigger", {
                    quiz_slug: slug,
                    format: values ? "solo" : "duo",
                  })
                }
              >
                {t(
                  "Download PNG or hold image",
                  "下载 PNG 或长按图片",
                  "下載 PNG 或長按圖片",
                )}
              </a>
            </>
          )}
          <button onClick={() => set("")}>{t("Close", "关闭", "關閉")}</button>
        </div>
      )}
    </>
  );
}
