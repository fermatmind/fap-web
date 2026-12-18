"use client";
import { SampleDeck } from "@/components/entertainment/landing/SampleDeck";
import { Frame } from "./frame";
import { Quiz } from "./quiz";
import type { PageData, Row } from "./model";
export function Page({ data: d }: { data: PageData }) {
  const sample = ({ id, name, detail }: Row) => ({
    id,
    label: name,
    body: (
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={"/images/quiz-portraits/flower-symbols/" + id + ".webp"}
          alt=""
          width="224"
          height="224"
        />
        <figcaption>{name}</figcaption>
        {detail}
      </figure>
    ),
  });
  return (
    <Frame
      d={d}
      sample={
        <SampleDeck
          label={d.ui.sample}
          samples={[sample(d.rows[0]), ...d.rows.slice(1).map(sample)]}
        />
      }
    >
      <Quiz d={d} />
    </Frame>
  );
}
