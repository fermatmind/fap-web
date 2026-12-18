"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { AnswerReadings } from "./AnswerReadings";
import { InlineStart, consumeInlineAnswers, continueInline, scaleOptions } from "./InlineStart";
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
import { meta, mentalMethod, languages as langs } from "./metadata";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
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
function JumpLinks({ t }) {
  const [expanded, setExpanded] = useState(true);
  const items = [
    ["benefits", "免费结果|免費結果|Free results"],
    ["meaning", "测什么|測什麼|What it measures"],
    ["scoring", "怎么算分|怎麼計分|Scoring"],
    ["bands", "动物图鉴|動物圖鑑|Age chart"],
    ["gapread", "年龄差|年齡差|Age gap"],
    ["guess", "好友互猜|好友互猜|Guessing game"],
    ["alternatives", "测评对比|測驗比較|Compare tests"],
    ["questions", "常见问题|常見問題|FAQ"],
  ];
  const label = t("本页导览|本頁導覽|On this page");
  return <div className="jumpBar">
    <button type="button" aria-expanded={expanded} aria-controls="section-links" onClick={() => setExpanded(!expanded)}>
      {label} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
    </button>
    <nav id="section-links" aria-label={label} className="jumpLinks">
    {items.map(([id, label]) => <a key={id} href={"#" + id}>{t(label)}</a>)}
    </nav>
  </div>;
}

function guidePath(l, guide) {
  if (guide === undefined) return entry(l).replace("https://fermatmind.com","") + "/results/understanding-your-playful-age";
  return guide ? new URL(guide).pathname : undefined;
}
function ScoringExample({ l, t, guide }) {
  const { t: pace, u: other, age } = score(Array(30).fill("2"));
  return <section className="width demoScore" id="scoring" aria-labelledby="questionnaire-method">
    <div>
      <h2 id="questionnaire-method">{t("心理年龄怎么算？从 60 分到 40 岁|心理年齡怎麼算？從 60 分到 40 歲|How does a score of 60 become age 40?")}</h2>
      <p>{t("假设 30 题全选中立，每题得 2 分。12 道节奏题合计 24 分，另外 18 题合计 36 分。|假設 30 題都選中立，每題得 2 分。12 道節奏題合計 24 分，另外 18 題合計 36 分。|Pick neutral on all 30 questions and you get 2 points each. That’s 24 for the 12 pace questions and 36 for the other 18.")}</p>
      <div className="weighted">
        <strong>({pace} × 33 + {other} × 28) ÷ 30 = 60</strong>
        <div aria-hidden="true" className="scoreLine" />
        <div className="scoreLabels"><span>0</span><b>60 → {age}{t(" 岁| 歲| years")}</b><span>120</span></div>
      </div>
      <p>{mentalMethod[langs[l]]}</p>
      {guide !== null && <a className="readMore" href={guidePath(l, guide)}>{t("查看完整计分与读分指南|查看完整計分與結果說明|See the scoring and results guide")} →</a>}
    </div>
    <figure><Picture age={age} l={l} /><figcaption>{t("全选中立|全選中立|All neutral")} · {info(age,l)[0]}</figcaption></figure>
  </section>;
}

function GuessExample({ l, t }) {
  return <section className="width demoGuess" id="guess">
    <div>
      <h2>{t("先别晒答案，让朋友猜猜你几岁|先別公布答案，讓朋友猜你幾歲|Can your friends guess your mental age?")}</h2>
      <p>{t("在网页上就能玩，不用下载 App，也不用短视频滤镜。试着问一句：“你猜我几岁？猜中了我请奶茶。”|直接在網頁玩這個測年齡遊戲，不用下載 App，也不用找濾鏡。丟一句給朋友：「猜我幾歲？猜對請你喝飲料！」|Play this mental age guessing game with friends right in your browser. No app or video filter needed. Try asking, “How old do you think I got? Closest guess picks our next movie.”")}</p>
      <ol>{[
        "答完 30 题，挑一句最像你的配文。|答完 30 題，挑一句最像你的配文。|Finish the quiz and pick your favorite caption.",
        "保存问号卡发到群里，每人猜一个数。|把問號卡傳到群組，請大家各猜一個數字。|Save the mystery card and send it to the group chat.",
        "等大家猜完，晒出你的专属动物结果卡。|等大家猜完，秀出你的專屬動物結果卡。|Once everyone guesses, reveal your animal card.",
      ].map((line,i)=><li key={i}><b>{i+1}</b>{t(line)}</li>)}</ol>
      <p>{t("两张卡都不显示实际年龄和年龄差。|兩張卡都不會顯示實際年齡與年齡差。|Both cards keep your real age and age gap private.")}</p>
    </div>
    <div className="demoPair">{[true,false].map(mask=><figure key={String(mask)}><Picture age={58} l={l} mask={mask} /><figcaption>{mask?t("先发问号卡|先傳問號卡|Send first"):t("再揭晓答案|再公布答案|Reveal later")}</figcaption></figure>)}</div>
  </section>;
}

function recommendation(seo, href) {
  return !seo?.recommendations || seo.recommendations.includes(href) ? href : undefined;
}
function Guide({ l, t, seo, renderBands }) {
  const themes = [
    [
      "01 · 02",
      "周末怎么过？|週末怎麼過？|Planning ahead",
      "周六睡醒再决定去哪，还是前一晚就排好顺序？|週六睡醒再想去哪，還是週五晚上就排好行程？|Decide on Saturday morning or map out your weekend on Friday night?",
    ],
    [
      "03 · 06",
      "点单时的好奇心|點餐時的好奇心|Trying new things",
      "菜单上多了一道陌生小吃，你想试一口，还是照旧点最爱？|菜單多了一道沒吃過的小點，你會嚐鮮，還是照舊點最愛的？|A new snack appears on the menu. Try a bite or stick with a favorite?",
    ],
    [
      "08 · 10",
      "聚会的节奏|聚會的步調|Social rhythm",
      "比起一群人热闹到深夜，你会更享受有散场时间的小聚吗？|比起一群人熱鬧到半夜，你更喜歡約好幾點回家的小聚嗎？|Do you prefer a lively group or a quiet conversation with a clear end time?",
    ],
    [
      "19 · 20",
      "日常里的变化|日常裡的變化|Small changes",
      "一周里最期待的，是偶尔换个花样，还是每周都来的小仪式？|一週裡最期待的，是偶爾換個花樣，還是每週固定的小儀式？|Do you look forward to a small surprise or a weekly ritual you can count on?",
    ],
  ];
  const bands = [
    [
      8,
      "1–18",
      "童心探索|童心探索|Playful explorer",
      "看见纸箱，先想它能飞多远。好奇心一来，晚饭前也够去趟月球。|看到紙箱，先想它能飛多遠。好奇心一來，晚餐前也夠去趟月球。|A cardboard box becomes a spaceship. You’ll be back by dinner.",
    ],
    [
      22,
      "19–29",
      "尝鲜热忱|嚐鮮熱情|One more round",
      "说好只玩最后一局，朋友一招手，又想试试新关卡。|說好只玩最後一局，朋友一揪，又想挑戰新關卡。|You promised yourself one last game. Then a friend unlocked a new level.",
    ],
    [
      30,
      "30–49",
      "稳健平衡|自在平衡|Finding balance",
      "一边享受奶茶，一边惦记养生。计划里也给喜欢的事留个位子。|一邊喝珍奶，一邊還記得養生。排好行程也要留點空檔給自己。|You have a plan for the day, and it includes a stop for bubble tea.",
    ],
    [
      58,
      "50–74",
      "松弛自在|放鬆自在|Comfort first",
      "很想见朋友，也想准时躺回沙滩椅。知道几点回家，反而玩得更尽兴。|想見朋友，也想準時躺回沙灘椅。知道幾點回家，反而玩得更盡興。|You’re happy to go out. Knowing when you’ll be back makes the outing even better.",
    ],
    [
      122,
      "75–122",
      "老灵魂的乐趣|老靈魂的樂趣|Old soul",
      "热闹看够了，最惦记的还是自己种的胡萝卜。再忙也得去菜地转一圈。|熱鬧看夠了，最掛心的還是自己種的紅蘿蔔。再忙也要去菜園走走。|You’ve seen the sights. Now you want to get home and check on your carrots.",
    ],
  ];
  const gaps = [
    [
      "23",
      "偏年轻|比較年輕|Younger mental age",
      "比实际年龄小 7 岁。看看你是不是常选「先试试」：比如愿意绕路尝鲜，也能享受没有安排的下午。爱玩和做事可靠完全可以同时存在。|比實際年齡小 7 歲。你是不是常選「先試試看」？比方說願意繞路嚐鮮，也享受沒有安排的下午。愛玩和做事可靠完全能並存。|Seven years younger. Love unplanned afternoons? You can enjoy surprises and still keep your promises.",
    ],
    [
      "30",
      "刚好同岁|剛好同歲|Same age",
      "两个数字碰巧相同。你可能旅行前做足攻略，却从不安排周末。差一两岁也不必细究，测试没有拿你和同龄人排名。|兩個數字剛好相同。你可能出遊前做足功課，週末卻從不排行程。差一兩歲也不用太在意，測驗沒有把你和同齡人排名。|A match. You might plan every trip but leave Sundays open. This isn’t a comparison with your peers.",
    ],
    [
      "42",
      "偏年长|比較年長|Older mental age",
      "比实际年龄大 12 岁。也许你很珍惜熟悉的地方，喜欢把聚会时间说定。朋友笑你“灵魂年龄”大？也许你只是想早点回家。|比實際年齡大 12 歲。也許你偏愛熟悉的地方，聚會前喜歡先約好時間。朋友笑你「靈魂年齡」大？也許你只是想早點回家。|Twelve years older. An “old soul” might love familiar places and an early night. That says nothing about intelligence.",
    ],
  ];
  const other = [
    [
      "",
      "心理年龄测试|心理年齡測驗|Mental age",
      "日常偏好和生活节奏|生活偏好與步調|Daily preferences",
      30,
      4,
      "想知道心里几岁，拿动物卡和朋友互猜|想知道心裡幾歲，拿動物圖卡跟朋友互猜|Get an animal card and trade guesses with friends.",
    ],
    [
      "eq-test-emotional-intelligence-assessment",
      "情商测试 EQ|情緒智力測驗 EQ|Emotional intelligence",
      "情绪觉察、调节与回应|情緒覺察、調節與回應|Emotional awareness and responses",
      60,
      10,
      "想回顾分歧中自己怎么听、怎么表达|想回顧意見不合時自己怎麼聽、怎麼說|Reflect on how you handle disagreements.",
    ],
    [
      "iq-test-intelligence-quotient-assessment",
      "智商测试 IQ|智力測驗 IQ|IQ test",
      "图形规律与抽象推理|圖形規律與抽象推理|Patterns and abstract reasoning",
      52,
      30,
      "想挑战空间想象、逻辑和工作记忆题|想挑戰空間想像、邏輯和工作記憶題|Try visual puzzles and working memory tasks.",
    ],
    [
      "explore/seven-sins-virtues-test",
      "七宗罪与七美德|七宗罪與七美德|Seven sins and virtues",
      "七组罪与德的反差|七組罪與美德的反差|Seven contrasting pairs",
      28,
      "4–5",
      "想看近四周哪些相反倾向同时出现|想看近四週哪些相反傾向同時出現|See which contrasting tendencies coexist.",
    ],
    [
      "big-five-personality-test-ocean-model",
      "大五人格|五大人格|Big Five",
      "五项连续人格特质|五項連續人格特質|Five personality traits",
      90,
      11,
      "想从开放性、尽责性等角度读懂行为习惯|想從開放性、盡責性等角度了解行為習慣|Explore traits like openness and conscientiousness.",
    ],
  ];
  return (
    <div className="guide">
      <section className="width meaning" id="meaning">
        <div>
          <h2>
            {t(
              "什么是心理年龄？这 30 道题主要看哪些习惯？|什麼是心理年齡？這 30 道題主要看哪些習慣？|How Old Am I Mentally? What This 30-Question Test Measures",
            )}
          </h2>
          <p>
            {t(
              "你说的“精神年龄”或“内心年龄”，在这里指的是日常偏好换来的趣味岁数。这份心理年龄测算看你爱尝鲜还是爱照旧、喜欢即兴还是提前安排。出生日期不计分。|你說的「精神年齡」或「內心年齡」，在這裡是把日常偏好換算成的趣味歲數。你愛嚐鮮還是習慣點老樣子？週末隨興過，還是先排好行程？生日不影響分數。|“How old is my mind?” In this playful psychological age quiz, you check your mental age by choosing what feels natural to you. Would you try a new dish or order your usual? Your answers shape the age on your animal card. Your birthday has no effect.",
            )}
          </p>
          <p>
            {t(
              "每题从“非常不同意”到“非常同意”选五档之一。同意临时决定会把数字往下带，同意提前安排会往上带。30 题一起计分，下面四个话题只是读题线索，不单独打分。|每題從「非常不同意」到「非常同意」選一個答案，共五級。同意臨時決定會讓數字偏小，同意事先安排會讓數字偏大。30 題一起計分，四個主題不會分開評分。|Choose one of five responses from strongly disagree to strongly agree. Agreeing that you like spontaneous weekends nudges the score down. Agreeing that you plan ahead nudges it up. These four themes help you read the questions. You get one result across all 30 answers.",
            )}
          </p>
        </div>
        <div className="themes">
          {themes.map(([n, h, p]) => (
            <article key={n}>
              <b>Q{n.replace(" · ", " · Q")}</b>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </article>
          ))}
        </div>
      </section>
      <ScoringExample l={l} t={t} guide={seo?.guide} />
      <section className="width bands" id="bands">
        {renderBands?.(bands.map(([n, r, h, p]) => ({
          id: "age-" + n, name: r + t(" 岁| 歲|") + t(h), detail: t(p),
        })))}
        <h2>
          {t(
            "1–122 岁心理年龄分段图鉴：不同阶段是什么状态？|1–122 歲心理年齡分段圖鑑：不同階段是什麼狀態？|Mental Age Chart: Explore the 5 Stages from Age 1 to 122",
          )}
        </h2>
        <p>
          {t(
            "挑一个熟悉的场景，点开同龄卡看看。五组是为了方便逛图鉴，分界线不代表心理发展阶段，也没有规定某个岁数的人应该怎么生活。|挑個有共鳴的場景，點開那一歲的圖卡看看。分成五組是為了方便瀏覽，分界線不代表心理發展階段，也沒規定幾歲該怎麼生活。|Tap a scene to see its card. These are browsing categories, not developmental stages.",
          )}
        </p>
        <table>
          <thead>
            <tr>
              {[
                "年龄段|年齡區間|Age range",
                "代表图卡|代表圖卡|Featured card",
                "生活写照|生活寫照|A moment in the day",
              ].map((v) => (
                <th key={v}>{t(v)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bands.map(([n, r, h, p]) => (
              <tr key={n} id={renderBands ? "result-age-" + n : undefined}>
                <th scope="row">
                  {r}
                  {t(" 岁| 歲|")}
                  <small>{t(h)}</small>
                </th>
                <td>
                  <a href={"#age" + n}>
                    <Image
                      unoptimized
                      width="68"
                      height="68"
                      src={art[n][0]}
                      alt=""
                    />
                    {n}
                    {t(" 岁| 歲|")} · {info(n, l)[0]}
                  </a>
                </td>
                <td>{t(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a className="atlas" href="#cards1">
          {t(
            "浏览全部 122 张动物卡|瀏覽全部 122 張動物圖卡|Explore all 122 cards",
          )}{" "}
          <Icon name="arrow" />
        </a>
      </section>
      <section className="width gapread" id="gapread">
        <h2>
          {t(
            "心理年龄比实际年龄大、小或差不多，分别意味着什么？|心理年齡比實際年齡大、小或差不多，分別代表什麼？|Mental Age vs. Real Age: What Your Age Gap Actually Means",
          )}
        </h2>
        <p>
          {t(
            "“主观年龄”是你感觉自己几岁。动物卡上的岁数来自答题，两者可能不同。用卡片年龄减去实际年龄，就是这里的心理年龄差。假设你今年 30 岁：|「主觀年齡」是你覺得自己幾歲。圖卡上的歲數來自作答，兩者可能不同。用圖卡年齡減去實際年齡，就是這裡的心理年齡差。假設你今年 30 歲：|Your subjective age is how old you feel. Your card reflects your answers, so the two can differ. To find your mental age gap, subtract your chronological age from the age on the card. Here’s how that works if you’re 30.",
          )}
        </p>
        <div className="trio">
          {gaps.map(([n, h, p]) => (
            <article key={n}>
              <b>
                {n}
                {t(" 岁| 歲| years")}
              </b>
              <h3>{t(h)}</h3>
              <p>{t(p)}</p>
            </article>
          ))}
        </div>
        <p>
          {t(
            "没有更好的岁数。等忙季结束或换个生活环境，再看看哪些答案变了，往往比盯着相差的数字更有意思。|沒有比較好的歲數。等忙季結束或換個生活環境，再看看哪些回答變了，通常比盯著相差的數字更有意思。|There’s no ideal age. Try again after a busy season and see which answers change.",
          )}
        </p>
      </section>

      <GuessExample l={l} t={t} />
      <section className="width alternatives" id="alternatives">
        <h2>
          {t(
            "心理年龄、心智年龄、情商和智商有什么区别？|心理年齡、心智年齡、情商與智商有什麼差別？|Mental Age vs. Emotional Maturity & IQ: Which Test Should You Take?",
          )}
        </h2>
        <p>
          {t(
            "1912 年，斯特恩提出用儿童的心智年龄与实际年龄之比来表示智力发展水平，后来常写作 IQ＝心智年龄 ÷ 实际年龄 × 100。成年人的推理能力不会随岁数成比例增长，不能把这里的动物卡数字代入这个公式。|1912 年，史登提出以兒童的心智年齡和實際年齡的比值呈現智力發展程度，後來常寫成 IQ＝心智年齡 ÷ 實際年齡 × 100。成人的推理能力不會隨年齡等比例成長，不能把這張圖卡上的歲數代入公式。|In 1912, William Stern proposed comparing a child’s mental age with their chronological age. The historical IQ formula became mental age divided by chronological age, multiplied by 100. An IQ-based mental age calculator uses a different approach from this quiz. Don’t put your card’s age into that formula.",
          )}{" "}
          <a href="https://assets.cambridge.org/97811084/93345/excerpt/9781108493345_excerpt.pdf#page=7">
            {t("公式背景|公式背景|Historical context")}
          </a>
        </p>
        <p>
          {t(
            "想知道自己在过去四周里怎么处理日常问题？试试|想回顧過去四週處理日常問題的習慣？可以做|Unlike timed brain age games, this quiz asks about habits. It doesn’t measure intellectual age. To reflect on your behavior over the past four weeks, try the ",
          )}
          <a href={recommendation(seo, site(l) + "/tests/explore/maturity-test")}>
            {t("成熟度测试|成熟度測試|Maturity Test")} ↗
          </a>
          {t(
            "（24 题，约 6 分钟）。想了解自己如何察觉和表达情绪，可以选下方的情商测试。|（24 題，約 6 分鐘）。想了解自己如何覺察與表達情緒，可以選下方的情商測驗。| (24 questions, about 6 minutes). The EQ test below explores how you respond to feelings without assigning an emotional age.",
          )}
        </p>
        <table>
          <thead>
            <tr>
              {[
                "测评|測驗|Test",
                "主要看什么|主要看什麼|Focus",
                "题量与用时|題數與時間|Items and time",
                "适合现在的你|適合現在的你|Choose this if you want to…",
              ].map((v) => (
                <th key={v}>{t(v)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {other.map(([slug, h, f, n, m, d]) => (
              <tr key={n}>
                <th scope="row">
                  {slug ? (
                    <a href={recommendation(seo, site(l) + "/tests/" + slug)}>{t(h)} ↗</a>
                  ) : (
                    t(h)
                  )}
                </th>
                <td>{t(f)}</td>
                <td>
                  {n}
                  {t(" 题 · 约 | 題 · 約 | items · ~")}
                  {m}
                  {t(" 分钟| 分鐘| min")}
                </td>
                <td>{t(d)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
function Landing({ t, l, start, renderMaster, resume, seo, renderBands }) {
  const [inline, setInline] = useState([]);
  function continueStarted(event) {
    if (!inline.length || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (resume(start, inline)) event.preventDefault();
  }
  const [example, E] = useState(58),
    [secret, hide] = useState(false),
    [sticky, stick] = useState(false);
  const year = t("岁|歲|"),
    cta = t("免费开始测试|開始免費測驗|Start free test");
  const headline = t("免费心理年龄测试|免費心理年齡測驗|Free Mental Age Test");
  const suffix = t("（30 题经典版）|（30 題經典版）| (30 Questions)");
  const questions = [
    [
      "心理年龄是怎么算的？|心理年齡怎麼算？|How is my mental age calculated?",
      "30 题都计分，每题 0–4 分。题目方向不同，同选“非常同意”，第 1 题临时决定周末活动得 0 分，第 2 题提前排好行程得 4 分。12 道节奏题的小计乘 33，另 18 题的小计乘 28，相加后除以 30，再把 0–120 分分段换算为 1–122 岁。比如全选中立，每题 2 分，(24 × 33 + 36 × 28) ÷ 30 = 60，对应 40 岁。|30 題都計分，每題 0–4 分。題目方向不同，同樣選「非常同意」，第 1 題臨時決定週末活動得 0 分，第 2 題事先排好行程得 4 分。12 道節奏題的小計乘以 33，另 18 題的小計乘以 28，加總後除以 30，再將 0–120 分分段換算為 1–122 歲。例如全選中立，每題 2 分，(24 × 33 + 36 × 28) ÷ 30 = 60，對應 40 歲。|All 30 answers count. Each scores 0–4, and the direction depends on the question. Strongly agreeing with spontaneous weekend plans scores 0 on question 1. Strongly agreeing with planning your day scores 4 on question 2. Multiply the 12 pace items’ subtotal by 33 and the other 18 items’ subtotal by 28. Add them and divide by 30. A sliding scale maps 0–120 points to ages 1–122. All neutral answers give (24 × 33 + 36 × 28) ÷ 30 = 60 points, or age 40.",
    ],
    [
      "实际年龄一定要填吗？|一定要填實際年齡嗎？|Do I have to enter my real age?",
      "不用填。答完就能看完整结果、查看哪些选择影响了分数，也能保存动物卡。想比较时，再在结果页输入实际年龄。比如测出 40 岁，填 35 岁就显示大 5 岁，填 45 岁则显示小 5 岁。比较只在本页进行，点“清空”即可移除。导出的图卡和配文会隐藏实际年龄与年龄差，直接截屏前记得先清空。|不用填。答完就能看完整結果、查看哪些選擇影響了分數，也能儲存動物圖卡。想比較時，再到結果頁填寫實際年齡。假如測出 40 歲，填 35 歲會顯示大 5 歲，填 45 歲則顯示小 5 歲。年齡差只在本頁計算，按「清空」即可移除。匯出的圖卡和貼文會隱藏實際年齡與年齡差，直接截圖前記得先清空。|No. You can see your full result, review the choices that influenced it and save your card without entering your age. For an optional comparison, enter your real age on the results page. A result of 40 is 5 years older than 35 or 5 years younger than 45. The comparison stays on this page. Saved cards and captions omit both figures. Tap “Clear” before taking a screenshot if you want to keep them private.",
    ],
    [
      "心理年龄越高就越成熟吗？|心理年齡越高就越成熟嗎？|Does a higher mental age mean I’m more mature?",
      "不能这样判断。比如两个人约好周末出游，你提前一周订票，朋友喜欢当天再决定去哪儿。提前安排会让这道题的得分偏高，却看不出谁更守信。想想上次计划临时有变时，你们有没有及时通知对方、一起商量替代方案。要了解自己如何处理分歧，这些具体行为比卡片上的岁数更有参考价值。|不能這樣判斷。比方說，兩個人約好週末出遊，你習慣提前一週訂票，朋友喜歡當天再決定去哪裡。事先安排會讓這一題的分數偏高，卻看不出誰比較守信用。回想上次行程臨時有變，你們有沒有及早告知對方、一起討論替代方案？想了解自己怎麼處理意見分歧，這些行動比圖卡上的歲數更有參考價值。|No. Suppose you book tickets a week ahead and your friend likes to pick a destination on the day. Planning ahead can raise your score, but it tells you little about who keeps a promise. Think about the last time a trip fell through. Did you let each other know promptly and work out another plan? Those actions tell you more about how you handle a disagreement than the number on your card.",
    ],
    [
      "心理年龄和心智年龄、智商有什么区别？|心理年齡測驗和心智年齡測驗有什麼差別？|What is the difference between mental age and IQ?",
      "看题目在问什么。这里的心理年龄来自生活偏好，比如你喜欢尝新还是点熟悉的菜。早期智力测验用“心智年龄”描述儿童完成认知任务的表现相当于哪个年龄段的平均水平。现代 IQ 测验通常与同龄人的表现比较。即使你今年 20 岁、图卡显示 40 岁，也不能据此算出 IQ 为 200。想体验图形推理，可选上表的智商测试。|先看題目在問什麼。這裡的心理年齡來自生活偏好，例如你愛嘗鮮還是習慣點熟悉的菜。早期智力測驗用「心智年齡」描述兒童完成認知任務的表現相當於哪個年齡層的平均水準。現代 IQ 測驗通常會與同齡者比較。即使你今年 20 歲、圖卡顯示 40 歲，也不能據此算出 IQ 為 200。想試試圖形推理，可選上表的智力測驗。|This quiz asks about preferences, like trying a new dish or ordering a favorite. In early intelligence testing, “mental age” described the age at which a child’s performance on cognitive tasks would be typical. Modern IQ tests generally compare performance with that of people the same age. If you’re 20 and your card says 40, that doesn’t give you an IQ of 200. For a visual reasoning challenge, try the IQ test above.",
    ],
    [
      "心理年龄会随时间改变吗？|心理年齡會隨時間改變嗎？|Can my mental age change over time?",
      "可能会。过生日、隔几个月再测或改填实际年龄，都不会自动改变结果。同一版本里，30 个答案完全相同，测出的岁数就相同。换了工作后，你可能开始习惯提前安排一天，也可能更想把周末留给临时起意。重测时可以对照这几题。即使改了一两个答案，分段换算后也可能仍是同一岁。|有可能。過生日、隔幾個月再測，或改填實際年齡，都不會自動改變結果。同一版本裡，30 個答案完全相同，測出的歲數就一樣。換工作後，你可能開始習慣事先安排行程，也可能更想讓週末保有彈性。重測時可以對照這幾題。即使改了一兩個答案，分段換算後也可能仍是同一歲。|It can change if your answers change. A birthday, the time between attempts or a different real age in the comparison box won’t change your score. Identical answers give the same result on this version. After starting a new job, you might plan weekdays more carefully and leave weekends open. Compare those answers when you retake the quiz. Small score changes can still round to the same age.",
    ],
    [
      "心理年龄测试准吗？能判断心理健康吗？|心理年齡測驗準嗎？能判斷心理健康嗎？|Is this mental age test accurate? Can it assess mental health?",
      "这份趣味测试没有经过心理测量学验证，不能判断心理健康，也不能精确测出你内心几岁。比如测出 58 岁，只表示这组答案按本测规则对应 58 岁，不能据此推断认知衰退或情绪问题。青少年和成年人可以用答题明细回顾生活习惯。若关心儿童发育或持续困扰自己的情绪问题，请咨询相应的专业人员。|這份趣味測驗未經心理計量驗證，無法判斷心理健康，也無法精確測出你心裡幾歲。假如測出 58 歲，只表示這組答案依照本測驗的規則對應到 58 歲，不能據此推斷認知退化或情緒問題。青少年和成人可以透過作答明細回顧生活習慣。若擔心孩子的發展，或有持續困擾自己的情緒問題，請諮詢相關專業人員。|This quiz hasn’t been validated as a psychological assessment. It can’t pinpoint your inner age or assess mental health. A result of 58 means your answers mapped to 58 under this quiz’s rules. It tells you nothing about cognitive decline or a mental health condition. Teens and adults can use the answer breakdown to reflect on habits. For concerns about a child’s development or persistent emotional distress, speak with a qualified professional.",
    ],
    [
      "和朋友测出同一种动物，怎么猜年龄？|和朋友測出同一種動物，怎麼猜年齡？|How do we guess if we got the same animal?",
      "同一种动物会出现在不同年龄，光看角色猜不出准确岁数。两个人可以先各自测完，在结果页点“让朋友猜”，再点“保存猜龄卡”，只把问号卡发到群里。等双方都报出数字，再点“揭晓答案”，保存并发出答案卡。比一比谁猜得更接近。全程在网页上就能玩，不用下载 App，也不用短视频滤镜。|同一種動物會出現在不同年齡，光看角色猜不出確切歲數。兩個人可以先各自測完，在結果頁按「讓朋友猜」，再按「儲存猜齡卡」，只把問號卡傳到群組。等雙方都猜好數字，再按「公布答案」，儲存並傳出答案卡，比比看誰猜得比較接近。直接在網頁上就能玩，不用下載 App，也不需要短影音濾鏡。|The same animal appears at several ages, so the character alone won’t give the answer away. Each of you can tap “Let friends guess” and then “Save guessing card” on the results page. Send only the mystery cards to your group chat. Once both guesses are in, tap “Reveal”, save the answer cards and share them. Whoever guessed closer wins. You can play in your browser without an app or video filter.",
    ],
    [
      "保存高清图片要收费吗？|儲存高畫質圖卡要付費嗎？|Can I download my card for free?",
      "三种高清 PNG 都能免费下载，不用注册或留邮箱。发群聊可选方形（1080 × 1080），放进横向帖子可选横版（1200 × 630），发竖屏动态可选竖版（1080 × 1920）。先选尺寸，点“换一句”挑好喜欢的金句，再点“保存高清图”。想让朋友先猜，就切到问号卡再保存，避免提前发出答案。|三種高畫質 PNG 都能免費下載，不用註冊或留電子信箱。傳到群組可選方形（1080 × 1080），橫向貼文可選橫式（1200 × 630），限時動態可選直式（1080 × 1920）。先選尺寸，按「換一句」挑喜歡的句子，再按「儲存高畫質圖片」。想讓朋友先猜，記得切換成問號卡再儲存，才不會提早公布答案。|Yes. All three PNG sizes are free, with no account or email required. Choose Square (1080 × 1080) for a group chat, Wide (1200 × 630) for a landscape post or Story (1080 × 1920) for a vertical story. Tap “New line” to cycle through three captions, then “Save image”. If friends are still guessing, switch to the mystery card before saving so you don’t spoil the answer.",
    ],
  ].map((r) => r.map(t));
  useEffect(() => {
    const listen = () => stick(scrollY > 650);
    listen();
    window.addEventListener("scroll", listen);
    return () => {
      window.removeEventListener("scroll", listen);
    };
  }, [l]);
  const go = (
    <a className="go" href={start} onClick={continueStarted}>
      {inline.length ? t("继续答题|繼續作答|Continue test") : cta}
      <Icon name="arrow" />
    </a>
  );
  const list = [8, 30, 58, 122];
  const fact = t(
    "免费心理年龄测试（30 题经典版）约需 4 分钟。每道日常偏好题都有 5 个选项。免注册，不用留邮箱，答完立即免费看 1–122 岁的趣味心理年龄、答题解读和专属动物卡。实际年龄选填，想比较时再填，不填也能保存完整结果。|免費心理年齡測驗（30 題經典版）約需 4 分鐘。每道生活偏好題都有 5 個選項。免註冊，不用留電子信箱，答完就能免費查看 1–122 歲的趣味心理年齡、作答解讀與專屬動物圖卡。實際年齡選填，想比較時再填，留白也能儲存完整結果。|This free mental age quiz takes about four minutes. Each of the 30 questions gives you five choices about everyday life. You’ll get an age from 1 to 122, an explanation based on your choices and a matching animal card. Get instant results with no sign-up or email required. Enter your real age only if you want to see the difference.",
  );
  const attributes = { id: "take-test", className: "launch", "data-mental-age-classic-public": true };
  const slots = {
    schema: (<>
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
    </>),
    hero: (<>
      <header className="sky">
        <div className="width intro">
          <div className="lead">
            <h1>{headline}</h1>
            <div className="agePrompt">
              {t("你心里住着|你心裡住著|How old do you ")}
              <em>{t("几岁|幾歲|feel")}</em>
              {t("的自己？|的自己？| inside?")}
            </div>
            <p>
              {t("从周末怎么过到点菜选什么，用 30 道日常小题，测出你的趣味心理年龄。|從週末怎麼過到點餐選什麼，回答 30 道生活小題，看看你的心理年齡。|Answer 30 questions about your everyday choices. ")}
              <strong>{t("1–122 岁|1–122 歲|Every age from 1 to 122")}</strong>
              {t("，每岁都有专属动物卡。还能藏起答案，让朋友猜猜你几岁。|，每歲都有專屬動物圖卡。還能把答案藏起來，讓朋友猜你幾歲。| has its own free animal card. Hide your result and let friends guess.")}
            </p>
            <div className="heroLinks">
              <a className="go" href={start} onClick={continueStarted}>
                {inline.length ? t("继续答题|繼續作答|Continue test") : t("免费开始 30 题测试|免費開始 30 題測驗|Start free test")}
                <Icon name="arrow" />
              </a>
              <a className="heroGallery" href="#cards1">
                {t("查看动物卡图鉴|查看動物圖鑑|See all 122 cards")} <Icon name="arrow" />
              </a>
            </div>
            <div className="trust">
              {t("结果与图卡免费/约 4 分钟/免注册/年龄选填|結果與圖卡免費/約 4 分鐘/免註冊/年齡選填|Free results/4 min/No sign-up/Age optional")
                .split("/").map(label => <span key={label}>{label}</span>)}
            </div>
          </div>
          <div className="deck">
            <div className="paper">
              <span className="glint">✦</span>
              <div className="face" key={example + "-" + secret}>
                <Picture age={example} l={l} mask={secret} />
              </div>
            </div>
            <div className="switch">
              <span>{t("样张|範例|Sample")}</span>
              {list.map((n) => (
                <button
                  key={n}
                  disabled={secret}
                  aria-pressed={!secret && n === example}
                  onClick={() => E(n)}
                >
                  {n}
                  {year}
                </button>
              ))}
            </div>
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
          </div>
        </div>
      </header>
    </>),
    start: (<>
      <InlineStart l={l} t={t} start={start} answers={inline} setAnswers={setInline} resume={resume} />
    </>),
    contents: (<>
      <JumpLinks t={t} />
    </>),
    sections: (<>
      <section className="width benefits" id="benefits">
        <h2>
          {t(
            "答完后，你会免费看到什么？|做完測驗，免費看見哪些結果？|What do you get for free?",
          )}
        </h2>
        <p>{fact}</p>
        <div className="features">
          {[
            [
              22,
              "看看哪一题最像你|看看哪一題最像你|See what tipped the scale",
              "是周末说走就走，还是习惯先排好行程？结果页会标出你的具体选择和计分方向。|週末說走就走，還是習慣先排行程？結果頁會列出你的回答和計分方向。|Last-minute plans or a familiar routine? See which answers nudged your number up or down.",
            ],
            [
              30,
              "和实际年龄差几岁？|和實際年齡差幾歲？|Compare your ages",
              "选填实际年龄才会显示差几岁。不填也能看完整结果，年龄差只留在这页。|填了實際年齡才會顯示差幾歲。不填也能看完整結果，年齡差只留在這一頁。|Enter your real age after the quiz to see the gap. Skip it and still get your full result.",
            ],
            [
              8,
              "发张问号卡，等朋友猜|傳張問號卡，讓朋友猜|Make them guess",
              "三条配文随你换。先发问号卡，再用答案卡揭晓，看看谁最懂你。|三句配文任你換。先傳問號卡，再用答案卡公布結果，看看誰最懂你。|Pick a caption, share a mystery card, then reveal your age. Who got closest?",
            ],
          ].map(([n, x, y]) => (
            <article key={n}>
              <Image
                unoptimized
                width="160"
                height="160"
                src={art[n][0]}
                alt=""
              />
              <h3>{t(x)}</h3>
              <p>{t(y)}</p>
            </article>
          ))}
        </div>
        <a className="atlas" href="#cards1">
          {t(
            "浏览全部 122 张动物卡|瀏覽全部 122 張動物圖卡|Explore all 122 cards",
          )}{" "}
          <Icon name="arrow" />
        </a>
      </section>
      <Guide l={l} t={t} seo={seo} renderBands={renderBands} />
    </>),
    questions: (<>
      <section className={`questions ${iq.page}`} id="questions" aria-labelledby="mental-faq-title">
        <div className={iq.heading}>
          <span>{t("常见问题|常見問題|Frequently asked questions")}</span>
          <h2 id="mental-faq-title">{t("费马心理年龄测试常见问题|費馬心理年齡測驗常見問題|FermatMind Mental Age Test FAQ")}</h2>
        </div>
        <div className={iq.iqQuestions}>
          {questions.map(([x, y], i) => (
            <details key={x} open={i < 3}>
              <summary>{x}</summary>
              <p>{y}</p>
            </details>
          ))}
        </div>
      </section>
    </>),
    closing: (<>
      <section className="closing">
        <h2>
          {t(
            "你会拿到哪一张动物卡？|你會拿到哪一張動物卡？|Which animal card will you get?",
          )}
        </h2>
        <p>
          {t(
            "跟着第一感觉答完 30 题，再把年龄藏起来，看看哪个朋友最懂你。|跟著直覺答完 30 題，再把年齡藏起來，看看哪個朋友最懂你。|Go with your first instinct on 30 questions. Then hide your age and see who guesses it right.",
          )}
        </p>
        <a className="go" href={start} onClick={continueStarted}>
          {t(
            inline.length ? "继续答题|繼續作答|Continue test" : "免费开始 30 题测试|免費開始 30 題測驗|Start the free 30-question test",
          )}
          <Icon name="arrow" />
        </a>
        <div>
          {[
            t("免注册|免註冊|No sign-up"),
            t("约 4 分钟|約 4 分鐘|About 4 minutes"),
            t("高清图卡免费保存|免費儲存高畫質圖卡|Free HD downloads"),
          ].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>
      {sticky && (
        <div className="dock">
          <strong>{t("心理年龄测试|心理年齡測驗|Mental Age Test")}</strong>
          {go}
        </div>
      )}
    </>),
  };
  if (renderMaster) return renderMaster({ slots, attributes });
  return (
    <main {...attributes}>
      {slots.schema}{slots.hero}{slots.start}{slots.contents}{slots.sections}{slots.questions}{slots.closing}
    </main>
  );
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

/** @param {{locale:string, take?:boolean, tracking:any, renderBands?:(rows:any[])=>React.ReactNode, renderMaster?:(props:any)=>React.ReactNode, resume?:typeof continueInline, initialAnswers?:string[]|null}} props */
export function Mental122({ locale, take = false, tracking, renderMaster, renderBands, resume = continueInline, initialAnswers = null }) {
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
  return (
    <div className="fm-mental122">
      <div className={gallery ? "wrap" : "wrap front"}>
        {gallery ? (
          <Gallery
            first={gallery}
            t={t}
            l={l}
            leave={() => {
              location.hash = "";
              G(0);
            }}
          />
        ) : (
          <Landing
            seo={tracking}
            renderMaster={renderMaster} renderBands={renderBands}
            resume={resume}
            t={t}
            l={l}
            start={"/" + locale + "/tests/explore/mental-age/take"}
          />
        )}
      </div>
    </div>
  );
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
      const answers = initialAnswers ?? consumeInlineAnswers();
      setResumed(true);
      if (answers.length) {
        A(answers);
        N(answers.length);
      }
    });
    return () => { active = false; };
  }, [initialAnswers]);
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
