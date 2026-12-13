import model from "./model.json";
import type pack from "./en.json";
export type Pack = typeof pack;
export const ids = "ABCDEFGHIJ";
export const slug = "autobattler-playstyle-quiz";
export const signature = (i: number) =>
  [...model.directions[i]].map((x) => (x === "+" ? 1 : -1));
export function score(answers: number[]) {
  if (answers.length !== 18 || answers.some((a) => ![0, 1, 2].includes(a)))
    throw Error("Incomplete round");
  const values = Array<number>(6).fill(0);
  answers.forEach((a, i) => {
    values[i % 6] += Number(model.points[i][a]);
  });
  const rank = model.directions
    .map((_, i) => {
      const parts = signature(i).map((p, k) => p * (values[k] - 3));
      return { i, total: parts.reduce((a, b) => a + b, 0), parts };
    })
    .sort((a, b) => {
      if (a.total !== b.total) return b.total - a.total;
      for (let k = 0; k < 6; k++)
        if (a.parts[k] !== b.parts[k]) return b.parts[k] - a.parts[k];
      return a.i - b.i;
    });
  const examples = values
    .map((v, k) => ({ k, offset: v - 3 }))
    .filter((x) => x.offset)
    .sort((a, b) => Math.abs(b.offset) - Math.abs(a.offset))
    .slice(0, 2)
    .map(({ k, offset }) =>
      answers.findIndex(
        (a, i) =>
          i % 6 === k && model.points[i][a] === (offset > 0 ? "2" : "0"),
      ),
    );
  return {
    values,
    examples,
    main: examples.length ? rank[0].i : -1,
    second: rank[1].i,
    ties: rank.filter((x) => x.total === rank[0].total).length,
  };
}
export function compare(c: Pack, a: number, b: number) {
  if (!ids[a] || !ids[b]) throw Error("Pick both titles");
  if (a === b) return { duo: 1, rival: 1, lines: c.same[a] };
  const key = ids[Math.min(a, b)] + ids[Math.max(a, b)];
  const matches = (k: string) => k === key || k === key[1] + key[0];
  const axis = model.pairs.findIndex((list) => list.some(matches));
  const [x, y] = model.pairs[axis].find(matches)!;
  const d = signature(a).filter((p, k) => p !== signature(b)[k]).length;
  const special = [0, 2].map(
    (i) => c.special.find((row) => matches(row[i]))?.[i + 1],
  );
  const lines = c.roles[axis].map(
    (line, i) =>
      special[i]?.replace(
        /\b[A-J]\b/g,
        (id) => c.profiles[ids.indexOf(id)].name,
      ) ??
      line.replace(
        /\b[XY]\b/g,
        (id) => c.profiles[ids.indexOf(id === "X" ? x : y)].name,
      ),
  );
  return {
    duo: special[0] ? 5 : Math.max(1, 4 - Math.abs(3 - d)),
    rival: special[1] ? 5 : Math.min(4, 1 + Math.floor(d / 2)),
    lines,
  };
}
export function picks(c: Pack, i: number) {
  return [0, 2].map((col) =>
    ids.indexOf(
      c.special
        .find((row) => row[col].includes(ids[i]))!
        [col].replace(ids[i], ""),
    ),
  );
}
