"use client";
import { useInteractive } from "@/components/entertainment/landing/useInteractive";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PageData } from "./model";
import { saveChoice, stageDeniedChoice, watchChoiceTraversal } from "../firstChoice";

export function FirstQuestion({
  d,
}: {
  d: Pick<
    PageData<string>,
    "canonical" | "questions" | "questionCount" | "version" | "ui"
  >;
}) {
  const ready = useInteractive();
  const [busy, setBusy] = useState(false);
  const q = d.questions[0];
  const path = new URL(d.canonical).pathname + "/take";
  useEffect(() => watchChoiceTraversal(path.split("/")[4], false), [path]);
  function choose(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (busy) return e.preventDefault();
    setBusy(true);
    const saved = saveChoice(path, d.version, q, id);
    // A new document keeps the public ad shell off the private runner.
    if (saved) {
      e.preventDefault();
      location.assign(path + "#continue");
    } else if (stageDeniedChoice(path, d.version, q, id)) {
      e.preventDefault();
      location.reload();
    }
  }
  return (
    <article data-step={1} aria-busy={busy}>
      <strong>1 / {d.questionCount}</strong>
      <progress value={0} max={d.questionCount} />
      <h2>{q.prompt}</h2>
      {q.options.map((o) => (
        <Link
          href={path + "#continue"}
          prefetch={false}
          key={o.id}
          data-choice={o.id}
          inert={!ready}
          aria-disabled={!ready || busy}
          onClick={(e) => choose(e, o.id)}
        >
          {o.text}
        </Link>
      ))}
      <noscript>
        <a href={path}>{d.ui.start}</a>
      </noscript>
    </article>
  );
}
