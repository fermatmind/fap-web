import Link from "next/link";
import c from "../SevenSinsOverview.module.css";
import r from "../MiniVirtuesResult.module.css";
const f = (n) => (n > 0 ? "+" + n : String(n));
const axes = [
  ["經濟軸", "公共供給", "私人安排"],
  ["社會軸", "共同體", "個人自主"],
];
export function Overview({ result: d, headingRef }) {
  return (
    <section className="resultPoster22" data-seven-sins-board>
      <h2 ref={headingRef} tabIndex={-1}>
        {d.demo ? "模擬答卷" : "我的政治座標"} · {d.name}，經濟軸 {f(d.x)}，社會軸 {f(d.y)}
      </h2>
      <canvas
        role="img"
        aria-label={
          d.name + "，經濟軸 " + f(d.x) + "，社會軸 " + f(d.y) + "。" + d.quote + " 僅概括本次選擇，不代表政治身分。"
        }
        ref={(el) => {
          if (el) d.paintResult(el);
        }}
      />
    </section>
  );
}
export function Actions({ result: d }) {
  return (
    <section className={c.shareTools}>
      <div className={c.shareGrid} data-mini-virtues-actions data-seven-sins-download-actions>
        <button onClick={d.invite}>儲存邀請圖</button>
        <button onClick={() => d.share()}>預覽分享圖</button>
      </div>
      <p>邀請圖不含分數。預覽時選擇「分享結果」可儲存個人座標圖。</p>
    </section>
  );
}
export function BigFive() {
  return (
    <div className={c.bigFiveBridge}>
      <Link prefetch={false} href="/zh-TW/tests/big-five-personality-test-ocean-model">
        試試大五人格測試，瞭解你的性格特點 →
      </Link>
    </div>
  );
}
export function Scores({ result: d }) {
  return (
    <section className={c.scoreDetails}>
      <table aria-label="六組議題得分">
        <thead>
          <tr>
            <th>經濟軸</th>
            <th>社會軸</th>
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2].map((k) => (
            <tr key={k}>
              {[d.groups[k], d.groups[k + 3]].map((g) => (
                <td key={g.id}>
                  {g.title}
                  <strong>{f(g.sum)}</strong>
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td>
              合計<strong>{f(d.x)}</strong>
            </td>
            <td>
              合計<strong>{f(d.y)}</strong>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
const topics = [
  ["誰來分擔風險？", "淡季收入減少和退休後的生活費都需要提前準備。你願意讓大家分攤哪種風險，哪種更適合自己儲蓄？"],
  ["出錢和持有是一回事嗎？", "比較第 3 題的供水管線和第 25 題的大橋。你會要求籌錢的一方長期持有設施嗎？"],
  ["協商的範圍該有多大？", "基本薪資和週末補貼可以分開談。哪一項更適合定行業標準，哪一項更需要分店自己調整？"],
  ["參加過一次，就該輪值嗎？", "如果社團一直免費使用公共場地，你對成員輪流承辦開放日的看法會改變嗎？"],
  ["創作中哪些部分需要一致？", "大家可以先選同一主題，再各自決定怎樣表達。你希望共同約定到哪一步？"],
  ["什麼時候需要一起行動？", "培訓和休假都涉及時間安排。如果能按時完成任務，你還希望大家在同一天參加嗎？"],
];
function jump(id) {
  document.getElementById(id)?.focus({ preventScroll: true });
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}
export function Topics({ result: d }) {
  const { x, y, i, groups } = d,
    m = Math.max(Math.abs(x), Math.abs(y));
  const loc =
    x && y
      ? (x > 0 ? "右" : "左") + (y > 0 ? "上" : "下") + "象限"
      : x
        ? "橫軸" + (x > 0 ? "右" : "左") + "側"
        : y
          ? "縱軸" + (y > 0 ? "上" : "下") + "方"
          : "原點";
  return (
    <section className={r.report} data-mini-virtues-result data-dual-readings="true">
      <header className={r.intro}>
        <h2 className={r.chapterTitle}>六組議題解讀</h2>
        <p className={r.boundary}>
          你的座標（{f(x)}，{f(y)}）落在{loc}。{d.note} 暱稱只概括本次選擇，不代表政治身分。
        </p>
        <details className={r.details}>
          <summary>
            為什麼是「{d.name}」？
            <span className={r.chevron} />
          </summary>
          {i < 0
            ? "兩軸淨分都是零。各題得分可能相互抵消，也可能都選了中間項。"
            : (x * y === 0
                ? "有一軸持平，按另一軸歸類。"
                : i % 8 < 4
                  ? "一軸分數的絕對值至少是另一軸的兩倍，按分數絕對值更大的軸歸類。"
                  : "較大的分數絕對值未達到較小值的兩倍，按兩軸組合歸類。") +
              "暱稱方向為「" +
              ["向上", "右上", "向右", "右下", "向下", "左下", "向左", "左上"][i >> 2] +
              "」。較大的分數絕對值為 " +
              m +
              "，落在 " +
              ["1–3", "4–8", "9–16", "17–36"][i % 4] +
              " 分這個區間，編號為 " +
              d.code +
              "。"}
          {axes.map(([label, l, h], k) => {
            const a = d.rows.filter((t) => t.k % 2 === k);
            return (
              <p key={k}>
                {label}　{l} {a.filter((t) => t.s < 0).length} 題，{h} {a.filter((t) => t.s > 0).length} 題，兩者皆可{" "}
                {a.filter((t) => !t.s).length} 題。
              </p>
            );
          })}
        </details>
      </header>
      <div className={r.readingIndex} id="topics21" tabIndex={-1}>
        <label className={r.chooser}>
          <span>選擇議題</span>
          <select value="" onChange={(e) => jump(e.target.value)}>
            <option value="" disabled>
              前往解讀
            </option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </label>
        <nav className={r.index}>
          <p>解讀目錄</p>
          <ol>
            {groups.map((g, j) => (
              <li key={g.id}>
                <a
                  href={"#" + g.id}
                  onClick={(e) => {
                    e.preventDefault();
                    jump(g.id);
                  }}
                >
                  <span>0{j + 1}</span>
                  {g.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className={r.parts}>
        {groups.map(({ id, title, list, sum, neg, pos }, j) => {
          const [label, l, h] = axes[j < 3 ? 0 : 1],
            a = list.reduce((u, v) => (Math.abs(u.s) >= Math.abs(v.s) ? u : v)),
            b = list.find((t) => t.s * a.s < 0);
          return (
            <section className={r.part} key={id}>
              <div className={r.partHeader}>
                <h3 className={r.partTitle} tabIndex={-1} id={id}>
                  {title}
                </h3>
                <p className={r.pairScore}>
                  <span>
                    {label} <strong>{f(sum)}</strong>
                  </span>
                  <small>6 題合計</small>
                </p>
              </div>
              <p className={r.summary}>
                {l} {neg} 題，{h} {pos} 題，兩者皆可 {6 - neg - pos} 題。
                {sum
                  ? "這一組的淨分偏向" + (sum > 0 ? h : l) + "。"
                  : pos
                    ? "兩邊的得分剛好相抵。"
                    : "這一組沒有顯示方向偏好。"}
              </p>
              <section className={r.everyday}>
                <h4>回到第 {a.k + 1} 題</h4>
                <p>{a.q}</p>
                <p>
                  {a.choice ? "你傾向於「" + a.choice + "」。" : "你選了「兩者皆可」。"}
                  {b ? "而在第 " + (b.k + 1) + " 題，你傾向於「" + b.choice + "」。" : ""}
                </p>
              </section>
              <section className={r.action}>
                <h4>{topics[j][0]}</h4>
                <p>{topics[j][1]}</p>
              </section>
              <details className={r.details}>
                <summary>
                  核對這 6 題的得分與修改答案
                  <span className={r.chevron} />
                </summary>
                {list.map((t) => (
                  <div key={t.k} className="row21">
                    <b>
                      第 {t.k + 1} 題　{t.q}
                    </b>
                    <p>
                      A　{t.a}
                      <br />
                      B　{t.b}
                    </p>
                    {t.pick} · {f(t.s)} 分　<button onClick={() => d.edit(t.k)}>修改第 {t.k + 1} 題 →</button>
                  </div>
                ))}
              </details>
              <a
                className={r.back}
                href="#topics21"
                onClick={(e) => {
                  e.preventDefault();
                  jump("topics21");
                }}
              >
                返回解讀目錄 ↑
              </a>
            </section>
          );
        })}
      </div>
    </section>
  );
}
export function NextSteps() {
  return (
    <div data-mini-virtues-next className={r.action}>
      <h4>和朋友交換一道題</h4>先看看你們在哪道題上選了不同的方案，再聊聊各自考慮了什麼。
    </div>
  );
}
export function Related() {
  return (
    <section className={c.assessmentBridge}>
      <h3>繼續探索</h3>
      <ul>
        <li>
          <Link prefetch={false} href="/zh-TW/tests/explore/8-values-political">
            8values 政治價值觀測試 →
          </Link>
        </li>
      </ul>
    </section>
  );
}

export function Report({ data, heading }) {
  return (
    <>
      <Overview result={data} headingRef={heading} />
      <Actions result={data} />
      <BigFive />
      <Scores result={data} />
      <Topics result={data} />
      <NextSteps />
      <Related />
    </>
  );
}
