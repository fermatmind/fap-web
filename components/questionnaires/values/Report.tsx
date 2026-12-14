"use client";
import { useEffect, useRef, useState } from "react";
import {
  axes,
  axisNotes,
  colors,
  contributions,
  copy,
  entry,
  focus,
  cardCopy,
  questions,
  signed,
  type FormText,
  type Scores,
} from "./model";
import { Poster } from "./Poster";

export function Report({
  text,
  scores,
  picks,
  edit,
  restart,
  guides,
}: {
  text: FormText;
  scores: Scores;
  picks: string[];
  edit: (i: number) => void;
  restart: () => void;
  guides?: React.ReactNode;
}) {
  const t = copy(text.lang),
    base = entry(text.lang),
    main = focus(scores),
    notes = axisNotes(text.lang);
  const [publicScores, show] = useState(false),
    [tall, resize] = useState(false),
    [failed, fail] = useState(false);
  const modal = useRef<HTMLDialogElement>(null),
    title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, []);
  const rows = questions.map(({ options }, i) => ({
    i,
    prompt: text.prompts[i],
    choice: text.labels[options.findIndex((o) => o.id === picks[i])],
    parts: contributions(i, picks[i]),
  }));
  async function download() {
    const svg = modal.current?.querySelector("svg");
    if (!svg) return;
    fail(false);
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml;charset=utf-8" }),
    );
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = 1080;
      c.height = tall ? 1920 : 1440;
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      const link = document.createElement("a");
      link.download = "8values-" + (publicScores ? "scores" : "invite") + ".png";
      link.href = c.toDataURL("image/png");
      link.click();
    } catch {
      fail(true);
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return (
    <main className="vPage vReport" data-stage="result">
      <div className="vWrap">
        <div className="vResultTop">
          <div className="vPoster">
            <Poster text={text} scores={scores} />
          </div>
          <div>
            <small>8values　 /　70 / 70</small>
            <h1 tabIndex={-1} ref={title}>
              {cardCopy(text.lang, scores).name}
            </h1>
            <p>
              {main < 0
                ? main === -1
                  ? t(
                      "四对百分比都相等。展开明细，看看哪些题没有选边，哪些贡献刚好抵消。",
                      "四組百分比都相等。展開明細，看看哪些題目保持中立，哪些貢獻剛好抵銷。",
                      "All four pairs are even. Look for neutral answers and contributions that cancel out.",
                    )
                  : t(
                      "有多条轴离中点同样远，适合放在一起看。",
                      "有多條軸離中點一樣遠，適合放在一起看。",
                      "Several axes are equally far from the midpoint. Compare them side by side.",
                    )
                : t(
                    "按显示值，离中点最远的是",
                    "依顯示值，離中點最遠的是",
                    "Furthest from the midpoint by displayed score — ",
                  ) +
                  text.titles[main] +
                  " · " +
                  text.poles[main][scores[axes[main].axis].percentage > 50 ? 0 : 1] +
                  " " +
                  Math.max(scores[axes[main].axis].percentage, scores[axes[main].axis].complement).toFixed(1) +
                  "%" +
                  t(
                    "。只比较位置，不代表你最看重这项价值。",
                    "。只比較位置，不代表你最重視這項價值。",
                    ". This describes position, not which value matters most to you.",
                  )}
            </p>
            <p>
              {t(
                "昵称只概括本次答卷，不认定政治身份。",
                "暱稱只概括這次作答，無法判定政治身分。",
                "This nickname describes your responses, not your political identity.",
              )}
            </p>
            <button
              className="vBtn"
              onClick={() => {
                show(false);
                resize(false);
                fail(false);
                modal.current?.showModal();
              }}
            >
              {t("预览并保存分享图", "預覽並儲存分享圖", "Preview and save a card")} →
            </button>
            <p className="vFine">
              {t(
                "默认只发邀请，不显示任何分数。",
                "預設只分享邀請，不顯示任何分數。",
                "The default invitation hides every score.",
              )}
            </p>
            <a href="#vReview">{t("核对 70 题得分", "核對 70 題得分", "Review all 70 answers")} ↓</a>
          </div>
        </div>
        <section>
          <h2>{t("哪些回答影响了你的四轴？", "哪些回答影響了你的四軸？", "What moved each score?")}</h2>
          <div className="vGrid">
            {axes.map(({ axis, positive, negative }, k) => {
              const s = scores[axis],
                affected = rows.filter((r) => r.parts[k].weight),
                ordered = affected
                  .filter((r) => r.parts[k].points)
                  .sort((a, b) => Math.abs(b.parts[k].points) - Math.abs(a.parts[k].points)),
                lead = ordered[0],
                other = ordered.find((r) => r.parts[k].points * lead.parts[k].points < 0);
              const pos = affected.reduce((sum, r) => sum + Math.max(0, r.parts[k].points), 0);
              return (
                <article key={axis} data-eight-values-axis={axis}>
                  <small>
                    {text.titles[k]} · {affected.length} {t("题", "題", "items")}
                  </small>
                  <div className="vEnds">
                    {[positive, negative].map((pole, j) => (
                      <a target="_blank" rel="noopener noreferrer" href={base + "/results/" + pole} key={pole}>
                        {text.poles[k][j]} {(j ? s.complement : s.percentage).toFixed(1)}%
                      </a>
                    ))}
                  </div>
                  <div className="vMeter">
                    <div style={{ width: s.percentage + "%", background: colors[k] }} />
                  </div>
                  <p>{notes[k]}</p>
                  <b>
                    {t("净分", "淨分", "Net")}　{pos} − {pos - s.sum} = {signed(s.sum)}　·　M = {s.maximum}
                  </b>
                  {lead ? (
                    [lead, other].map(
                      (r, n) =>
                        r && (
                          <div className="vWitness" key={r.i}>
                            <small>
                              {n
                                ? t("反向贡献", "反向貢獻", "Counterweight")
                                : t("绝对贡献最大的一题", "絕對貢獻最大的一題", "One of the largest effects")}{" "}
                              · #{r.i + 1}
                            </small>
                            <p>{r.prompt}</p>
                            <button onClick={() => edit(r.i)}>
                              {r.choice}　{signed(r.parts[k].points)}　{t("改答", "修改", "Edit")} →
                            </button>
                          </div>
                        ),
                    )
                  ) : (
                    <p>
                      {t(
                        "这一轴的题全部选了中间项。",
                        "這一軸的題目都選了中間選項。",
                        "All contributing answers were neutral.",
                      )}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <section id="vReview">
          <h2>{t("逐题核对", "逐題核對", "Answer breakdown")} · 70</h2>
          <p>
            {t(
              "每题只列有权重的轴。正分推向左端，负分推向右端。修改任一答案后，四轴一起重算。",
              "每題只列有權重的軸。正分推向左端，負分推向右端。修改答案後，四軸會一起重算。",
              "Only affected axes are shown. Positive points move left, negative points move right. Editing any answer recalculates all four scores.",
            )}
          </p>
          {Array.from({ length: 7 }, (_, j) => (
            <details key={j}>
              <summary>
                {t("第 ", "第 ", "Questions ")}
                {j * 10 + 1}–{j * 10 + 10}
                {t(" 题", " 題", "")}
              </summary>
              {rows.slice(j * 10, j * 10 + 10).map((r) => (
                <div className="vWitness" data-review={r.i + 1} key={r.i}>
                  <b>
                    {r.i + 1}. {r.prompt}
                  </b>
                  <p>{r.choice}</p>
                  {r.parts.map(
                    (part, k) =>
                      part.weight !== 0 && (
                        <div key={k}>
                          {text.titles[k]}　{part.multiplier} × ({signed(part.weight)}) = {signed(part.points)}
                        </div>
                      ),
                  )}
                  <button onClick={() => edit(r.i)}>{t("修改答案", "修改答案", "Edit answer")} →</button>
                </div>
              ))}
            </details>
          ))}
        </section>
        {guides}
        <div className="vFoot">
          <button className="vBtn" onClick={restart}>
            {t("清空并重测", "清除並重測", "Clear and retake")}
          </button>
          <a href={base} onClick={restart}>
            {t("返回测试介绍", "回到測驗介紹", "Back to overview")}
          </a>
          <a href={base.replace("8-values-political", "political-coordinates")}>
            {t("试试政治坐标测试", "試試政治座標測試", "Try Political Coordinates")} →
          </a>
        </div>
      </div>
      <dialog className="vDialog" ref={modal}>
        <div className="vEnds">
          <b>{t("分享预览", "分享預覽", "Share preview")}</b>
          <button aria-label={t("关闭", "關閉", "Close")} onClick={() => modal.current?.close()}>
            ×
          </button>
        </div>
        <div className="vGrid">
          <Poster text={text} tall={tall} scores={publicScores ? scores : undefined} />
          <div>
            <div className="vOptions">
              <button aria-pressed={!publicScores} onClick={() => show(false)}>
                {t("只发邀请", "只發邀請", "Invite")}
              </button>
              <button aria-pressed={publicScores} onClick={() => show(true)}>
                {t("晒结果", "分享結果", "My scores")}
              </button>
            </div>
            <div className="vOptions">
              {["3 : 4", "9 : 16"].map((s, i) => (
                <button key={s} aria-pressed={tall === !!i} onClick={() => resize(!!i)}>
                  {s}
                </button>
              ))}
            </div>
            <p>
              {publicScores
                ? t(
                    "图片含四轴分数，公开前请确认。",
                    "圖片含四軸分數，公開前請確認。",
                    "This card discloses your four scores. Review before sharing.",
                  )
                : t(
                    "只含邀请问题和公开测试入口。",
                    "只有邀請問題與公開測驗連結。",
                    "Only a question and a public test link appear.",
                  )}
            </p>
            <button className="vBtn" onClick={download}>
              {t("保存高清 PNG", "儲存高畫質 PNG", "Save PNG")}
            </button>
            {failed && (
              <p role="alert">
                {t("保存失败，请换浏览器重试。", "儲存失敗，請換瀏覽器再試。", "Could not save. Try another browser.")}
              </p>
            )}
          </div>
        </div>
      </dialog>
    </main>
  );
}
