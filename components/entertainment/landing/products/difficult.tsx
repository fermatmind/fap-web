"use client";
import { SampleDeck } from "@/components/entertainment/landing/SampleDeck";
import { Frame } from "./frame";
import { Quiz } from "./quiz";
import type { PageData } from "./model";
function Radar({ values }: { values: number[] }) {
  function point(v: number, i: number) {
    const a = (Math.PI * 2 * i) / values.length;
    return [
      (120 + v * 18 * Math.sin(a)).toFixed(4),
      (120 - v * 18 * Math.cos(a)).toFixed(4),
    ];
  }
  return (
    <svg viewBox="0 0 240 240" width="256" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((v) => (
        <polygon
          key={v}
          points={values.map((_, i) => point(v, i).join(",")).join(" ")}
          stroke="#abb4c8"
          fill="none"
        />
      ))}
      <polygon
        points={values.map((v, i) => point(v, i).join(",")).join(" ")}
        fill="#30c7ac66"
        stroke="#16705f"
        strokeWidth="3"
      />
      {values.map((v, i) => {
        const [x, y] = point(6, i);
        return (
          <text
            key={i}
            x={x}
            y={Number(y) + 5}
            fontSize="12"
            textAnchor="middle"
          >
            {i + 1}
          </text>
        );
      })}
    </svg>
  );
}
export function Page({ data: d }: { data: PageData }) {
  const sample = (id: string, values: number[]) => ({
    id,
    label: id,
    body: (
      <figure>
        <figcaption>{d.ui.radar}</figcaption>
        <Radar values={values} />
        {d.rows.map((x, i) => (
          <div key={x.id} style={{ fontSize: 14 }}>
            {i + 1}. {x.name} · {values[i]}
          </div>
        ))}
      </figure>
    ),
  });
  return (
    <Frame
      d={d}
      sample={
        <SampleDeck
          label={d.ui.sample}
          samples={[
            sample("A", [2, 3, 4, 1.5, 2.5, 1, 3]),
            sample("B", [1, 1.5, 2, 2.5, 4, 2, 1.5]),
            sample("C", [2, 2.5, 2, 2, 2.5, 2, 2]),
          ]}
        />
      }
    >
      <Quiz d={d} chart={Radar} />
    </Frame>
  );
}
