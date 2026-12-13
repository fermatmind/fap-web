"use client";
import volume from "../rounds/board.json";
import { titleScore } from "../rounds/story";
import { Report } from "../rounds/Report";
import { board } from "../rounds/match";
import { useRef, useState } from "react";
import { language, type L } from "@/components/quickplay/copy";
import { trackEvent } from "@/lib/analytics";
import { score, signature, picks, compare, ids, slug } from "./logic";
import { Save, Radar } from "./Art";
import en from "./en.json";
import zh from "./zh.json";
import tw from "./zh-TW.json";
import s from "./board.module.css";
function event(action: string) {
  trackEvent("quick_game_" + action, { quiz_slug: slug });
}
export function Arena({ locale: initial }: { locale: L }) {
  const [locale, changeLanguage] = useState<L>(initial);
  const c = { en, zh, "zh-TW": tw }[locale];
  const [answers, setAnswers] = useState<number[]>([]),
    [step, setStep] = useState(-1),
    [sample, setSample] = useState(0);
  const [a, setA] = useState(-1),
    [b, setB] = useState(-1);
  const area = useRef<HTMLDivElement>(null);
  const t = language(locale),
    m = c.meta,
    done = step === 18,
    result = done ? score(answers) : null;
  const index = result?.main ?? sample,
    p = c.profiles[index],
    v = result?.values ?? signature(sample).map((n) => 3 + 3 * n);
  const duo = t("Duo", "搭子", "搭檔"),
    rival = t("Rivals", "宿敌", "宿敵"),
    manual = t("Handpicked", "手选组合", "手選組合"),
    mixed = t("Mixed style", "混合打法", "混合打法");
  const pair = a >= 0 && b >= 0 ? compare(c, a, b) : null;
  const hint = p ? picks(c, index) : [];
  const name = (n: number) => c.profiles[n].name;
  const reset = () => {
    setA(-1);
    setB(-1);
  };
  function move(n: number) {
    setStep(n);
    requestAnimationFrame(() => {
      area.current?.focus({ preventScroll: true });
      area.current?.scrollIntoView({ block: "start" });
    });
  }
  function start() {
    if (done) event("retry");
    setAnswers([]);
    reset();
    move(0);
  }
  function choose(i: number) {
    const next = [...answers.slice(0, step), i];
    if (!answers.length) event("start");
    setAnswers(next);
    if (next.length === 18) {
      setA(score(next).main);
      setB(-1);
      event("complete");
    }
    move(next.length);
  }
  const saveLabel = t("Save solo card", "保存单人卡", "儲存單人卡");
  const pairTitle = pair ? name(a) + " × " + name(b) : "";
  const isMixed = !!result && result.ties > 1;
  const pairTag =
    isMixed && index >= 0 && a === index ? manual + " · " + mixed : manual;
  return (
    <>
      <div
        lang={locale === "zh" ? "zh-CN" : locale}
        className={`${s.arena} google-anno-skip`}
        ref={area}
        tabIndex={-1}
      >
        <h1 hidden={step >= 0}>
          {locale === "en" ? (
            m.H1
          ) : (
            <>
              {m.H1.split("，")[0]}，<wbr />
              {m.H1.split("，")[1]}
            </>
          )}
        </h1>
        {step >= 0 && !done ? (
          <div className={s.question} key={step}>
            <div className={s.row}>
              <b> {String(step + 1).padStart(2, "0")} / 18</b>
              <button onClick={() => move(step - 1)}>
                ← {t("Back", "返回", "返回")}
              </button>
            </div>
            <select
              aria-label={t("Question language", "题目语言", "題目語言")}
              value={locale}
              onChange={(e) => changeLanguage(e.target.value as L)}
            >
              <option value="en">English</option>
              <option value="zh">简体中文</option>
              <option value="zh-TW">繁體中文</option>
            </select>
            <progress
              value={step + 1}
              max={18}
              aria-label={t("Progress", "进度", "進度")}
            />
            <h2 aria-live="polite">{c.questions[step][0]}</h2>
            {c.questions[step].slice(1).map((x, i) => (
              <button
                key={i}
                aria-pressed={answers[step] === i}
                onClick={() => choose(i)}
              >
                <span>{ids[i]}</span>
                {x}
              </button>
            ))}
            <small>
              {t(
                "Choose your usual move. No timer. Refreshing clears your round.",
                "选平时会做的操作。不限时，刷新会清空本局。",
                "選平常會做的操作。不限時，重新整理會清空本局。",
              )}
            </small>
          </div>
        ) : (
          <div className={s.hero}>
            <div>
              {!done ? (
                <>
                  <p>{m.Hero}</p>
                  <button className={s.primary} onClick={start}>
                    {m.CTA.split(" · ")[0]}　→
                  </button>
                  <small>{m.CTA.split(" · ").slice(1).join(" · ")}</small>
                  <a href="#duo">
                    {t(
                      "Already have two titles? Compare them",
                      "已有两个称号？直接对照",
                      "已有兩個稱號？直接比一比",
                    )}{" "}
                    ↘
                  </a>
                </>
              ) : (
                <>
                  <small>
                    {isMixed
                      ? mixed + " · " + result?.ties
                      : t("Your playstyle", "本局打法", "本局棋風")}
                  </small>
                  <h2>
                    {p ? p.name : t("Even spread", "均衡打法", "均衡棋風")}
                  </h2>
                  {p ? (
                    <>
                      <p>{p.line}</p>
                      <small>
                        {t("Next closest", "第二称号", "第二稱號")} ·{" "}
                        {name(result!.second)}
                      </small>
                      <p>
                        ＋ {p.pro}　− {p.con}
                      </p>
                      <p>
                        {t("Exit", "出局镜头", "出局鏡頭")} · {p.out}
                      </p>
                      <div className={s.row}>
                        {hint.map((n, i) => (
                          <button
                            key={n}
                            onClick={() => {
                              setA(index);
                              setB(n);
                              document.getElementById("duo")?.scrollIntoView();
                            }}
                          >
                            {i ? rival : duo} · {name(n)} ↘
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p>{c.faq[3][1]}</p>
                  )}
                  <a href="#duo">
                    {t("Pick a friend’s title", "选朋友称号", "選朋友稱號")} ↘
                  </a>
                </>
              )}
            </div>
            <div className={s.console}>
              {!done && (
                <div className={s.row}>
                  <small>{t("Sample", "示例", "範例")}</small>
                  {[0, 9, 1].map((i) => (
                    <button
                      key={i}
                      aria-pressed={i === sample}
                      onClick={() => setSample(i)}
                    >
                      {ids[i]}
                    </button>
                  ))}
                </div>
              )}
              {p && (
                <h3>
                  <span
                    className={s.badge}
                    style={{ transform: "rotate(" + index * 36 + "deg)" }}
                  >
                    <b style={{ transform: "rotate(-" + index * 36 + "deg)" }}>
                      {ids[index]}
                    </b>
                  </span>
                  {p.name}
                </h3>
              )}
              <Radar values={v} labels={c.axes} />
              {p && <a href={"#style-" + ids[index]}>{p.line} ↘</a>}
            </div>
          </div>
        )}
        {result && (
          <>
            <Report book={volume}
              key={locale}
              l={locale}
              m={board(result)}
              score={titleScore(locale, p?.name, isMixed)}
              evidence={
                p
                  ? c.axes[board(result).col] +
                    " · " +
                    result.values[board(result).col] +
                    "/6 · " +
                    t(
                      "Largest distance from 3. Ties follow radar order.",
                      "按距中点 3 最远的轴细分，同距取雷达顺序靠前者。",
                      "依離中點 3 最遠的軸細分，同距取雷達順序較前者。",
                    )
                  : c.axes.join(" / ") + " · 3/6"
              }
            />
            {result.examples.map((i) => (
              <p key={i}>
                <b>
                  {c.axes[i % 6]} · {i + 1}
                </b>
                　{c.questions[i][0]} → {c.questions[i][answers[i] + 1]}
              </p>
            ))}
            {p && (
              <Save
                l={locale}
                title={p.name}
                tag={isMixed ? mixed + " · " + ids[index] : ids[index]}
                badges={ids[index]}
                lines={[p.line, "＋ " + p.pro, "− " + p.con]}
                values={v}
                labels={c.axes}
                label={saveLabel}
              />
            )}
            <button onClick={start}>
              {t("Play again", "重新测试", "重新測驗")} ↻
            </button>
          </>
        )}
      </div>
      <section
        lang={locale === "zh" ? "zh-CN" : locale}
        className={`${s.duo} google-anno-skip`}
        id="duo"
      >
        <h2>
          {t(
            "Teammates or rivals?",
            "最佳搭子，还是同局宿敌？",
            "最佳搭檔，還是同場宿敵？",
          )}
        </h2>
        <p>
          {t(
            "Pick two titles on this device. Scores show story intensity, not win odds.",
            "在本机选择两个称号。星级表示这组搭配的戏剧性，不代表胜率。",
            "在這部裝置選兩個稱號。星級表示組合的戲劇性，不代表勝率。",
          )}
        </p>
        <div className={s.grid}>
          {[a, b].map((n, i) => (
            <label key={i}>
              {i ? t("Friend", "朋友", "朋友") : t("You", "你", "你")}
              <select
                value={n}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  (i ? setB : setA)(val);
                  if (val >= 0 && (i ? a : b) >= 0) event("compare");
                }}
              >
                <option value={-1}>
                  {t("Pick a title", "选择称号", "選擇稱號")}
                </option>
                {c.profiles.map((x, k) => (
                  <option key={k} value={k}>
                    {ids[k]} · {x.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div aria-live="polite">
          {pair && (
            <>
              <h3>{pairTitle}</h3>
              <p>
                {pairTag} · {duo} {pair.duo}/5　{rival} {pair.rival}/5
              </p>
              {pair.lines.map((line, i) => (
                <p key={i}>
                  <b>{i ? rival : duo}</b>　{line}
                </p>
              ))}
              <p>
                {[...new Set([a, b])]
                  .map((n) => name(n) + " · " + c.profiles[n].con)
                  .join(" / ")}
              </p>
              {a === b && (
                <p>
                  {t("Exit", "出局镜头", "出局鏡頭")} · {c.profiles[a].out}
                </p>
              )}
              <Save
                key={pairTitle + pairTag}
                l={locale}
                title={pairTitle}
                tag={pairTag}
                badges={ids[a] + ids[b]}
                lines={[
                  duo +
                    " " +
                    pair.duo +
                    "/5   " +
                    rival +
                    " " +
                    pair.rival +
                    "/5",
                  ...pair.lines,
                ]}
                label={t("Save duo card", "保存双人卡", "儲存雙人卡")}
              />
            </>
          )}
        </div>
        {(a >= 0 || b >= 0) && (
          <button onClick={reset}>{t("Clear", "清空", "清空")}</button>
        )}
        {(done || pair) && (
          <a
            href={
              "/" + locale + "/tests/mbti-personality-test-16-personality-types"
            }
            onClick={() => event("transfer")}
          >
            {t(
              "Do you plan ahead off the board too? Try MBTI.",
              "离开棋盘，你也爱先做计划吗？试试 MBTI",
              "離開棋盤，你也愛先做計畫嗎？試試 MBTI",
            )}{" "}
            →
          </a>
        )}
      </section>
    </>
  );
}
