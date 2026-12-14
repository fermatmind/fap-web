import Link from "next/link";
import c from "../SevenSinsOverview.module.css";
import r from "../MiniVirtuesResult.module.css";
const f = (n) => (n > 0 ? "+" + n : String(n));
const axes = [
  ["经济轴", "公共供给", "私人安排"],
  ["社会轴", "共同体", "个人自主"],
];
export function Overview({ result: d, headingRef }) {
  return (
    <section className="resultPoster22" data-seven-sins-board>
      <h2 ref={headingRef} tabIndex={-1}>
        {d.demo ? "模拟答卷" : "我的政治坐标"} · {d.name}，经济轴 {f(d.x)}，社会轴 {f(d.y)}
      </h2>
      <canvas
        role="img"
        aria-label={
          d.name + "，经济轴 " + f(d.x) + "，社会轴 " + f(d.y) + "。" + d.quote + " 仅概括本次选择，不代表政治身份。"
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
        <button onClick={d.invite}>保存邀请图</button>
        <button onClick={() => d.share()}>预览分享图</button>
      </div>
      <p>邀请图不含分数。预览时选择“晒结果”可保存个人坐标图。</p>
    </section>
  );
}
export function BigFive() {
  return (
    <div className={c.bigFiveBridge}>
      <Link prefetch={false} href="/zh/tests/big-five-personality-test-ocean-model">
        试试大五人格测试，了解你的性格特点 →
      </Link>
    </div>
  );
}
export function Scores({ result: d }) {
  return (
    <section className={c.scoreDetails}>
      <table aria-label="六组议题得分">
        <thead>
          <tr>
            <th>经济轴</th>
            <th>社会轴</th>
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
              合计<strong>{f(d.x)}</strong>
            </td>
            <td>
              合计<strong>{f(d.y)}</strong>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
const topics = [
  ["谁来分担风险？", "淡季收入减少和退休后的生活费都需要提前准备。你愿意让大家分摊哪种风险，哪种更适合自己储蓄？"],
  ["出钱和持有是一回事吗？", "比较第 3 题的供水管网和第 25 题的大桥。你会要求筹钱的一方长期持有设施吗？"],
  ["协商的范围该有多大？", "基础工资和周末补贴可以分开谈。哪一项更适合定行业标准，哪一项更需要门店自己调整？"],
  ["参加过一次，就该轮值吗？", "如果社团一直免费使用公共场地，你对成员轮流承办开放日的看法会改变吗？"],
  ["创作中哪些部分需要一致？", "大家可以先选同一主题，再各自决定怎样表达。你希望共同约定到哪一步？"],
  ["什么时候需要一起行动？", "培训和休假都涉及时间安排。如果能按时完成任务，你还希望大家在同一天参加吗？"],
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
        ? "横轴" + (x > 0 ? "右" : "左") + "侧"
        : y
          ? "纵轴" + (y > 0 ? "上" : "下") + "方"
          : "原点";
  return (
    <section className={r.report} data-mini-virtues-result data-dual-readings="true">
      <header className={r.intro}>
        <h2 className={r.chapterTitle}>六组议题解读</h2>
        <p className={r.boundary}>
          你的坐标（{f(x)}，{f(y)}）落在{loc}。{d.note} 昵称只概括本次选择，不代表政治身份。
        </p>
        <details className={r.details}>
          <summary>
            为什么是“{d.name}”？
            <span className={r.chevron} />
          </summary>
          {i < 0
            ? "两轴净分都是零。各题得分可能相互抵消，也可能都选了中间项。"
            : (x * y === 0
                ? "有一轴持平，按另一轴归类。"
                : i % 8 < 4
                  ? "一轴的绝对分值至少是另一轴的两倍，按绝对分值更大的轴归类。"
                  : "较大的绝对分值未达到较小值的两倍，按两轴组合归类。") +
              "昵称方向为“" +
              ["向上", "右上", "向右", "右下", "向下", "左下", "向左", "左上"][i >> 2] +
              "”。较大的绝对分值为 " +
              m +
              "，落在 " +
              ["1–3", "4–8", "9–16", "17–36"][i % 4] +
              " 分这一档，编号为 " +
              d.code +
              "。"}
          {axes.map(([label, l, h], k) => {
            const a = d.rows.filter((t) => t.k % 2 === k);
            return (
              <p key={k}>
                {label}　{l} {a.filter((t) => t.s < 0).length} 题，{h} {a.filter((t) => t.s > 0).length} 题，两者均可{" "}
                {a.filter((t) => !t.s).length} 题。
              </p>
            );
          })}
        </details>
      </header>
      <div className={r.readingIndex} id="topics21" tabIndex={-1}>
        <label className={r.chooser}>
          <span>选择议题</span>
          <select value="" onChange={(e) => jump(e.target.value)}>
            <option value="" disabled>
              跳转到解读
            </option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </label>
        <nav className={r.index}>
          <p>解读目录</p>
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
                  <small>6 题合计</small>
                </p>
              </div>
              <p className={r.summary}>
                {l} {neg} 题，{h} {pos} 题，两者均可 {6 - neg - pos} 题。
                {sum
                  ? "这一组的净分偏向" + (sum > 0 ? h : l) + "。"
                  : pos
                    ? "两边的得分刚好相抵。"
                    : "这一组没有显示方向偏好。"}
              </p>
              <section className={r.everyday}>
                <h4>回到第 {a.k + 1} 题</h4>
                <p>{a.q}</p>
                <p>
                  {a.choice ? "你倾向于“" + a.choice + "”。" : "你选了“两者均可”。"}
                  {b ? "而在第 " + (b.k + 1) + " 题，你倾向于“" + b.choice + "”。" : ""}
                </p>
              </section>
              <section className={r.action}>
                <h4>{topics[j][0]}</h4>
                <p>{topics[j][1]}</p>
              </section>
              <details className={r.details}>
                <summary>
                  核对这 6 题的得分与修改答案
                  <span className={r.chevron} />
                </summary>
                {list.map((t) => (
                  <div key={t.k} className="row21">
                    <b>
                      第 {t.k + 1} 题　{t.q}
                    </b>
                    <p>
                      A　{t.a}
                      <br />
                      B　{t.b}
                    </p>
                    {t.pick} · {f(t.s)} 分　<button onClick={() => d.edit(t.k)}>修改第 {t.k + 1} 题 →</button>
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
                返回解读目录 ↑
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
      <h4>和朋友交换一道题</h4>先看看你们在哪道题上选了不同的方案，再聊聊各自考虑了什么。
    </div>
  );
}
export function Related() {
  return (
    <section className={c.assessmentBridge}>
      <h3>继续探索</h3>
      <ul>
        <li>
          <Link prefetch={false} href="/zh/tests/explore/8-values-political">
            8values 政治价值观测试 →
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
