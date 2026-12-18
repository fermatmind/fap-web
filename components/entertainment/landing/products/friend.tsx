import { ShareTest } from "../ShareTest";
import { useState, useMemo } from "react";
import { SampleDeck } from "@/components/entertainment/landing/SampleDeck";
import { handoff } from "@/components/entertainment/landing/handoff";
import { Frame } from "./frame";
import type { PageData, Question } from "./model";
function Challenge({ d }: { d: PageData }) {
  const u = d.ui;
  const [size, length] = useState(30),
    [qs, load] = useState<Question[]>(d.questions),
    [answers, set] = useState<string[]>([]);
  const [id, session] = useState(d.invite),
    [link, share] = useState(""),
    [result, finish] = useState(""),
    [pending, busy] = useState(false),
    [error, fail] = useState(false),
    [copied, mark] = useState(false);
  const bridge = useMemo(
    () =>
      handoff("challenge", d.canonical + id, (a) =>
        a.every((v) => v === "0" || v === "1"),
      ),
    [d, id],
  );
  async function submit(values?: string[]) {
    if (pending) return;
    busy(true);
    fail(false);
    try {
      const r = await fetch("/local/challenge/" + d.lang, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, size, answers: values }),
      });
      if (!r.ok) throw Error();
      const x = await r.json();
      if (x.owner) {
        session(x.owner);
        load(x.questions);
      } else if (x.invite)
        share(location.origin + "/" + d.lang + "/share/friendship/" + x.invite);
      else finish(x.correct + " / " + qs.length + " · " + x.percent + "%");
    } catch {
      fail(true);
    } finally {
      busy(false);
    }
  }
  function choose(v: string) {
    bridge.save([...answers, v]);
    const next = bridge.consume();
    if (next.length === qs.length) void submit(next);
    else set(next);
  }
  const q = qs[answers.length];
  return (
    <article aria-live="polite">
      <h2>{d.invite ? u.join : u.challenge}</h2>
      {result ? (
        <>
          <strong data-finished>{result}</strong>
          <ShareTest data={d} />
        </>
      ) : link ? (
        <>
          <input
            aria-label={u.copy}
            readOnly
            value={link}
            onFocus={(e) => e.target.select()}
          />
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(link);
                mark(true);
              } catch {
                fail(true);
              }
            }}
          >
            {copied ? u.copied : u.copy}
          </button>
        </>
      ) : q ? (
        <>
          <p>
            {answers.length + 1} / {qs.length} · {q.prompt}
          </p>
          {q.options.map((o) => (
            <button
              key={q.id + o.id}
              data-choice={o.id}
              disabled={pending}
              onClick={() => choose(o.id)}
            >
              {o.text}
            </button>
          ))}
          {answers.length > 0 && (
            <button
              disabled={pending}
              onClick={() => set(answers.slice(0, -1))}
            >
              {u.back}
            </button>
          )}
        </>
      ) : (
        <>
          <select
            aria-label={u.question}
            value={size}
            onChange={(e) => length(+e.target.value)}
          >
            {d.lengths?.map((n) => (
              <option key={n} value={n}>
                {n} {u.question}
              </option>
            ))}
          </select>
          <button data-create disabled={pending} onClick={() => submit()}>
            {u.challenge}
          </button>
        </>
      )}
      <small>{u.local}</small>
      {error && <p role="alert">{u.failed}</p>}
    </article>
  );
}
export function Page({ data: d }: { data: PageData }) {
  if (d.invite)
    return (
      <main
        data-ent-master={d.slug}
        style={{ maxWidth: 700, margin: "3rem auto", padding: 24 }}
      >
        <div data-entry="challenge">
          <Challenge d={d} />
        </div>
      </main>
    );
  function card(i: number, score: number) {
    const label = d.sample![3 + i];
    return {
      id: String(i),
      label,
      body: (
        <figure>
          <figcaption>{label}</figcaption>
          <svg
            viewBox="0 0 120 120"
            width="194"
            role="img"
            aria-label={score + "/30"}
          >
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="#efe6ee"
              strokeWidth="10"
            />
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="#ab4672"
              pathLength="30"
              strokeDasharray={score + " 30"}
              transform="rotate(-90 60 60)"
              strokeWidth="10"
            />
            <text
              x="60"
              y="67"
              fontSize="19"
              textAnchor="middle"
              fill="currentColor"
            >
              {score}/30
            </text>
          </svg>
          {d.rows[i + 1].detail}
        </figure>
      ),
    };
  }
  return (
    <Frame
      d={d}
      sample={
        <SampleDeck
          label={d.ui.sample}
          samples={[card(0, 24), card(1, 18), card(2, 12)]}
        />
      }
    >
      <Challenge d={d} />
    </Frame>
  );
}
