"use client";
import {SampleDeck} from "@/components/entertainment/landing/foundation/SampleDeck";
import {Landing as PublicLanding} from "@/components/entertainment/landing/foundation/Landing";
import {mentalPlan,guidePath,recommendation} from "./landingData";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { AnswerReadings } from "./AnswerReadings";
import { consumeInlineAnswers, continueInline, scaleOptions } from "./InlineStart";
import { ResultPage, ResultOverview, ResultSection, ResultScoreRow } from "../QuestionnaireResultPresentation";
import { QuestionnaireTakeSession } from "../QuestionnaireTakeSession";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { useAutoAdvanceFlow } from "@/components/quiz/immersive/useAutoAdvanceFlow";
import sessionStyles from "../QuestionnaireTake.module.css";
import s from "@/components/quiz/AssessmentTake.module.css";
import { trackEvent } from "@/lib/analytics";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import { questionnaireTrackingPayload } from "@/lib/questionnaires/tracking";
import { draw, ui } from "./draw";
import { score } from "./score";
import catalog from "./catalog.json";
import { meta, languages as langs } from "./metadata";

import "./mental122.css";
const { qs, art, rows } = catalog;
function info(age, l) {
  return rows[age - 1][l];
}
const guesses = [
  [
    "先别说你的，|猜猜我的。",
    "你猜一个，|我也猜一个。",
    "猜完再一起揭晓，|不许偷看。",
  ],
  [
    "先別說你的，|猜猜我的。",
    "你猜一個，|我也猜一個。",
    "猜完再一起公布，|不許偷看。",
  ],
  [
    "Keep yours a secret.|Guess mine first.",
    "You guess mine.|I’ll guess yours.",
    "Guess first, reveal together.|No peeking!",
  ],
];
function Picture({ age, l, fmt = 0, mask = false, line = 0, canvas, ready }) {
  const local = useRef(null),
    el = canvas || local;
  useLayoutEffect(() => {
    let live = true;
    const img = new window.Image(),
      [src, pal] = art[mask ? [30, 58, 8][line] : age],
      item = info(age, l);
    ready?.(false);
    delete el.current.dataset.failed;
    el.current.width = 1080;
    el.current.ariaBusy = "true";
    el.current.removeAttribute("aria-label");
    img.onload = () => {
      if (live) {
        draw(
          el.current,
          img,
          pal,
          age,
          langs[l],
          item,
          mask ? guesses[l][line] : item[1 + line],
          fmt,
          mask,
        );
        el.current.ariaBusy = "false";
        ready?.(true);
      }
    };
    img.onerror = () => {
      if (live) {
        el.current.dataset.failed = "true";
        el.current.ariaBusy = "false";
        el.current.setAttribute(
          "aria-label",
          langs[l] === "en" ? "Image unavailable" : "圖片載入失敗",
        );
      }
    };
    img.src = src;
    return () => {
      live = false;
    };
  }, [age, l, fmt, mask, line, el, ready]);
  return <canvas role="img" ref={el} width="1080" height="1080" />;
}
const site = (i) => "https://fermatmind.com/" + langs[i];
const entry = (i) => site(i) + "/tests/explore/mental-age";

function Landing({ t, l, start, resume, seo, renderBands }) {
 const [example,E]=useState(58),[secret,hide]=useState(false);
 const page=mentalPlan(l,t,seo,start,!!renderBands);
 const headline=page.hero.title,questions=page.faq.items;
  const year = t("岁|歲|");
  const suffix = t("（30 题经典版）|（30 題經典版）| (30 Questions)");
  const list = [8, 30, 58, 122];

 return <PublicLanding page={page} resume={resume} schema={<>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            ["FermatMind", site(l)],
            [t("测试|測驗|Tests"), site(l) + "/tests"],
            [headline, entry(l)],
          ].map(([name, item], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item,
          })),
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: headline + suffix,
          url: entry(l),
          description: meta[l][1],
          applicationCategory: "EntertainmentApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        })}
      </script>

 {renderBands?.(page.atlas.rows.map(({id,cells})=>({id:id.slice(7),name:cells[0].text+cells[0].note,detail:cells[2].text})))}
 </>} deck={<>
<SampleDeck labels={list.map(n=>n+year)} index={list.indexOf(example)} select={i=>E(list[i])} masked={secret} caption={t("样张|範例|Sample")}>
 <Picture age={example} l={l} mask={secret}/>
 </SampleDeck>
             <button
              className="try"
              aria-pressed={secret}
              onClick={() => hide(!secret)}
            >
              <Icon name={secret ? "eye" : "ask"} />
              {secret
                ? t("揭晓样张|揭曉範例|Reveal sample")
                : t("试试让朋友猜|試試讓朋友猜|Try the guessing card")}
            </button>

 </>} figure={<Picture age={score(Array(30).fill("2")).age} l={l}/>}
 demonstration={[true,false].map(mask=><Picture key={String(mask)} age={58} l={l} mask={mask}/>)} />
}
function Icon({ name }) {
  const paths = {
    save: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
    copy: "M9 9h11v12H9zM15 6V3H4v12h2",
    swap: "M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6M21 14a9 9 0 0 1-16 4l-2-3m0 6v-6h6",
    ask: "M8 9a4 4 0 1 1 6 3q-2 1-2 3m0 3h.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    eye: "M2 12Q12 -3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    lock: "M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3",
  };
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Result({ t, l, a, reset, share, seo }) {
  const { age, t: x, u: y } = score(a),
    words = ui[langs[l]],
    item = info(age, l),
    [fmt, F] = useState(0),
    [mask, M] = useState(false),
    [line, J] = useState(0),
    [actual, R] = useState(""),
    canvas = useRef(null),
    [ready, Ready] = useState(false),
    [msg, S] = useState(""),
    [channel, H] = useState(0);
  const en = l === 2,
    gap = age - Number(actual),
    diff = Math.abs(gap),
    ok = /^[1-9]\d{0,2}$/.test(actual) && +actual <= 125;
  const quote = (mask ? guesses[l][line] : item[1 + line]).replace(
    "|",
    en ? " " : "",
  );
  const result =
    t("我的心理年龄是|我的心理年齡是|My mental age is ") +
    age +
    t(" 岁| 歲|") +
    " · " +
    item[0];
  const invite = t(
    "你觉得像我吗？换你测，我先猜。|你覺得像我嗎？換你測，我先猜。|Does that sound like me? Your turn. Let me guess first.",
  );
  const tag = t("#心理年龄测试|#心理年齡測驗|#MentalAgeTest");
  const url = "https://fermatmind.com/" + langs[l] + "/tests/explore/";
  const challenge = t(
    "猜猜我的心理年龄，最接近的人选下次聚餐地点。|猜猜我的心理年齡，猜最接近的人決定下次去哪吃。|Guess my mental age. Closest guess picks our next dinner spot.",
  );
  const caption =
    (mask
      ? [
          quote + "\n" + challenge + "\n" + tag,
          challenge + "\n" + quote + " " + tag,
          quote + "\n" + challenge,
        ]
      : [
          result + "\n" + quote + "\n" + invite + "\n" + tag,
          quote +
            "\n" +
            result +
            "\n" +
            t(
              "评论区报个数，你测出几岁？|留言告訴我，你測出幾歲？|What did you get? Drop your number below.",
            ) +
            " " +
            tag,
          result + "\n" + quote + "\n" + invite,
        ])[channel] +
    "\n" +
    (seo?.shareTarget ?? entry(l));
  useEffect(() => {
    const id = requestAnimationFrame(() => S(""));
    return () => cancelAnimationFrame(id);
  }, [l, mask, line, channel, fmt]);
  function save() {
    let link = document.createElement("a"),
      c = canvas.current;
    link.href = c.toDataURL("image/png");
    link.download =
      "FermatMind-" +
      langs[l] +
      "-" +
      (mask ? "guess" : age) +
      "-" +
      c.width +
      "x" +
      c.height +
      ".png";
    link.click();
    share("image");
    S(t("已发起下载|已開始下載|Download requested"));
  }
  const picks = a
    .map((v, i) => ({ i, v: +v, d: (i % 2 ? 1 : -1) * (+v - 2) }))
    .filter((o) => o.d)
    .sort((a, b) => Math.abs(b.d) - Math.abs(a.d) || b.v - a.v);
  const chosen = picks.length
    ? [picks[0], picks.find((z) => z.d * picks[0].d < 0) || picks[1]].filter(
        Boolean,
      )
    : [];
  const story =
    33 * x + 28 * y === 1800
      ? t(
          "今天，新鲜感和熟悉感打了个平手。|今天，新鮮感和熟悉感打成平手。|A little novelty, a little routine.",
        )
      : 33 * x + 28 * y > 1800
        ? t(
            "留点余地，日子才刚刚好。|留點餘裕，日子才剛剛好。|You like a rhythm you can count on.",
          )
        : t(
            "计划之外，可能才是今天的彩蛋。|計畫之外，說不定才是今天的驚喜。|You leave the door open for surprises.",
          );
  const sizes = ["1080 × 1080", "1200 × 630", "1080 × 1920"];
  return (
    <main className="result" lang={langs[l]}>
      <ResultPage className="mentalReport" variant="reflection">
      <ResultOverview className="shareOverview" aria-labelledby="mental-card-heading">
      <div className="poster">
        <div className="frame" data-size={fmt}>
          <Picture
            age={age}
            l={l}
            fmt={fmt}
            mask={mask}
            line={line}
            canvas={canvas}
            ready={Ready}
          />
        </div>
        <div className="formats">
          {[0, 1, 2].map((k) => (
            <button
              key={k}
              aria-pressed={fmt === k}
              onClick={() => {
                F(k);
                window.scrollTo(0, 0);
              }}
            >
              <i />
              {words[k + 5]}
            </button>
          ))}
        </div>
      </div>
      <section className="controls">
        <div className="resultKicker">{t("心理年龄测试|心理年齡測驗|Mental Age Test")} · {t("已完成 30 题|已完成 30 題|30 of 30 answered")}</div>
        <h1 id="mental-card-heading">
          {mask
            ? words[4]
            : age +
              (en ? (age === 1 ? " year" : " years") : " " + words[3]) +
              " · " +
              item[0]}
        </h1>
        <div className="pair">
          <button
            id="line"
            onClick={() => {
              J((line + 1) % 3);
              window.scrollTo(0, 0);
            }}
          >
            <Icon name="swap" />
            {words[8]} <small>{line + 1}/3</small>
          </button>
          <button
            id="mask"
            aria-pressed={mask}
            onClick={() => {
              S("");
              M(!mask);
              window.scrollTo(0, 0);
            }}
          >
            <Icon name={mask ? "eye" : "ask"} />
            {words[mask ? 10 : 9]}
          </button>
        </div>
        <button id="save" disabled={!ready} onClick={save}>
          <Icon name="save" />
          {mask
            ? t("保存猜龄卡|儲存猜齡卡|Save guessing card")
            : t("保存高清图|儲存高畫質圖片|Save image")}{" "}
          <span>PNG · {sizes[fmt]}</span>
        </button>
        <section className="social">
          <div className="channels">
            {(en
              ? ["Post", "Short video", "Friends"]
              : ["小红书", "抖音", "朋友圈"].map((s, i) =>
                  l ? ["小紅書", "抖音", "朋友圈"][i] : s,
                )
            ).map((s, i) => (
              <button key={i} aria-pressed={channel === i} onClick={() => H(i)}>
                {s}
              </button>
            ))}
            <button
              id="copy"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(caption);
                  share("copy");
                  S(words[23]);
                } catch {
                  S(caption);
                }
              }}
            >
              <Icon name="copy" />
              {t("复制配文|複製貼文|Copy")}
            </button>
          </div>
          <p>{caption.split("\nhttps")[0]}</p>
          <small>＋ fermatmind.com</small>
          <output role="status">{msg}</output>
        </section>
        {mask ? (
          <section className="secret">
            <h2>{t("先让朋友报个数|先請朋友猜猜看|Guesses first")}</h2>
            <p>
              {t(
                "把猜龄卡发给朋友。等大家猜完，点「揭晓答案」保存答案卡。|先傳猜齡卡給朋友，等大家猜完，按「公布答案」儲存答案卡。|Send the mystery card first. Once everyone guesses, reveal and save the answer card.",
              )}
            </p>
          </section>
        ) : (
            <section className="compare">
              <label htmlFor="age">
                {t("和实际年龄差几岁？|和實際年齡差幾歲？|How close was it?")}
              </label>
              <div className="agebox">
                <input
                  autoComplete="off"
                  id="age"
                  inputMode="numeric"
                  value={actual}
                  onChange={(e) => R(e.target.value)}
                  placeholder={t(
                    "实际年龄（选填）|實際年齡（選填）|Real age (optional)",
                  )}
                />
                {actual && <button onClick={() => R("")}>{words[17]}</button>}
              </div>
              <output id="gap" aria-live="polite">
                {!actual
                  ? ""
                  : !ok
                    ? words[25]
                    : !diff
                      ? t(
                          "刚好同岁，内外时钟对上了！|剛好同歲，內外時鐘同步了！|A perfect match. Your clocks are in sync!",
                        )
                      : (en
                          ? "You scored " +
                            diff +
                            (diff === 1 ? " year" : " years") +
                            (gap > 0 ? " older. " : " younger. ")
                          : t("心理年龄比实际年龄|心理年齡比實際年齡|") +
                            (gap > 0 ? "大" : "小") +
                            diff +
                            words[3] +
                            "。") +
                        (gap > 0
                          ? t(
                              "心里的你，先去未来探了个路。|心裡的你，先去未來探了個路。|Your mind took a sneak peek at the future.",
                            )
                          : t(
                              "心里的你，偷偷给时间按了暂停。|心裡的你，偷偷把時間按了暫停。|Your inner clock took a little vacation.",
                            ))}
              </output>
              <small>
                <Icon name="lock" />
                {t(
                  "仅在本页计算，图片与配文不含实际年龄和年龄差。|只在這頁計算，圖片與貼文不含實際年齡和年齡差。|Only on this page. Your age and gap stay off the image and caption.",
                )}
              </small>
            </section>
        )}
      </section>
      </ResultOverview>
      {!mask && <div className="resultBreakdown">
            <ResultSection className="read" headingLevel={2}
              title={t("为什么是 |為什麼是 |Why ") + age + t(" 岁？| 歲？|?")}>
              <strong>{story}</strong>
              {chosen.map(({ i, v, d }) => (
                <article key={i}>
                  <b>Q{String(i + 1).padStart(2, "0")}</b>
                  <div>
                    {qs[i][l]}
                    <p>
                      {t(
                        "非常不同意 不同意 中立 同意 非常同意|非常不同意 不同意 中立 同意 非常同意|Strongly_disagree Disagree Neutral Agree Strongly_agree",
                      )
                        .split(" ")
                        [v].replace("_", " ")}{" "}
                      ·{" "}
                      {d > 0
                        ? t(
                            "这题让结果偏大|這題讓結果偏大|Nudged your result up",
                          )
                        : t(
                            "这题让结果偏小|這題讓結果偏小|Nudged your result down",
                          )}
                    </p>
                  </div>
                </article>
              ))}
              <p>
                {chosen.length
                  ? t(
                      "这是你相对中立选项偏离较多的回答。最终年龄由全部 30 题决定。|以上是你作答中的代表選項，最後由全部 30 題決定。|These are highlights. All 30 answers count.",
                    )
                  : t(
                      "30 题都选了中立，落在换算表的中间节点。|30 題都選了中立，落在換算表的中間節點。|All 30 answers were neutral, right at the middle anchor.",
                    )}
                {t(
                  "仅供娱乐，不评价成熟度。|僅供娛樂，不評斷成熟度。| Just for fun, not a maturity rating.",
                )}
              </p>
            </ResultSection>
            <ResultSection className="scorePanel" headingLevel={2} title={t("我的分数怎么算？|我的分數怎麼算？|How did I score?")}>
              <ResultScoreRow label={t("节奏题 · 12 题|步調題 · 12 題|Pace · 12 questions")} score={x} min={0} max={48} value={x+" / 48"} />
              <ResultScoreRow label={t("其余题 · 18 题|其他題 · 18 題|Other · 18 questions")} score={y} min={0} max={72} value={y+" / 72"} />
              <div className="scoreTotal">
                {t("加权总分|加權總分|Weighted score")}
                <b>{Number(((33*x+28*y)/30).toFixed(2))} / 120</b>
              </div>
              <details>
                <summary>{t("查看换算过程|查看換算過程|See the calculation")}</summary>
                <p>
                  ({x} × 33 + {y} × 28) ÷ 30 ≈{" "}
                  {((33 * x + 28 * y) / 30).toFixed(2)} → {age}
                </p>
                <p>
                  {t(
                    "按下列节点线性插值，最后四舍五入。|依下列節點線性內插，最後四捨五入。|Linear interpolation between these points, rounded at the end.",
                  )}
                </p>
                <p>
                  0–10 → 1　30 → 17　45 → 26　60 → 40　75 → 62　90 → 84　110–120
                  → 122
                </p>
                {seo?.guide !== null && <a href={guidePath(l, seo?.guide)} target="_blank" rel="noreferrer">
                  {t("阅读计分指南|閱讀計分說明|Read the scoring guide")} ↗
                </a>}
              </details>
            </ResultSection>
        </div>}
        {!mask && <AnswerReadings a={a} l={l} t={t} />}
        <footer className="resultEnd">
          <div className="pair">
            <button id="again" onClick={() => reset(0)}>
              {t("重新测试|再測一次|Retake")}
            </button>
            <button id="home" onClick={() => reset(-1)}>
              {t("返回介绍|回到介紹|Back to intro")}
            </button>
          </div>
          <h2>{t("接着和朋友玩|接著和朋友玩|Play with friends")}</h2>
          <div className="relatedTests">
          <a href={recommendation(seo, url + "friendship-quiz")} target="_blank" rel="noreferrer">
            {t(
              "友情测试 · 谁更了解你？|友情測驗 · 誰更了解你？|Friendship quiz",
            )}
            <Icon name="arrow" />
          </a>
          <a href={recommendation(seo, url + "tsundere-dere-type")} target="_blank" rel="noreferrer">
            {t(
              "傲娇测试 · 你是哪种属性？|傲嬌測驗 · 你是哪種屬性？|Which dere type are you?",
            )}
            <Icon name="arrow" />
          </a>
          </div>
        </footer>
      </ResultPage>
    </main>
  );
}
const sections = Array.from({ length: 10 }, (_, i) => 1 + i * 12);
const sectionFor = (x) => Math.min(109, 1 + 12 * Math.floor((x - 1) / 12));
function parseGallery() {
  const m = location.hash.match(/^#(cards|age)(\d*)$/);
  if (!m) return 0;
  let k = Number(m[2] || 13);
  return k >= 1 && k <= 122 ? k : 0;
}
function Gallery({ l, t, leave, first: target }) {
  const first = sectionFor(target),
    last = first === 109 ? 122 : first + 11;
  const [fmt, F] = useState(0),
    [line, J] = useState(0);
  const save = (age) => {
    const c = document.getElementById("a" + age).querySelector("canvas"),
      link = document.createElement("a");
    if (!c.ariaLabel || c.dataset.failed || c.ariaBusy === "true") return;
    link.download =
      "FermatMind-" +
      langs[l] +
      "-" +
      age +
      "-" +
      c.width +
      "x" +
      c.height +
      ".png";
    link.href = c.toDataURL();
    link.click();
  };
  const jump = (age) => {
    location.hash = "age" + age;
    requestAnimationFrame(() =>
      document.getElementById("a" + age)?.scrollIntoView({ block: "center" }),
    );
  };
  useEffect(() => {
    if (location.hash.startsWith("#age"))
      requestAnimationFrame(() =>
        document
          .getElementById("a" + target)
          ?.scrollIntoView({ block: "center" }),
      );
  }, [target]);
  return (
    <main className="gallery">
      <header>
        <div>
          <small>
            FERMATMIND　/　{first} — {last}
          </small>
          <h1>
            {t(
              "心理年龄 · 动物图鉴|心理年齡 · 動物圖鑑|Mental Age · Animal Cards",
            )}
          </h1>
        </div>
        <button className="green" onClick={leave}>
          {t("去测我的年龄|測測我的年齡|Take the test")} →
        </button>
      </header>
      <div className="batch">
        {sections.map((x) => (
          <a
            key={x}
            href={x === 13 ? "#cards" : "#cards" + x}
            aria-current={first === x}
          >
            {x}–{x === 109 ? 122 : x + 11}
          </a>
        ))}
      </div>
      <div className="tools">
        <div className="row">
          {[0, 1, 2].map((k) => (
            <button key={k} aria-pressed={fmt === k} onClick={() => F(k)}>
              {ui[langs[l]][5 + k]}
            </button>
          ))}
          <button onClick={() => J((line + 1) % 3)}>
            {ui[langs[l]][8]}　{line + 1}/3
          </button>
        </div>
        <label>
          {t("直达年龄|直達年齡|Jump to age")}{" "}
          <select
            id="jump"
            value={target}
            onChange={(e) => jump(+e.target.value)}
          >
            {rows.map((r, i) => (
              <option key={i} value={i + 1}>
                {i + 1} · {r[l][0]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <section className="tiles">
        {Array.from({ length: last - first + 1 }, (_, k) => k + first).map(
          (age) => (
            <article
              key={age}
              id={"a" + age}
              data-focused={target === age && location.hash.startsWith("#age")}
            >
              <Picture age={age} l={l} line={line} fmt={fmt} />
              <button onClick={() => save(age)}>{ui[langs[l]][12]}　↓</button>
            </article>
          ),
        )}
      </section>
      <button className="green" onClick={() => scrollTo(0, 0)}>
        {t("返回图鉴目录|返回圖鑑目錄|Back to gallery menu")} ↑
      </button>
    </main>
  );
}

/** @param {{locale:string, take?:boolean, tracking:any, renderBands?:(rows:any[])=>React.ReactNode, resume?:typeof continueInline, initialAnswers?:string[]|null}} props */
export function Mental122({ locale, take = false, tracking, renderBands, resume = continueInline, initialAnswers = null }) {
  const l = langs.indexOf(locale),
    t = (x) => x.split("|")[l];
  const [gallery, G] = useState(0);
  useEffect(() => {
    if (take) return;
    function sync() {
      const target = parseGallery();
      G(target);
      if (target || !location.hash) window.scrollTo(0, 0);
      else requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [take]);
  if (take) return <Session locale={locale} tracking={tracking} initialAnswers={initialAnswers} />;
  if (gallery) return <div className="fm-mental122"><div className="wrap">
    <Gallery first={gallery} t={t} l={l} leave={()=>{location.hash="";G(0)}}/>
  </div></div>;
  return <Landing seo={tracking} renderBands={renderBands} resume={(path,a)=>resume(path,a,tracking.version)} t={t} l={l} start={"/"+locale+"/tests/explore/mental-age/take"}/>;
}
function Session({ locale, tracking, initialAnswers }) {
  const router = useRouter();
  const [n, N] = useState(0),
    [a, A] = useState([]);
  const l = langs.indexOf(locale);
  const t = (x) => x.split("|")[l],
    title = t("心理年龄测试|心理年齡測驗|Mental Age Test");
  const [resumed, setResumed] = useState(false);
  const { selectAndAdvance, goPrevious, goNext, isTransitioning } = useAutoAdvanceFlow({
    currentIndex: n,
    total: qs.length,
    onMove: N,
    onLast: () => N(qs.length),
    lockDuringTransition: true,
  });
  useLayoutEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const answers = initialAnswers ?? consumeInlineAnswers(tracking.version);
      setResumed(true);
      if (answers.length) {
        A(answers);
        N(answers.length);
      }
    });
    return () => { active = false; };
  }, [initialAnswers, tracking.version]);
  const started = useRef(false),
    done = useRef(false);
  const { slug, version } = tracking;
  useEffect(() => {
    const payload = {
      ...questionnaireTrackingPayload(tracking, locale === "en" ? "en" : "zh"),
      locale,
    };
    if (!started.current) {
      started.current = true;
      recordEntertainmentActivity(slug, version, locale, "start");
      trackEvent("start_test", payload);
    }
    if (n === 30 && !done.current) {
      done.current = true;
      recordEntertainmentActivity(slug, version, locale, "complete");
      recordEntertainmentActivity(slug, version, locale, "result_view");
      trackEvent("complete_test", payload);
      trackEvent("view_result", payload);
    }
    window.scrollTo(0, 0);
    document.querySelector("#question")?.focus({ preventScroll: true });
  }, [n, locale, slug, version, tracking]);
  function reset(v) {
    if (v < 0) {
      router.push("/" + locale + "/tests/explore/mental-age");
      return;
    }
    started.current = false;
    done.current = false;
    N(0);
    A([]);
  }
  function choose(code) {
    A(previous => {
      const next = previous.slice();
      next[n] = code;
      return next;
    });
  }

  return n === 30 ? (
    <div className="fm-mental122" data-stage="result">
      <div className="wrap studio">
        <Result
          seo={tracking}
          l={l}
          t={t}
          a={a}
          reset={reset}
          share={(method) =>
            recordEntertainmentActivity(
              slug,
              version,
              locale,
              "share",
              "single",
              method,
            )
          }
        />
      </div>
    </div>
  ) : (
    <QuestionnaireTakeSession
      title={title}
      minutes={4}
      locale={locale === "en" ? "en" : "zh"}
      landing={`/${locale}/tests/explore/mental-age`}
      autoStart={false}
      autoAdvance={false}
    >
      <section data-stage="answer" data-questionnaire-slug={slug}>
        {!resumed && <p id="continue" className="mental122-resuming" role="status">
          {t("正在接续作答…|正在接續作答…|Resuming your test…")}
        </p>}
        <div className={sessionStyles.progress}>
          <div className={s.progressMeta}>
            <p>{t(`第 ${n+1} 题 / 共 30 题|第 ${n+1} 題 / 共 30 題|Question ${n+1} of 30`)}</p>
            <span className={s.percent}>{Math.round(a.length / 30 * 100)}%</span>
          </div>
          <progress aria-label={t("已作答题数|已作答題數|Questions answered")} max={30} value={a.length} />
        </div>
        <h2 key={n} tabIndex={-1} id="question">{qs[n][l]}</h2>
        <div className="mental122-scale" data-question-id={"MAC_" + String(n + 1).padStart(2, "0")}>
          <V2LikertScale
            key={n}
            questionId={"MAC_" + String(n + 1).padStart(2, "0")}
            labelledBy="question"
            appearance="cards"
            positiveEnd="last"
            options={scaleOptions(l)}
            value={a[n]}
            disabled={!resumed || isTransitioning}
            onChange={code => selectAndAdvance(() => choose(code))}
          />
        </div>
        <div className={sessionStyles.actions}>
          <button type="button" disabled={n === 0 || isTransitioning} onClick={goPrevious}>
            {t("上一题|上一題|Back")}
          </button>
          <button type="button" data-questionnaire-next disabled={a[n] === undefined || isTransitioning} onClick={n === 29 ? () => N(30) : goNext}>
            {n === 29 ? t("查看完整结果|查看完整結果|See full result") : t("下一题|下一題|Next")}
          </button>
        </div>
      </section>
    </QuestionnaireTakeSession>
  );
}
