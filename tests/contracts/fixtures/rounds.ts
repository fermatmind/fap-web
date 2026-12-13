import reaction from "@/components/rounds/reaction.json";
import clicksBook from "@/components/rounds/clicks.json";
import picks from "@/components/rounds/picks.json";
import boardBook from "@/components/rounds/board.json";
export const books = { ...reaction, ...clicksBook, ...picks, ...boardBook };
import { signature, score } from "@/components/autobattler/logic";
import { points } from "@/components/autobattler/model.json";
import cards from "@/components/quickplay/cards.json";
import {
  board,
  choices,
  reflex,
  clicks,
  tags,
  themes,
  type Match,
} from "@/components/rounds/match";
export function fixtures() {
  const items: { input: unknown; m: Match }[] = [];
  for (const v of [
    [0, 1, 2, 3, 4],
    [4, 3, 2, 1, 0],
    [4, 0, 1, 2, 3],
    [3, 0, 1, 2, 4],
    [1, 0, 4, 3, 2],
    [1, 4, 0, 3, 2],
  ])
    for (const gap of [5, 12, 30])
      for (const early of [0, 1]) {
        const times = v.map((x) => 250 + x * gap);
        items.push({ input: { times, early }, m: reflex(times, early) });
      }
  for (const sec of [1, 5, 10, 15, 30, 60])
    for (let i = 0; i < (sec === 1 ? 1 : 7); i++) {
      const b = Array<number>(sec).fill(5);
      if (sec > 1) {
        if (i === 0) b[sec - 1] = 0;
        if (i === 1) b[1] = 0;
        if (i === 2) b[sec - 1] = 7;
        if (i === 3) b[sec - 1] = 3;
        if (i === 4) b[2] = 10;
        if (i === 6) b[2] = 3;
      }
      const times = b.flatMap((n, s) =>
        Array.from(
          { length: n },
          (_, k) => s * 1000 + Math.floor((k * 1000) / n),
        ),
      );
      items.push({ input: { times, sec }, m: clicks(times, sec) });
    }
  for (let x = 0; x <= 6; x++)
    for (let y = 0; y < (x === 6 ? 1 : 6); y++) {
      const pool: { id: string }[] = [],
        a: number[] = [];
      for (const k of x === 6
        ? "----------"
        : themes[x].repeat(5) +
          (x === y ? "-----" : themes[y].repeat(3) + "--")) {
        const j = tags.findIndex(
          (t, i) =>
            (k === "-" || t[0] !== t[1]) &&
            t.includes(k) &&
            !pool.includes(cards[i]),
        );
        pool.push(cards[j]);
        a.push(tags[j].indexOf(k));
      }
      items.push({
        input: { pool: pool.map((t) => t.id), a },
        m: choices(pool, a, []),
      });
    }
  for (const n of [10, 20])
    for (const hits of [0, 1, 3, 5, 7, 10]) {
      const first = Array<number>(n).fill(0),
        a = first.map((_, i) => Number(i >= (hits * n) / 10));
      items.push({
        input: { first, a, pool: cards.slice(0, n).map((c) => c.id) },
        m: choices(cards, a, first),
      });
    }
  for (let i = 0; i <= 10; i++)
    for (let axis = 0; axis < (i === 10 ? 1 : 6); axis++) {
      const a = points.map((s, j) =>
        s.indexOf(
          String(
            i === 10 || (j < 6 && j !== axis) ? 1 : 1 + signature(i)[j % 6],
          ),
        ),
      );
      items.push({ input: a, m: board(score(a)) });
    }
  return items;
}
