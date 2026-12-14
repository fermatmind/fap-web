"use client";
import { useRef, useState, useEffect } from "react";
import type { PoliticalCoordinatesResult } from "@/lib/questionnaires/politicalCoordinates";
import type { Questionnaire } from "@/lib/questionnaires/types";
import profiles from "@/lib/questionnaires/data/coordinateProfiles.json";
import form from "@/lib/questionnaires/data/political-coordinates.json";
import styles from "./QuestionnaireTake.module.css";
import { Report as English } from "./coordinates/en.jsx";
import { Report as Simplified } from "./coordinates/zh.jsx";
import { Report as Traditional } from "./coordinates/zh-TW.jsx";
import { coordinateGraphics } from "./coordinates/graphics.js";
export function QuestionnairePoliticalCoordinatesReport({
  result,
  locale,
  edit,
}: {
  quiz: Questionnaire;
  result: Extract<PoliticalCoordinatesResult, { status: "complete" }>;
  locale: keyof typeof profiles;
  edit?: (index: number) => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  const [hide, setHide] = useState(true),
    [tall, setTall] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);
  const { poster } = coordinateGraphics(locale),
    Report = { en: English, zh: Simplified, "zh-TW": Traditional }[locale];
  const local = (z: string, t: string, e: string) => (locale === "en" ? e : locale === "zh" ? z : t);
  const x = result.politicalCoordinates.economic.difference,
    y = result.politicalCoordinates.social.difference,
    i = result.nicknameIndex;
  const { names, units } = profiles[locale];
  const [name, note, quote] = names[i] ?? [
    local("双轴持平", "雙軸持平", "Both Axes Tied"),
    local(
      "两轴都在中点。可逐题查看是正负抵消，还是选择了中间项。",
      "兩軸都在中點。可逐題查看是正負抵銷，還是選擇了中間項。",
      "Check whether opposite scores cancelled out or you chose the middle option.",
    ),
    local("换个情境，我的选择也可能不同。", "換個情境，我的選擇也可能不同。", "My choices depend on the situation."),
  ];
  const rows = result.scores.map((s, k) => {
    const q = form.questions[k],
      v = q.options.findIndex((o) => o.score === s);
    return {
      k,
      s,
      q: q.prompt[locale],
      a: q.plans[0][locale],
      b: q.plans[1][locale],
      pick: q.options[v].label[locale],
      choice: v === 2 ? "" : q.plans[v < 2 ? 0 : 1][locale],
    };
  });
  const groups = units.map(([title, nums], j) => {
    const list = (nums as number[]).map((k) => rows[k - 1]);
    return {
      title,
      list,
      sum: list.reduce((n, r) => n + r.s, 0),
      id: "topic" + j,
      neg: list.filter((r) => r.s < 0).length,
      pos: list.filter((r) => r.s > 0).length,
    };
  });
  function save(privateCard: boolean, story: boolean) {
    const canvas = document.createElement("canvas"),
      link = document.createElement("a");
    poster(canvas, x, y, privateCard, story, false);
    link.download = "FermatMind-" + (privateCard ? "invite" : "coordinates") + (story ? "-9x16" : "-3x4") + ".png";
    link.href = canvas.toDataURL();
    link.click();
  }
  const data = {
    x,
    y,
    i,
    rows,
    groups,
    name,
    note,
    quote,
    code: i < 0 ? name : "PC" + String(i + 1).padStart(2, "0"),
    demo: false,
    paintResult: (c: HTMLCanvasElement) => poster(c, x, y, false, false, false),
    edit,
    invite: () => save(true, false),
    share: () => {
      setHide(true);
      setTall(false);
      dialog.current?.showModal();
    },
  };
  return (
    <main id="pc20" className={styles.main}>
      <div className={styles.surface}>
        <div className={styles.engine}>
          <section
            id="take-test"
            data-questionnaire-slug="political-coordinates"
            data-stage="result"
            data-result-kind="mini-virtues"
            lang={locale}
          >
            <Report data={data} heading={heading} />
          </section>
        </div>
      </div>
      <dialog id="pcDialog" ref={dialog} aria-label={local("分享预览", "分享預覽", "Share preview")}>
        <button onClick={() => dialog.current?.close()}>×</button>
        <div className="previewGrid">
          <canvas
            ref={(c) => {
              if (c) poster(c, x, y, hide, tall, false);
            }}
          />
          <div>
            <button aria-pressed={hide} onClick={() => setHide(true)}>
              {local("只发问题", "只發問題", "Question only")}
            </button>
            <button aria-pressed={!hide} onClick={() => setHide(false)}>
              {local("晒结果", "分享結果", "My result")}
            </button>
            <br />
            <button aria-pressed={!tall} onClick={() => setTall(false)}>
              3 ∶ 4
            </button>
            <button aria-pressed={tall} onClick={() => setTall(true)}>
              9 ∶ 16
            </button>
            <p>
              {hide
                ? local(
                    "邀请图不含昵称和坐标。",
                    "邀請圖不含暱稱和座標。",
                    "Invitations hide your nickname and scores.",
                  )
                : local(
                    "图片包含昵称和分数，公开前请确认。",
                    "圖片包含暱稱和分數，公開前請確認。",
                    "Your nickname and scores will be visible.",
                  )}
            </p>
            <button className="save" onClick={() => save(hide, tall)}>
              {local("保存高清 PNG", "儲存高解析度 PNG", "Save PNG")}
            </button>
          </div>
        </div>
      </dialog>
    </main>
  );
}
