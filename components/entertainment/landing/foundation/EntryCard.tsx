"use client";
import { useState } from "react";
import { useInteractive } from "../useInteractive";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { useAutoAdvanceFlow } from "@/components/quiz/immersive/useAutoAdvanceFlow";
import { QuestionnaireInkblotStimulus } from "@/components/questionnaires/QuestionnaireInkblotStimulus";
import { getInkblotStimulus } from "@/lib/questionnaires/inkblotStimuli";
import { QuestionnairePaletteSwatches } from "@/components/questionnaires/QuestionnairePaletteSwatches";
import type { Entry } from "./plan";

export function EntryCard({
  entry,
  answers,
  change,
  advance,
  failed,
  start,
}: {
  entry: Entry;
  answers: string[];
  change: (a: string[]) => void;
  advance: () => void;
  failed: boolean;
  start: string;
}) {
  const [index, move] = useState(0);
  const [loaded, load] = useState(false);
  const ready = useInteractive();
  const { isTransitioning, selectAndAdvance, goPrevious } = useAutoAdvanceFlow({
    currentIndex: index,
    total: entry.questions.length,
    onMove: move,
    lockDuringTransition: true,
    onLast: advance,
  });
  const q = entry.questions[index],
    disabled = !ready || isTransitioning || (entry.kind === "image" && !loaded);
  function choose(code: string) {
    selectAndAdvance(() => change([...answers.slice(0, index), code]));
  }
  return (
    <section
      className="taste"
      data-entry="quiz"
      aria-labelledby="ent-inline-title"
    >
      <header>
        <QuizTakeProgress
          progressText={entry.progress
            .replace("{n}", String(index + 1))
            .replace("{total}", String(entry.total))}
          percent={Math.round((answers.length * 100) / entry.total)}
        />
      </header>
      <h2 id="ent-inline-title" aria-live="polite">
        {q.prompt}
      </h2>
      {entry.kind === "image" && (
        <QuestionnaireInkblotStimulus
          key={q.id}
          stimulus={getInkblotStimulus(q.id)}
          locale="zh"
          onAvailabilityChange={load}
        />
      )}
      <div
        className="choices"
        data-format={entry.kind === "scale" ? "likert" : entry.kind}
      >
        {entry.kind === "likert" || entry.kind === "scale" ? (
          <>
            <V2LikertScale
              appearance="cards"
              positiveEnd="last"
              labelledBy="ent-inline-title"
              questionId={q.id}
              options={q.options.slice(0, 5)}
              value={answers[index]}
              disabled={disabled}
              onChange={choose}
            />
            {entry.kind === "scale" && (
              <button
                className="skip-choice"
                type="button"
                disabled={disabled}
                aria-pressed={answers[index] === q.options[5].code}
                onClick={() => choose(q.options[5].code)}
              >
                {q.options[5].text}
              </button>
            )}
          </>
        ) : (
          q.options.map((o, i) => (
            <button
              type="button"
              key={o.code}
              aria-pressed={answers[index] === o.code}
              disabled={disabled}
              onClick={() => choose(o.code)}
            >
              {o.colors && (
                <QuestionnairePaletteSwatches
                  locale="zh"
                  swatches={o.colors}
                  showLabels={false}
                />
              )}
              {["choice", "pair", "practice", "image"].includes(entry.kind) && (
                <b aria-hidden="true">{String.fromCharCode(65 + i)}</b>
              )}
              {o.text}
            </button>
          ))
        )}
      </div>
      {failed ? (
        <p role="alert">
          {entry.failure} <a href={start}>{entry.restart}</a>
        </p>
      ) : (
        <p>{entry.hint}</p>
      )}
      {index > 0 && (
        <button type="button" disabled={disabled} onClick={goPrevious}>
          {entry.previous}
        </button>
      )}
    </section>
  );
}
