import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { AnswerReadings } from "@/components/questionnaires/mental122/AnswerReadings";
import { score } from "@/components/questionnaires/mental122/score";

it.each([0, 1, 2])(
  "shows each choice once and reconciles scene totals in locale %i",
  (l) => {
    for (const a of [
      Array(30).fill("2"),
      Array(30).fill("4"),
      Array.from({ length: 30 }, (_, i) => String(i % 2 ? 0 : 4)),
      Array.from({ length: 30 }, (_, i) => String(i % 2 ? 4 : 0)),
    ]) {
      const wrapper = document.createElement("div");
      wrapper.innerHTML = renderToStaticMarkup(
        <AnswerReadings a={a} l={l} t={(s: string) => s.split("|")[l]} />,
      );
      const ids = Array.from(wrapper.querySelectorAll(".sceneRow b"), (el) =>
        Number(el.textContent?.slice(1, 3)),
      );
      expect(ids.sort((x, y) => x - y)).toEqual(
        Array.from({ length: 30 }, (_, i) => i + 1),
      );
      const values = Array.from(
        wrapper.querySelectorAll("h3 + p strong"),
        (el) => parseFloat(el.textContent || ""),
      );
      expect(values).toHaveLength(5);
      const { t, u } = score(a);
      expect(
        Math.abs(values.reduce((v, n) => v + n, 60) - (33 * t + 28 * u) / 30),
      ).toBeLessThan(0.026);
    }
  },
);
