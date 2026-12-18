import { FirstQuestion } from "./FirstQuestion";
import { ShareTest } from "../ShareTest";
import { useState, useSyncExternalStore, useMemo } from "react";
import { handoff } from "@/components/entertainment/landing/handoff";
import type { Questionnaire } from "@/lib/questionnaires/types";
import type { PageData } from "./model";
import {
  scoreArchetypeQuestionnaire,
  scoreLikertQuestionnaire,
} from "@/lib/questionnaires/basicScoring";
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}
export function Quiz({
  d,
  chart: Chart,
}: {
  d: PageData;
  chart?: (p: { values: number[] }) => React.ReactNode;
}) {
  if (d.questionCount) return <FirstQuestion d={d} />;
  return <LocalQuiz d={d} chart={Chart} />;
}
function LocalQuiz({
  d,
  chart: Chart,
}: {
  d: PageData;
  chart?: (p: { values: number[] }) => React.ReactNode;
}) {
  const { questions: qs, ui: u } = d;
  const bridge = useMemo(
    () =>
      handoff(
        "quiz",
        d.canonical + d.version,
        (a) =>
          a.length <= qs.length &&
          a.every((v, i) => qs[i].options.some((o) => o.id === v)),
      ),
    [d, qs],
  );
  const saved = useSyncExternalStore(subscribe, bridge.size, () => 0);
  const [answers, set] = useState<string[]>([]);
  const n = answers.length;
  function move(next: string[]) {
    if (next.length && next.length < qs.length) bridge.save(next);
    else bridge.clear();
    set(next);
  }
  const q = qs[n];
  const reset = (
    <button type="button" onClick={() => move([])}>
      {u.reset}
    </button>
  );
  if (q)
    return (
      <article data-step={n + 1} aria-live="polite">
        {n === 0 && saved > 0 && (
          <button onClick={() => move(bridge.consume())}>
            {u.resume} · {saved + 1}
          </button>
        )}
        <strong>
          {n + 1} / {qs.length}
        </strong>
        <progress value={n} max={qs.length} />
        <h2>{q.prompt}</h2>
        {q.options.map((o) => (
          <button
            type="button"
            data-choice={o.id}
            key={q.id + o.id}
            onClick={() => move([...answers, o.id])}
          >
            {o.text}
          </button>
        ))}
        {n > 0 && (
          <button
            type="button"
            data-back
            onClick={() => move(answers.slice(0, -1))}
          >
            {u.back}
          </button>
        )}
      </article>
    );
  // Scorers consume IDs, direction references, weights and the original tie rules.
  const spec = { ...d.scoring, questions: qs } as unknown as Questionnaire;
  const map = Object.fromEntries(qs.map((x, i) => [x.id, answers[i]]));
  const r =
    spec.kind === "likert"
      ? scoreLikertQuestionnaire(spec, map)
      : scoreArchetypeQuestionnaire(spec, map);
  if (r.status !== "complete")
    return (
      <article role="alert">
        {u.failed}
        {reset}
      </article>
    );
  const values = d.rows.map((row) =>
    "counts" in r ? r.counts[row.id] : r.facets[row.id].mean,
  );
  return (
    <article data-finished aria-live="polite">
      <h2>{u.your}</h2>
      {"profileIds" in r && (
        <strong>
          {d.rows
            .filter((x) => r.profileIds.includes(x.id))
            .map((x) => x.name)
            .join(" · ")}
        </strong>
      )}
      {Chart && values.every((v) => v !== null) && (
        <Chart values={values as number[]} />
      )}
      {d.rows.map((x, i) => (
        <p key={x.id}>
          {x.name} · {values[i] ?? u.na}
        </p>
      ))}
      <ShareTest data={d} /> {reset}
    </article>
  );
}
