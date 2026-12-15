"use client";
import volume from "../rounds/picks.json";
import { gameScore } from "../rounds/story";
import { PickReport } from "../rounds/Report";
import { useState, useEffect, useRef } from "react";
import { copy, language, type L } from "./copy";
import { compare } from "./math";
import { Share, CopyButton, event } from "./Share";
import s from "./tool.module.css";
type Card = { id: string; group: number; pair: string[] };
type Props = { l: L; deck: Card[] };
const question = (x: Card, l: L) =>
  x.pair.slice(0, 2).join(language(l)(" or ", " 还是 ", " 還是 ")) +
  (l === "en" ? "?" : "？");
export function List({ l, deck }: Props) {
  const c = copy(l),
    t = language(l);
  const [only, setOnly] = useState<number | null>(null);
  return (
    <section id="questions" className="google-anno-skip">
      <h2>
        120 {t("Would You Rather questions", "道二选一问题", "道二選一問題")}
      </h2>
      <nav className={s.row}>
        {c.group.map((name, i) => (
          <a key={name} href={"#group-" + i} onClick={() => setOnly(null)}>
            {name}
          </a>
        ))}
      </nav>
      {c.group.map((name, i) => {
        const qs = deck.filter((x) => x.group === i);
        return (
          <article hidden={only !== null && only !== i} id={"group-" + i} key={name}>
            <div className={s.row}>
              <h3>{name}</h3>
              <button type="button" onClick={(e) => {
                setOnly(only === i ? null : i);
                const group = e.currentTarget.closest("article");
                requestAnimationFrame(() => group?.scrollIntoView({block:"start"}));
              }}>
                {only === i ? t("Show all 120", "显示全部 120 题", "顯示全部 120 題") : t("Only this topic", "只看当前分类", "只看這個分類")}
              </button>
              <CopyButton
                l={l}
                tool={2}
                text={qs.map((x) => question(x, l)).join("\n")}
              />
            </div>
            <ol>
              {qs.map((x) => (
                <li key={x.id}>
                  <span>{question(x, l)}</span>
                  <CopyButton l={l} text={question(x, l)} tool={2} />
                </li>
              ))}
            </ol>
          </article>
        );
      })}
    </section>
  );
}
function shuffle(pool: Card[]) {
  const a = pool.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function Game({ l, deck }: Props) {
  const c = copy(l),
    t = language(l);
  const [group, setTopic] = useState(-1),
    [mode, setMode] = useState(0),
    [pool, setPool] = useState(deck),
    [answers, setAnswers] = useState<number[]>([]),
    [first, setFirst] = useState<number[]>([]),
    [step, setStep] = useState<"ask" | "note" | "pass" | "result">("ask"),
    [hide, setHidden] = useState<number[]>([]);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!answers.length && !first.length) return;
    box.current
      ?.querySelector<HTMLElement>(step === "ask" ? "button:has(small)" : "h2")
      ?.focus({ preventScroll: true });
  }, [answers, first, step]);
  const total = mode || 10,
    idx = answers.length - (step === "note" ? 1 : 0),
    x = pool[idx];
  function reset(g = group, m = mode, more = false) {
    setTopic(g);
    setMode(m);
    setPool(
      more && pool.length > total
        ? pool.slice(total)
        : shuffle(deck.filter((a) => g < 0 || a.group === g)),
    );
    setAnswers([]);
    setFirst([]);
    setStep("ask");
    setHidden([]);
    if (answers.length || first.length) event(2, "retry");
  }
  function choose(n: number) {
    if (!answers.length && !first.length) event(2, "start");
    if (pool === deck && !answers.length)
      setPool([deck[0], ...shuffle(deck.slice(1))]);
    const a = [...answers, n];
    setAnswers(a);
    if (!mode) setStep("note");
    else if (a.length === total) {
      if (!first.length) {
        setFirst(a);
        setAnswers([]);
        setStep("pass");
      } else {
        setHidden(a.map((_, i) => i));
        setStep("result");
        event(2, "pair_complete");
      }
    }
  }
  const pass = t(
    "Pass the device to player two",
    "请交给第二位玩家",
    "請交給第二位玩家",
  );
  const { same, diff, percent } = compare(first, answers);
  const score = gameScore(l, mode, same.length, percent);
  const line = (i: number) =>
    i +
    1 +
    ". " +
    (mode ? pool[i].pair[first[i]] + " / " : "") +
    pool[i].pair[answers[i]];
  const shown = mode
    ? [...same.slice(0, 3), ...diff.slice(0, 3)]
    : answers.map((_, i) => i);
  return (
    <section className={`${s.box} google-anno-skip`} ref={box} data-playing={step === "result" ? undefined : "pick"}>
      {step === "ask" && !answers.length && !first.length && (
        <div className={s.row}>
          <select
            aria-label={t("Topic", "主题", "主題")}
            value={group}
            onChange={(e) => reset(+e.target.value)}
          >
            <option value={-1}>
              {t("All topics", "全部主题", "全部主題")}
            </option>
            {c.group.map((v, i) => (
              <option key={i} value={i}>
                {v}
              </option>
            ))}
          </select>
          {[0, 10, 20].map((m) => (
            <button
              key={m}
              aria-pressed={mode === m}
              onClick={() => reset(group, m)}
            >
              {m
                ? t("Pair · ", "双人 · ", "雙人 · ") + m
                : t("Solo", "单人", "單人")}
            </button>
          ))}
        </div>
      )}
      {step === "ask" && (
        <>
          <p aria-live="polite">
            {mode
              ? t("Player ", "玩家 ", "玩家 ") + (first.length ? 2 : 1) + " · "
              : ""}
            {idx + 1} / {total} · {c.group[x.group]}
          </p>
          <div className={s.track} aria-hidden><span style={{width: ((idx+1)/total)*100+"%"}} /></div>
          <div className={s.choices}>
            {x.pair.slice(0, 2).map((v, n) => (
              <button key={x.id + n} onClick={() => choose(n)}>
                <small>{n ? "B" : "A"}</small>
                {v}
              </button>
            ))}
          </div>
        </>
      )}
      {step === "note" && (
        <div className={s.note}>
          <h2 tabIndex={-1}>{x.pair[answers[idx]]}</h2>
          <p>{x.pair[2]}</p>
          <button
            onClick={() => {
              if (answers.length === total) {
                setHidden(answers.map((_, i) => i));
                setStep("result");
                event(2, "complete");
              } else setStep("ask");
            }}
          >
            {answers.length === total ? c.you : c.next}
          </button>
        </div>
      )}
      {step === "pass" && (
        <div className={s.note}>
          <h2 tabIndex={-1}>{pass}</h2>
          <button onClick={() => setStep("ask")}>
            {t("I’m ready to choose", "我准备好了", "我準備好了")}
          </button>
        </div>
      )}
      {step === "result" && (
        <>
          <h2 tabIndex={-1}>{score}</h2>
          <PickReport
            book={volume}
            l={l}
            pool={pool}
            first={first}
            answers={answers}
            score={score}
            again={() => reset(-1, 0)}
          />
          <p>
            {t(
              "Check the picks to include on your card.",
              "勾选要展示在分享图上的题目。",
              "勾選要放在分享圖上的題目。",
            )}
          </p>
          {shown.map((i) => (
            <div key={i}>
              <label>
                <input
                  type="checkbox"
                  checked={!hide.includes(i)}
                  onChange={() =>
                    setHidden(
                      hide.includes(i)
                        ? hide.filter((v) => v !== i)
                        : [...hide, i],
                    )
                  }
                />
                {mode ? (same.includes(i) ? c.same : c.diff) + " · " : ""}
                {line(i)}
              </label>
            </div>
          ))}
          <Share
            key={hide.join(",")}
            l={l}
            tool={2}
            lines={[score, ...shown.filter((i) => !hide.includes(i)).map(line)]}
          />
          {!mode && (
            <div className={s.row}>
              <button onClick={() => reset(group, 0, true)}>
                {t("Next 10", "继续十题", "再玩十題")}
              </button>
              <button
                onClick={() => {
                  setFirst(answers);
                  setAnswers([]);
                  setMode(10);
                  setStep("pass");
                  setHidden([]);
                }}
              >
                {t(
                  "Compare these 10 on this device",
                  "同机对比这十题",
                  "用這台裝置比對這十題",
                )}
              </button>
            </div>
          )}
          <a
            href={"/" + l + "/tests/explore/friendship-quiz"}
            onClick={() => event(2, "transfer")}
          >
            {t(
              "Start a separate game: Can friends guess your choices?",
              "另开新局，看看朋友有多了解你",
              "另開新局，看看朋友有多了解你",
            )}
          </a>
        </>
      )}
      <div className={s.row}>
        <a href="#questions">
          {t("Browse 120 questions", "查看 120 道题", "瀏覽 120 道題目")} ↓
        </a>
        {(answers.length > 0 || first.length > 0) && (
          <button onClick={() => reset()}>
            {step === "result"
              ? c.again
              : t("Clear & restart", "清空重来", "清除重玩")}
          </button>
        )}
      </div>
      <small>
        {t(
          "Answer for yourself. Pass one device between players. Refresh clears picks. A new topic or restart reshuffles the deck.",
          "按自己的想法选，双人轮流用同一设备。刷新清空选择，换组或重玩重新洗牌。",
          "照自己的想法選，雙人輪流用同一台裝置。重新整理會清除選擇，換組或重玩會重新洗牌。",
        )}
      </small>
    </section>
  );
}
