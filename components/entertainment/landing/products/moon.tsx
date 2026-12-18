"use client";
import { useInteractive } from "@/components/entertainment/landing/useInteractive";
import { ShareTest } from "../ShareTest";
import { useState, useMemo } from "react";
import { handoff } from "@/components/entertainment/landing/handoff";
import { SampleDeck } from "@/components/entertainment/landing/SampleDeck";
import { Frame } from "./frame";
import { Quiz } from "./quiz";
import type { PageData } from "./model";
function Moon({ angle }: { angle: number }) {
  const side = angle <= 180 ? 1 : 0;
  const radius = 76 * Math.cos((angle * Math.PI) / 180);
  return (
    <svg viewBox="0 0 200 200" width="244" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#182146" />
      <circle cx="100" cy="100" r="76" fill="#343c5e" />
      <path
        fill="#ffdc8d"
        d={`M100 24 A76 76 0 0 ${side} 100 176 A${Math.abs(radius).toFixed(5)} 76 0 0 ${radius >= 0 ? 1 - side : side} 100 24`}
      />
    </svg>
  );
}
export function Page({ data: d }: { data: PageData }) {
  const ready = useInteractive();
  const u = d.ui,
    names = u.phases.split("|");
  const [angle, show] = useState<number>(),
    [error, fail] = useState(false),
    [quiz, open] = useState(false);
  const bridge = useMemo(
    () =>
      handoff(
        "calculator",
        d.canonical,
        (a) => a.length === 1 && Number.isFinite(Date.parse(a[0])),
      ),
    [d],
  );
  async function calculate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    fail(false);
    try {
      bridge.save([String(new FormData(e.currentTarget).get("date"))]);
      const [date] = bridge.consume();
      const { MoonPhase } = await import("astronomy-engine");
      show(MoonPhase(new Date(date + "T12:00:00Z")));
    } catch {
      fail(true);
    }
  }
  function card(i: number) {
    return {
      id: String(i),
      label: names[i],
      body: (
        <figure>
          <Moon angle={45 * i} />
          <figcaption>{names[i]}</figcaption>
        </figure>
      ),
    };
  }
  return (
    <Frame
      d={{
        ...d,
        title: u.lunar,
        minutes: 0,
        intro: u.moonIntro,
        formula: u.moonMethod + " " + d.formula,
        facts: d.intro,
        faq: d.editorial ? d.faq : [[u.howMoon, u.moonMethod], ...d.faq],
      }}
      sample={
        <SampleDeck
          label={u.sample}
          samples={[card(1), card(2), card(4), card(6)]}
        />
      }
    >
      <form onSubmit={calculate}>
        <label htmlFor="date">{u.date}</label>
        <input
          disabled={!ready}
          name="date"
          id="date"
          required
          type="date"
          min="1900-01-01"
          max="2100-12-31"
          onChange={() => show(undefined)}
        />
        <button disabled={!ready}>{u.calc}</button>
        {error && <p role="alert">{u.failed}</p>}
        {angle !== undefined && (
          <figure>
            <Moon angle={angle} />
            <output data-finished>
              {names[Math.round(angle / 45) % 8]} · {angle.toFixed(2)}°
            </output>
            <ShareTest data={d} />
          </figure>
        )}
        <button
          type="button"
          disabled={!ready}
          data-original
          aria-expanded={quiz}
          onClick={() => open(!quiz)}
        >
          {u.original}
        </button>
      </form>
      {quiz && <Quiz d={d} />}
    </Frame>
  );
}
