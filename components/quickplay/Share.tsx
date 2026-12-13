"use client";
import { useRef, useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import tools from "@/lib/entertainment/quickTools.json";
import { language, copy, type Tool, type L } from "./copy";
import s from "./tool.module.css";
export function event(tool: Tool, action: string) {
  trackEvent("quick_game_" + action, { quiz_slug: tools[tool] });
}
export function Transfer({
  tool,
  href,
  children,
}: {
  tool: Tool;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} onClick={() => event(tool, "transfer")}>
      {children}
    </a>
  );
}
export function CopyButton({
  l,
  text,
  tool,
}: {
  l: L;
  text: string;
  tool: Tool;
}) {
  const [state, set] = useState(0),
    c = copy(l),
    t = language(l);
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set(1);
            event(tool, "copy");
          } catch {
            set(2);
          }
        }}
      >
        {state === 1 ? c.copied : c.copy}
      </button>
      {state === 2 && (
        <textarea
          aria-label={t("Select and copy", "手动复制", "手動複製")}
          readOnly
          onFocus={(e) => e.target.select()}
          value={text}
        />
      )}
    </>
  );
}
export function Share({
  l,
  tool,
  lines,
  values = [],
  refValue,
}: {
  l: L;
  tool: Tool;
  lines: string[];
  values?: number[];
  refValue?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    c = copy(l),
    t = language(l),
    [failed, set] = useState(false);
  const title = c.title[tool];
  useEffect(() => {
    const el = canvas.current,
      ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    ctx.font = "36px sans-serif";
    const rows: string[] = [];
    for (const line of lines) {
      let row = "";
      for (const part of l === "en" ? line.split(/(\s+)/) : Array.from(line)) {
        if (ctx.measureText(row + part).width > 1040) {
          rows.push(row.trimEnd());
          row = "";
        }
        if (row || part.trim()) row += part;
      }
      rows.push(row.trimEnd());
    }
    el.height = 330 + rows.length * 55 + (values.length > 1 ? 250 : 0);
    ctx.fillStyle = "#0c4036";
    ctx.fillRect(0, 0, 1200, el.height);
    ctx.fillStyle = "#ffcf83";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(
      "FermatMind   /   " + new Date().toLocaleDateString(l),
      70,
      80,
    );
    ctx.font = "bold 68px sans-serif";
    ctx.fillStyle = "#fffbef";
    ctx.fillText(title, 70, 183);
    ctx.font = "36px sans-serif";
    rows.forEach((r, i) => ctx.fillText(r, 70, 270 + i * 55));
    if (values.length > 1) {
      const min = Math.min(...values),
        delta = Math.max(1, Math.max(...values) - min);
      const y = (v: number) => el.height - 82 - ((v - min) / delta) * 185;
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#ffcf83";
      if (refValue !== undefined) {
        ctx.setLineDash([14, 14]);
        ctx.beginPath();
        ctx.moveTo(70, y(refValue));
        ctx.lineTo(1130, y(refValue));
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      values.forEach((v, i) =>
        ctx.lineTo(70 + (i * 1060) / Math.max(1, values.length - 1), y(v)),
      );
      ctx.stroke();
      ctx.fillStyle = "#ffcf83";
      values.forEach((v, i) => {
        ctx.beginPath();
        ctx.arc(
          70 + (i * 1060) / Math.max(1, values.length - 1),
          y(v),
          7,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      });
    }
  }, [l, title, lines, values, refValue]);
  return (
    <div>
      <canvas
        className={s.preview}
        ref={canvas}
        width={1200}
        aria-label={lines.join(" · ")}
      />
      <div className={s.row}>
        <button
          onClick={() => {
            try {
              if (!canvas.current?.getContext("2d")) {
                set(true);
                return;
              }
              canvas.current.toBlob((blob) => {
                try {
                  if (!blob) {
                    set(true);
                    return;
                  }
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(blob);
                  a.download = title + ".png";
                  a.click();
                  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
                  event(tool, "export_trigger");
                } catch {
                  set(true);
                }
              });
            } catch {
              set(true);
            }
          }}
        >
          {c.save}
        </button>
        <CopyButton
          key={JSON.stringify(lines)}
          l={l}
          text={[title, ...lines].join("\n")}
          tool={tool}
        />
      </div>
      {failed && t("Copy the text instead", "请改用复制文字", "請改用複製文字")}
    </div>
  );
}
