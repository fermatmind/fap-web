import Link from "next/link";
import c from "../SevenSinsOverview.module.css";
import r from "../MiniVirtuesResult.module.css";
const f = (n) => (n > 0 ? "+" + n : String(n));
const axes = [
  ["Economic", "Public provision", "Private provision"],
  ["Social", "Community", "Personal choice"],
];
export function Overview({ result: d, headingRef }) {
  return (
    <section className="resultPoster22" data-seven-sins-board>
      <h2 ref={headingRef} tabIndex={-1}>
        {d.demo ? "Sample result" : "My political coordinates"} · {d.name}, Economic {f(d.x)}, Social {f(d.y)}
      </h2>
      <canvas
        role="img"
        aria-label={
          d.name +
          ", Economic " +
          f(d.x) +
          ", Social " +
          f(d.y) +
          ". " +
          d.quote +
          " These answers do not determine your political identity."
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
        <button onClick={d.invite}>Save invitation</button>
        <button onClick={() => d.share()}>Preview cards</button>
      </div>
      <p>Invitations hide your scores. Choose “My result” in the preview to save your chart.</p>
    </section>
  );
}
export function BigFive() {
  return (
    <div className={c.bigFiveBridge}>
      <Link prefetch={false} href="/en/tests/big-five-personality-test-ocean-model">
        Explore your personality with the Big Five test →
      </Link>
    </div>
  );
}
export function Scores({ result: d }) {
  return (
    <section className={c.scoreDetails}>
      <table aria-label="Scores by topic">
        <thead>
          <tr>
            <th>Economic</th>
            <th>Social</th>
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
              Total<strong>{f(d.x)}</strong>
            </td>
            <td>
              Total<strong>{f(d.y)}</strong>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
const topics = [
  [
    "Which risks would you share?",
    "Both a slow season and retirement can mean less income. When would you pool resources, and when would you set aside money yourself?",
  ],
  [
    "Should the people who pay also own it?",
    "Compare ownership of the water network in question 3 with bridge funding in question 25. Should the people who raise the money keep ownership of the project?",
  ],
  [
    "Who should negotiate pay?",
    "Base pay and weekend bonuses can be negotiated separately. Where would an industry standard help, and where would you leave room for local decisions?",
  ],
  [
    "When does volunteering become a duty?",
    "Would you feel differently about members taking turns to host an open day if their club had been using the space for free?",
  ],
  [
    "How much should artists agree on?",
    "A group can choose a theme together while leaving the details to each artist. How far would you take that shared decision?",
  ],
  [
    "When do schedules need to match?",
    "Think about training and time off. If everyone can finish on time, when would you still ask them to show up on the same day?",
  ],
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
      ? "in the " + (y > 0 ? "upper" : "lower") + "-" + (x > 0 ? "right" : "left") + " quadrant"
      : x
        ? "on the horizontal axis, " + (x > 0 ? "right" : "left") + " of center"
        : y
          ? "on the vertical axis, " + (y > 0 ? "above" : "below") + " center"
          : "at the origin";
  return (
    <section className={r.report} data-mini-virtues-result data-dual-readings="true">
      <header className={r.intro}>
        <h2 className={r.chapterTitle}>Your answers by topic</h2>
        <p className={r.boundary}>
          Your point ({f(x)}, {f(y)}) falls {loc}. {d.note} Your profile describes these answers only. It does not
          establish your political identity.
        </p>
        <details className={r.details}>
          <summary>
            Why “{d.name}”?
            <span className={r.chevron} />
          </summary>
          {i < 0
            ? "Both totals are zero. Opposing scores can cancel out, or you may have chosen the middle option throughout."
            : (x * y === 0
                ? "The nonzero axis sets the direction. "
                : i % 8 < 4
                  ? "One score is at least twice as far from zero as the other, so it sets the direction. "
                  : "Neither score is twice as far from zero as the other, so both set the direction. ") +
              "Your group is " +
              ["Up", "Upper right", "Right", "Lower right", "Down", "Lower left", "Left", "Upper left"][i >> 2] +
              ". The larger absolute score is " +
              m +
              ", in the " +
              ["1–3", "4–8", "9–16", "17–36"][i % 4] +
              " band (" +
              d.code +
              ")."}
          {axes.map(([label, l, h], k) => {
            const a = d.rows.filter((t) => t.k % 2 === k);
            return (
              <p key={k}>
                {label} {l} {a.filter((t) => t.s < 0).length} · {h} {a.filter((t) => t.s > 0).length} · Either works{" "}
                {a.filter((t) => !t.s).length}.
              </p>
            );
          })}
        </details>
      </header>
      <div className={r.readingIndex} id="topics21" tabIndex={-1}>
        <label className={r.chooser}>
          <span>Choose a topic</span>
          <select value="" onChange={(e) => jump(e.target.value)}>
            <option value="" disabled>
              Jump to a topic
            </option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>
                {g.title}
              </option>
            ))}
          </select>
        </label>
        <nav className={r.index}>
          <p>In this report</p>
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
                  <small>6 questions</small>
                </p>
              </div>
              <p className={r.summary}>
                {l} · {neg} / {h} · {pos} / Either works · {6 - neg - pos}.{" "}
                {sum
                  ? "Your answers lean toward " + (sum > 0 ? h : l).toLowerCase() + "."
                  : pos
                    ? "The opposing scores cancel out."
                    : "You chose the middle option on all six questions."}
              </p>
              <section className={r.everyday}>
                <h4>Question {a.k + 1}</h4>
                <p>{a.q}</p>
                <p>
                  {a.choice ? "You favored “" + a.choice + "”." : "You selected “Either works”."}
                  {b ? " On question " + (b.k + 1) + ", you favored “" + b.choice + "”." : ""}
                </p>
              </section>
              <section className={r.action}>
                <h4>{topics[j][0]}</h4>
                <p>{topics[j][1]}</p>
              </section>
              <details className={r.details}>
                <summary>
                  Review scores and edit these six answers
                  <span className={r.chevron} />
                </summary>
                {list.map((t) => (
                  <div key={t.k} className="row21">
                    <b>
                      Q{t.k + 1} · {t.q}
                    </b>
                    <p>
                      A {t.a}
                      <br />B {t.b}
                    </p>
                    {t.pick} · {f(t.s)} <button onClick={() => d.edit(t.k)}>Edit question {t.k + 1} →</button>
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
                Back to topics ↑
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
      <h4>Compare one answer with a friend</h4>Pick a question where you chose different options. What mattered most
      to each of you?
    </div>
  );
}
export function Related() {
  return (
    <section className={c.assessmentBridge}>
      <h3>Keep exploring</h3>
      <ul>
        <li>
          <Link prefetch={false} href="/en/tests/explore/8-values-political">
            8values Political Values Test →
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
