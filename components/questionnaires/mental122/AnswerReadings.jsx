import React from "react";
import r from "../MiniVirtuesResult.module.css";
import { scaleOptions } from "./InlineStart";
import catalog from "./catalog.json";
import spec from "./spec.json";
import { score } from "./score";

const scenes = [
  [
    [1, 2, 7, 13, 18, 29],
    "周末怎么过|週末怎麼過|Weekend plans",
    "临时多出半天假，你会先查车票，还是到车站再选目的地？|臨時多了半天假，你會先查車次，還是到了車站再決定去哪？|You get an unexpected afternoon off. Check the timetable first or pick a destination at the station?",
    "行程可以分两步定。有人要先订好车票，到了当地却最爱随便逛。看看你的答案里，哪一步更想留白？|行程可以分兩步決定。有人得先訂好車票，到了當地卻最愛隨意走走。看看你的答案，哪一步更想保留彈性？|Booking a ticket and deciding what to do when you arrive are two different choices. Where do you prefer to leave room for a surprise?",
  ],
  [
    [3, 5, 6, 15, 21, 24],
    "新鲜感与老朋友|新鮮感與老朋友|New finds and old favorites",
    "你们各选一首歌给对方听。会选刚发现的，还是已经循环了几十遍的？|你們各挑一首歌給對方聽。會選剛發現的，還是已經重播幾十次的？|Trade one song each. Would you pick a new discovery or one you know by heart?",
    "点一份没吃过的小吃只花几分钟，追一部新剧却要花好几个晚上。你愿不愿意尝鲜，会不会也看要投入多少时间？|試一樣新小吃只要幾分鐘，追一部新劇卻得花上好幾晚。你會不會先看得花多少時間，再決定要不要嘗鮮？|Trying a snack takes minutes. Starting a series can take up your evenings. Does the time involved change how willing you are to try something new?",
  ],
  [
    [8, 10, 17, 22, 23, 26],
    "相聚的节奏|相聚的步調|Time with friends",
    "晚饭后有人提议再去唱歌。你最想先知道谁会去，还是几点能回家？|吃完晚餐有人揪唱歌。你會先問誰要去，還是幾點能回家？|Someone suggests karaoke after dinner. Do you ask who’s coming or when you’ll be home?",
    "喜欢聊天，也可以希望聚会准时结束。把话题和时间分开看，哪一个更影响你赴约时的心情？|喜歡聊天，也可以希望聚會準時結束。把話題和時間分開看，哪一項更影響你赴約的心情？|You can love a conversation and still want a firm end time. Which makes a bigger difference to you, the conversation or the schedule?",
  ],
  [
    [9, 14, 16, 19, 20, 28],
    "熟悉的地方|熟悉的地方|Familiar places",
    "带朋友逛你住的街区，你会走最熟的路，还是一起拐进没去过的小巷？|帶朋友逛你家附近，你會走最熟的路，還是一起轉進沒去過的巷子？|You’re showing a friend around your neighborhood. Take your usual route or explore an unfamiliar side street?",
    "同一家店，换一个靠窗的座位，也能有新鲜感。回想最近一次让你开心的小变化，有什么是你特意保留下来的？|同一家店，換個靠窗的位子，也有新鮮感。想想上次讓你開心的小改變，有什麼是你刻意保留的？|A different seat in a familiar café can make the place feel new. Think of a small change you enjoyed. What did you deliberately keep the same?",
  ],
  [
    [4, 11, 12, 25, 27, 30],
    "爱好与闲暇|興趣與空閒時間|Hobbies and downtime",
    "今晚只有一小时，你会拆一盒新拼图，还是把上次那盒拼完？|今晚只有一小時，你會拆一盒新拼圖，還是把上次那盒拼完？|You have an hour tonight. Open a new puzzle or finish the one on the table?",
    "试一次和坚持做完，带来的满足感可能很不同。想想你最近的一项爱好，最过瘾的是上手那一刻，还是终于收尾的那一天？|試一次和堅持做完，帶來的滿足感可能很不同。想想最近的一項興趣，最過癮的是剛上手，還是終於完成的那一天？|Starting and finishing can be satisfying in different ways. Think of a recent hobby. Was the best moment getting the hang of it or putting on the finishing touch?",
  ],
];

function jump(id) {
  const el = document.getElementById(id);
  el?.focus({ preventScroll: true });
  el?.scrollIntoView({ block: "start" });
}
const signed = (n) => (n > 0 ? "+" : "") + Number((n / 30).toFixed(2));

export function AnswerReadings({ a, l, t }) {
  const options = scaleOptions(l);
  const groups = scenes.map(([ids, title, ask, note], i) => {
    const rows = ids.map((id) => {
      const v = Number(a[id - 1]),
        points = id % 2 ? 4 - v : v;
      const weight = spec[0].includes(id) ? 33 : 28;
      return {
        id,
        points,
        weight,
        delta: (points - 2) * weight,
        choice: options[v].text,
        q: catalog.qs[id - 1][l],
      };
    });
    const delta = rows.reduce((sum, row) => sum + row.delta, 0);
    const ordered = [...rows].sort(
      (x, y) => Math.abs(y.delta) - Math.abs(x.delta),
    );
    const first = ordered[0],
      second = ordered.find((row) => row.delta * first.delta < 0);
    return {
      id: "scene-" + i,
      title: t(title),
      ask: t(ask),
      note: t(note),
      rows,
      delta,
      first,
      second,
    };
  });
  const top = [...groups].sort(
    (x, y) => Math.abs(y.delta) - Math.abs(x.delta),
  )[0];
  const alternative = score(
    a.map((v, i) => (top.rows.some((row) => row.id === i + 1) ? "2" : v)),
  ).age;
  const index = t("解读目录|解讀目錄|Reading guide");
  return (
    <section className={r.report + " mentalScenes"} data-dual-readings="true">
      <header className={r.intro}>
        <h2 className={r.chapterTitle}>
          {t(
            "从 30 个选择，看你的生活节奏|從 30 個選擇，看你的生活步調|Your everyday choices in five scenes",
          )}
        </h2>
        {top.delta !== 0 && (
          <p>
            {t(
              "与全选中立相比，影响最大的一组是|和全部選中立相比，影響最大的一組是|The largest shift from neutral came from ",
            )}
            <strong>{top.title}</strong>
            {t(
              "。只把这 6 题改为中立，保留其余答案，结果会是 |。只把這 6 題改成中立，其他答案不變，結果會是 |. If you answered just those six questions neutrally, your result would be ",
            )}
            {alternative}
            {t(" 岁。| 歲。|.")}
          </p>
        )}
        <p className={r.boundary}>
          {t(
            "30 题全选中立是 60 分。下方的加减分表示每组选择让总分偏离 60 分多少，按两位小数显示。分组只方便读题，不评定能力或成熟度。|30 題全選中立是 60 分。下方的加減分顯示每組選擇讓總分偏離 60 分多少，四捨五入至小數點後兩位。分組只方便閱讀，不評定能力或成熟度。|Neutral answers give 60 points. Each signed value shows how that group moved your total away from 60, rounded to two decimals. These are reading groups, not measures of ability or maturity.",
          )}
        </p>
      </header>
      <div className={r.readingIndex} id="scene-index" tabIndex={-1}>
        <label className={r.chooser}>
          <span>{index}</span>
          <select value="" onChange={(e) => jump(e.target.value)}>
            <option value="" disabled>
              {t("选择生活场景|選擇生活情境|Choose a scene")}
            </option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </label>
        <nav className={r.index} aria-label={index}>
          <p>{index}</p>
          <ol>
            {groups.map((g, i) => (
              <li key={g.id}>
                <a
                  href={"#" + g.id}
                  onClick={(e) => {
                    e.preventDefault();
                    jump(g.id);
                  }}
                >
                  <span>0{i + 1}</span>
                  {g.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className={r.parts}>
        {groups.map(({ id, title, ask, note, rows, delta, first, second }) => (
          <section className={r.part} key={id}>
            <div className={r.partHeader}>
              <h3 className={r.partTitle} id={id} tabIndex={-1}>
                {title}
              </h3>
              <p className={r.pairScore}>
                <strong>
                  {signed(delta)}
                  {t(" 分| 分| pts")}
                </strong>
              </p>
            </div>
            {first.delta === 0 ? (
              <p className={r.summary}>
                {t(
                  "六题都选了中立，这组没有改变总分。|六題都選了中立，這組沒有改變總分。|All six answers were neutral, leaving your score unchanged.",
                )}
              </p>
            ) : (
              <div className="sceneChoices">
                {[first, second].filter(Boolean).map((row) => (
                  <p key={row.id}>
                    <b>Q{String(row.id).padStart(2, "0")}</b> {row.q}{" "}
                    <strong>
                      {row.choice} · {signed(row.delta)}
                    </strong>
                  </p>
                ))}
              </div>
            )}
            <p className={r.summary}>{note}</p>
            <div className={r.action}>
              <h4>
                {t(
                  "让朋友猜你怎么选|讓朋友猜你怎麼選|Ask a friend to predict your pick",
                )}
              </h4>
              <p>{ask}</p>
            </div>
            <details className={r.details}>
              <summary>
                {t(
                  "逐题核对这 6 个选择|逐題核對這 6 個選擇|Review all six answers",
                )}
                <span className={r.chevron} />
              </summary>
              {rows.map((row) => (
                <div key={row.id} className="sceneRow">
                  <b>
                    Q{String(row.id).padStart(2, "0")}　{row.q}
                  </b>
                  <p>
                    {row.choice} · ({row.points} − 2) × {row.weight} ÷ 30 ≈{" "}
                    {signed(row.delta)}
                  </p>
                </div>
              ))}
            </details>
            <a
              href="#scene-index"
              className={r.back}
              onClick={(e) => {
                e.preventDefault();
                jump("scene-index");
              }}
            >
              {index} ↑
            </a>
          </section>
        ))}
      </div>
    </section>
  );
}
