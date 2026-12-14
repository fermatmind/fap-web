"use client";
import { useEffect, useRef, useState } from "react";
import {
  axes,
  axisSummary,
  band,
  explain,
  colors,
  contributions,
  copy,
  entry,
  nicknameRule,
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
    role = cardCopy(text.lang, scores);
  const [invite, setInvite] = useState(43);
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
            <small>8values　 /　{role.code}</small>
            <h1 tabIndex={-1} ref={title}>
              {role.name}
            </h1>
            <strong>
              {role.leaders.length
                ? role.leaders
                    .map(
                      ({ index, side }) =>
                        text.poles[index][side] +
                        " " +
                        scores[axes[index].axis][side ? "complement" : "percentage"].toFixed(1) +
                        "%",
                    )
                    .join(" × ")
                : "4 × 50.0%"}
            </strong>
            <p>{role.reading}</p>
            <details>
              <summary>{t("为什么是这个昵称？", "為什麼是這個暱稱？", "Why this nickname?")}</summary>
              <p>{nicknameRule(text.lang)}</p>
            </details>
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
                setInvite(43);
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
                { pos, neg, net, indices } = axisSummary(affected.map((r) => r.parts[k].points)),
                high = Math.max(s.percentage, s.complement);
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
                  <div style={{ textAlign: "center", fontSize: 14 }}>50% · {t("中点", "中點", "Midpoint")}</div>
                  <strong className="vSignal">
                    {net === 0 ? t("两端持平", "兩端持平", "Even") : text.poles[k][net > 0 ? 0 : 1]} {high.toFixed(1)}%
                    · {band(text.lang, high)}
                  </strong>
                  <p>{explain(text.lang, text.poles[k], pos, neg)}</p>
                  <b>
                    {t("净分", "淨分", "Net")}　{pos} − {pos - s.sum} = {signed(s.sum)}　·　M = {s.maximum}
                  </b>
                  {indices.map((idx, n) => {
                    const r = affected[idx],
                      end = text.poles[k][r.parts[k].points > 0 ? 0 : 1];
                    return (
                      <div className="vWitness" key={r.i}>
                        <small>
                          {net !== 0 && n === 1
                            ? t(
                                "反向拉向" + end + "较多的一题",
                                "反向拉往" + end + "較多的一題",
                                "Strongest counterweight toward " + end,
                              )
                            : t(
                                "推向" + end + "最多的一题",
                                "推向" + end + "最多的一題",
                                "Largest push toward " + end,
                              )}{" "}
                          · #{r.i + 1}
                        </small>
                        <p>{r.prompt}</p>
                        <button onClick={() => edit(r.i)}>
                          {r.choice}　{signed(r.parts[k].points)}　{t("改答", "修改", "Edit")} →
                        </button>
                      </div>
                    );
                  })}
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
        <section id="vRead">
          <h2>{t("八个端点的完整解读", "八個端點的完整解讀", "All eight reading guides")}</h2>
          {axes.flatMap(({ axis, positive, negative }, k) =>
            [positive, negative].map((pole, j) => {
              const value = scores[axis][j ? "complement" : "percentage"];
              return (
                <details key={pole}>
                  <summary>
                    {text.poles[k][j]}　{value.toFixed(1)}%{" "}
                    {value > 50 && <span className="vSignal">{t("本轴较高端", "本軸較高端", "Higher share")}</span>}
                  </summary>
                  {Array.isArray(guides) && guides[k * 2 + j]}
                </details>
              );
            }),
          )}
        </section>
        <a href={base + "#roles"} target="_blank" rel="noopener noreferrer">
          {t("浏览全部 58 种结果昵称", "瀏覽全部 58 種結果暱稱", "Explore all 58 profiles")} →
        </a>
        <div className="vFoot">
          <button className="vBtn" onClick={restart}>
            {t("清空并重测", "清除並重測", "Clear and retake")}
          </button>
          <a href={base} onClick={restart}>
            {t("返回测试介绍", "回到測驗介紹", "Back to overview")}
          </a>
          <a href={base.replace("8-values-political", "political-coordinates")}>
            {t("试试政治坐标测试", "試試政治羅盤測驗", "Try Political Coordinates")} →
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
          <Poster text={text} tall={tall} invite={invite} scores={publicScores ? scores : undefined} />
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
            {!publicScores && (
              <div className="vOptions">
                {[43, 34, 0].map((i, j) => (
                  <button key={i} aria-pressed={i === invite} onClick={() => setInvite(i)}>
                    #{i + 1}{" "}
                    {
                      [
                        t("科技", "科技", "Technology"),
                        t("监控", "監控", "Surveillance"),
                        t("企业与政府", "企業與政府", "Business and government"),
                      ][j]
                    }
                  </button>
                ))}
              </div>
            )}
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
