"use client";
import { SampleDeck } from "@/components/entertainment/landing/foundation/SampleDeck";
import { useState } from "react";
import type { Scores } from "./Radar";
import { Round } from "./Round";
import type { PageProps } from "@/lib/sevenSinsLocal/content";

export function Deck({
  copy,
  u,
  samples,
  rtl,
}: {
  copy: Pick<PageProps["copy"], "report"> &
    React.ComponentProps<typeof Round>["copy"];
  u: string[];
  samples: Scores[];
  rtl: boolean;
}) {
  const [index, select] = useState(0);
  const r = copy.report,
    i = [0, 5, 6][index],
    row = samples[index][i],
    pair = copy.pairs[i];
  return (
    <>
      <SampleDeck
        labels={[r.both, r.lightLabel, r.shadowLabel]}
        index={index}
        select={select}
        id={["recognition", "anger", "starting-rest"][index]}
      >
        <div className="plot-card">
          <small data-sample-label="">{r.example}</small>
          <strong>
            {pair.sin} {Math.round(row.sin)} · {pair.virtue}{" "}
            {Math.round(row.virtue)}
          </strong>
          <Round rtl={rtl} sample rows={samples[index]} copy={copy} u={u} />
          <p aria-live="polite">{[r.bothEx, r.lightEx, r.shadowEx][index]}</p>
        </div>
      </SampleDeck>
      <a className="try" href="#scoring">
        {u[5]} {rtl ? "←" : "→"}
      </a>
    </>
  );
}
