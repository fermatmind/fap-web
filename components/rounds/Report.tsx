"use client";
import tools from "@/lib/entertainment/quickTools.json";
import Image from "next/image";
import { useEffect, useState } from "react";
import { language, type L } from "../quickplay/copy";
import { type Match, choices, themes, tag } from "./match";
import { story, posterLabel, type Book } from "./story";
import { draw } from "./poster";
import s from "./report.module.css";
export function Report({
  book,
  l,
  m,
  score,
  evidence,
  again,
}: {
  book: Book;
  l: L;
  m: Match;
  score: string;
  evidence: string;
  again?: () => void;
}) {
  const t = language(l),
    { name, body, basic, line } = story(m, l, book);
  const label = posterLabel(l, m);
  const product = tools[{ R: 0, C: 1, W: 2, D: 2, T: 3 }[m.f]];
  const [url, setUrl] = useState(""),
    [failed, fail] = useState(false);
  const { id, f, row, col } = m;
  useEffect(() => {
    let active = true,
      link = "";
    try {
      const canvas = document.createElement("canvas");
      draw(canvas, { id, f, row, col }, name, score, line, label);
      canvas.toBlob((blob) => {
        if (!active) return;
        if (!blob || typeof URL.createObjectURL !== "function") {
          fail(true);
          return;
        }
        try {
          link = URL.createObjectURL(blob);
          setUrl(link);
        } catch {
          fail(true);
        }
      }, "image/png");
    } catch {
      queueMicrotask(() => {
        if (active) fail(true);
      });
    }
    return () => {
      active = false;
      if (link) URL.revokeObjectURL(link);
    };
  }, [name, line, score, label, id, f, row, col]);
  return (
    <article className={s.report} data-round={id}>
      <div className={s.top}>
        <div>
          {url && (
            <Image
              unoptimized
              src={url}
              width={1080}
              height={1440}
              alt={name + " · " + score}
              onError={() => fail(true)}
            />
          )}
        </div>
        <div>
          <small>
            {basic
              ? t("First look", "基础画像", "基礎畫像")
              : t("This round", "本局画像", "本局風格")}
          </small>
          <h3>{name}</h3>
          <p>{line}</p>
          {url && !failed && (
            <a href={url} download={"FermatMind-" + id + "-" + l + ".png"}>
              {t("Save HD poster", "保存高清海报", "儲存高畫質海報")}
            </a>
          )}
          <p>
            {failed
              ? t(
                  "Image unavailable. Copy below.",
                  "图片不可用，可复制下方文字。",
                  "圖片無法顯示，可複製下方文字。",
                )
              : t(
                  "Hold the poster to save, or copy the text.",
                  "也可长按图片保存，或复制文字。",
                  "也可長按圖片儲存，或複製文字。",
                )}
          </p>
          <textarea
            aria-label={t("Share text", "分享文字", "分享文字")}
            readOnly
            rows={3}
            value={[name, score, line].join("\n")}
            onFocus={(e) => e.target.select()}
          />
        </div>
      </div>
      <p className={s.note}>{evidence}</p>
      <p>{body[0]}</p>
      <details open={basic}>
        <summary>
          {t("Read the full story", "展开本局完整解读", "展開這局的完整解讀")}
        </summary>
        {body.slice(1).map((text, i) => (
          <div key={text}>
            {i === body.length - 2 && !basic && (
              <h4>{t("Try this", "试试看", "試試看")}</h4>
            )}
            <p>{text}</p>
          </div>
        ))}
        <a
          className={s.guideLink}
          href={`/${l}/tests/explore/${product}/guide`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("How to read this result", "怎么看这次结果", "怎麼看這次結果")} ↗
        </a>
      </details>
      {again && (
        <button type="button" onClick={again}>
          {m.f === "C"
            ? t("Set up a 5-second run", "切换到五秒局", "切換到五秒局")
            : t("Try another round", "再试一局", "再試一局")}
        </button>
      )}
    </article>
  );
}
export function PickReport({
  book,
  l,
  pool,
  answers,
  first,
  score,
  again,
}: {
  book: Book;
  l: L;
  pool: { id: string; pair: string[] }[];
  answers: number[];
  first: number[];
  score: string;
  again: () => void;
}) {
  const t = language(l),
    m = choices(pool, answers, first);
  const names = t(
    "Making,Company,Comfort,Planning,Adventure,Curiosity",
    "创作,陪伴,舒适,安排,冒险,求知",
    "創作,陪伴,舒適,規劃,冒險,求知",
  ).split(",");
  const sample = answers.findIndex((a, i) =>
    first.length ? first[i] !== a : tag(pool[i].id, a) === themes[m.row],
  );
  const i = sample < 0 ? 0 : sample;
  const evidence = first.length
    ? (sample < 0
        ? t("A match", "同选", "同選")
        : t("A split", "分歧", "分歧")) +
      " · " +
      pool[i].pair.slice(0, 2).join(" / ") +
      " — " +
      pool[i].pair[2]
    : names.map((v, j) => v + " " + m.counts[j]).join(" · ") +
      t(
        ". Same-theme pairs and ambiguous picks sit out. A tie or fewer than two lead picks keeps the collage open.",
        "。两边同主题或所选含义不明确时不计入。最高并列或不足两次时保留基础画像。",
        "。兩邊同主題或所選含義不明確時不計入。最高並列或不足兩次時保留基礎畫像。",
      ) +
      (sample >= 0
        ? " " + names[m.row] + " → " + pool[i].pair[answers[i]]
        : "");
  return (
    <Report
      book={book}
      l={l}
      m={m}
      score={score}
      evidence={evidence}
      again={m.row === 6 ? again : undefined}
    />
  );
}
