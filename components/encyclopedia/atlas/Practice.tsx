"use client";
import { Example } from "./Example";
import { useState } from "react";
import { profileGaps, scale, code } from "./math";
export type Drill = {
  mode: string;
  rows: string[][];
  labels: string[];
  figure?: string;
  destinations?: string[];
};
export function Practice({
  mode,
  rows,
  labels: l,
  figure,
  destinations,
}: Drill) {
  const [a, A] = useState(0),
    [b, B] = useState(1),
    [values, V] = useState(["80", "75", "70", "60"]),
    [text, T] = useState(mode === "code" ? "IAR" : "115"),
    [sd, S] = useState(15);
  const input = (name: string) => (
    <label>
      {name}
      <input
        autoComplete="off"
        maxLength={18}
        value={text}
        onChange={(e) => T(e.target.value)}
      />
    </label>
  );
  let controls, result;
  if (mode === "profile") {
    const gaps = profileGaps(values);
    const group = gaps?.filter((x) => x.included);
    const outside = gaps?.filter((x) => !x.included);
    const describe = (x: { name: string; display: string }) =>
      x.name + " (Δ " + x.display + ")";
    controls = values.map((x, i) => (
      <label key={i}>
        {"DISC"[i]}
        <input
          inputMode="decimal"
          autoComplete="off"
          maxLength={18}
          value={x}
          onChange={(e) =>
            V(values.map((v, j) => (j === i ? e.target.value : v)))
          }
        />
      </label>
    ));
    result = group ? (
      <>
        {l[1]} {group.map(describe).join(" · ")} —{" "}
        {group.filter((x) => x.gap === 0).length > 1 ? l[2] : l[3]}
        {outside?.length ? (
          <span className="block">
            {l[4]} {outside.map(describe).join(" · ")}
          </span>
        ) : null}
      </>
    ) : (
      l[0]
    );
  } else if (mode === "scale") {
    const r = scale(text, sd, a === 1);
    controls = (
      <>
        <label>
          {l[1]}
          <select
            value={a}
            onChange={(e) => {
              A(+e.target.value);
              T("");
            }}
          >
            <option value={0}>{l[2]}</option>
            <option value={1}>{l[3]}</option>
          </select>
        </label>
        <label>
          SD
          <select value={sd} onChange={(e) => S(+e.target.value)}>
            {[15, 16, 24].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        {input(l[a + 2])}
      </>
    );
    result = r ? (
      <>
        {a ? "Φ⁻¹(" + text + "/100)" : "(" + text + " − 100) / " + sd} ≈{" "}
        {r.z.toFixed(4)} →{" "}
        {a
          ? "100 + z × " + sd + " ≈ " + r.score.toFixed(2)
          : "100 × Φ(z) ≈ " + r.pr.toFixed(4)}{" "}
        · {l[4]}
      </>
    ) : text.includes("/") ? (
      l[5]
    ) : /[%％]/.test(text) ? (
      l[6]
    ) : (
      l[0]
    );
  } else if (mode === "code") {
    const c = code(text);
    controls = (
      <>
        {input(l[1])}
        {[0, 1].map((i) => (
          <button
            type="button"
            key={i}
            disabled={!c}
            onClick={() =>
              c && T(c.slice(0, i) + c[i + 1] + c[i] + c.slice(i + 2))
            }
          >
            {l[i + 2]}
          </button>
        ))}
      </>
    );
    result = c
      ? Array.from(c, (k, i) => (
          <span className="block" key={k}>
            {i + 1}. {rows["RIASEC".indexOf(k)].slice(0, 2).join(" · ")}
          </span>
        ))
      : l[0];
  } else if (mode === "contrast") {
    controls = (
      <button type="button" onClick={() => A(1 - a)}>
        {l[0]}
      </button>
    );
    result = [a, 1 - a, 2].map((i) => (
      <span key={i} className="block">
        <strong>{rows[i][0]}</strong> · {rows[i].slice(1).join(" ")}
      </span>
    ));
  } else if (mode === "pair") {
    controls = [a, b].map((v, i) => (
      <label key={i}>
        {l[i]}
        <select value={v} onChange={(e) => (i ? B : A)(+e.target.value)}>
          {rows.map(([name], j) => (
            <option disabled={j === (i ? a : b)} key={name} value={j}>
              {name}
            </option>
          ))}
        </select>
      </label>
    ));
    result = [a, b].map((i, position) => (
      <span className="block" key={i}>
        {l[position + 2]}{" "}
        <strong>
          {destinations?.[i] ? (
            <a href={destinations[i]} className="underline">
              {rows[i][0]}
            </a>
          ) : (
            rows[i][0]
          )}
        </strong>{" "}
        · {rows[i].slice(1).join(" ")}
      </span>
    ));
  } else {
    controls = rows.map(([name], i) => (
      <button
        type="button"
        key={name}
        aria-pressed={i === a}
        onClick={() => A(i)}
      >
        {name}
      </button>
    ));
    result =
      mode === "reveal" ? (
        <Example
          hideSolution
          key={a}
          title={l[0]}
          steps={rows[a].slice(1)}
          figure={a === 0 ? figure : undefined}
        />
      ) : (
        rows[a].slice(1).join(" ")
      );
  }
  return (
    <div
      data-practice={mode}
      className="my-5 rounded-2xl bg-slate-50 p-5 leading-8"
    >
      <div className="flex flex-wrap items-end gap-3 [&_label]:grid [&_label]:max-w-full [&_input]:w-28 [&_input]:rounded-lg [&_input]:border [&_input]:bg-white [&_input]:px-3 [&_select]:rounded-lg [&_select]:border [&_select]:bg-white [&_select]:px-2 [&_button]:rounded-lg [&_button]:border [&_button]:px-3 [&_button[aria-pressed=true]]:bg-blue-700 [&_button[aria-pressed=true]]:text-white [&_input]:min-h-11 [&_button]:min-h-11 [&_select]:min-h-11">
        {controls}
      </div>
      {mode === "reveal" ? (
        <div aria-live="polite">
          <output>{rows[a][0]}</output>
          {result}
        </div>
      ) : (
        <output
          className="mt-4 block break-words border-t pt-4"
          aria-live="polite"
        >
          {result}
        </output>
      )}
    </div>
  );
}
