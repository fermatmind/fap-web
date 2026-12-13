import { summary, speed, compare } from "../quickplay/math";
export type Family = "R" | "C" | "W" | "D" | "T";
export function pick(f: Family, row: number, col = 0) {
  return { f, row, col, id: f + row + "-" + col };
}
export type Match = ReturnType<typeof pick>;
export function reflex(v: number[], early: number) {
  const { median, spread, best } = summary(v);
  const lo = v.indexOf(best),
    hi = v.indexOf(Math.max(...v));
  const row = !spread
    ? 5
    : lo === 0
      ? 0
      : lo === 4
        ? 1
        : hi === 0
          ? 2
          : hi === 4
            ? 3
            : lo < hi
              ? 4
              : 5;
  return pick(
    "R",
    row,
    (spread * 10 <= median ? 0 : spread * 4 <= median ? 1 : 2) +
      (early ? 3 : 0),
  );
}
export function clicks(times: number[], seconds: number) {
  const { buckets: b, change, rate } = speed(times, seconds);
  if (seconds === 1) return pick("C", 7);
  const row =
    b[b.length - 1] === 0
      ? 0
      : b.includes(0)
        ? 1
        : (change ?? 0) >= 20
          ? 2
          : (change ?? 0) <= -20
            ? 3
            : Math.max(...b) >= rate * 1.5
              ? 4
              : Math.max(...b) - Math.min(...b) <= 1
                ? 5
                : 6;
  return pick("C", row, [5, 10, 15, 30, 60].indexOf(seconds));
}
// Creative expression, bonding, comfort, planning, adventure, inquiry.
// A dash means this option does not carry a defensible theme.
export const tags = [
  "--",
  "--",
  "--",
  "--",
  "aa",
  "ap",
  "cv",
  "--",
  "--",
  "bb",
  "a-",
  "vc",
  "ab",
  "--",
  "--",
  "--",
  "aa",
  "-v",
  "--",
  "ca",
  "ia",
  "pi",
  "-c",
  "cv",
  "bv",
  "ib",
  "cc",
  "vi",
  "ba",
  "pv",
  "vi",
  "ii",
  "pb",
  "b-",
  "ii",
  "pa",
  "av",
  "ip",
  "pv",
  "a-",
  "pv",
  "bb",
  "bb",
  "ib",
  "pb",
  "vv",
  "bb",
  "ba",
  "iv",
  "bp",
  "ib",
  "aa",
  "vb",
  "bb",
  "bb",
  "aa",
  "vp",
  "bc",
  "vp",
  "pb",
  "ab",
  "cv",
  "pb",
  "ca",
  "-c",
  "ib",
  "cv",
  "bc",
  "pa",
  "-p",
  "cb",
  "vi",
  "pa",
  "pc",
  "-b",
  "cb",
  "cb",
  "cb",
  "ca",
  "aa",
  "ai",
  "-i",
  "cc",
  "cc",
  "pa",
  "ap",
  "cp",
  "ip",
  "pv",
  "pb",
  "vi",
  "cv",
  "vi",
  "aa",
  "--",
  "--",
  "ip",
  "ib",
  "cp",
  "cb",
  "vv",
  "pv",
  "cp",
  "vv",
  "ib",
  "cc",
  "vv",
  "ii",
  "cv",
  "av",
  "cv",
  "pc",
  "cp",
  "vv",
  "ia",
  "ci",
  "ap",
  "-c",
  "bb",
  "vi",
];
export function tag(id: string, answer: number) {
  const pair = tags[Number(id.slice(1)) - 1];
  return pair[0] === pair[1] ? "-" : pair[answer];
}
export const themes = "abcpvi";
export function choices(pool: { id: string }[], a: number[], first: number[]) {
  const counts = Array<number>(6).fill(0);
  a.forEach((v, i) => {
    const k = themes.indexOf(tag(pool[i].id, v));
    if (k >= 0) counts[k]++;
  });
  if (first.length) {
    const { percent } = compare(first, a);
    return {
      ...pick(
        "D",
        percent === 100
          ? 5
          : percent >= 70
            ? 4
            : percent >= 50
              ? 3
              : percent >= 30
                ? 2
                : percent
                  ? 1
                  : 0,
        a.length === 20 ? 1 : 0,
      ),
      counts,
    };
  }
  const [x, y, z] = [0, 1, 2, 3, 4, 5].sort((i, j) => counts[j] - counts[i]);
  const result =
    counts[x] < 2 || counts[x] === counts[y]
      ? pick("W", 6)
      : pick("W", x, counts[y] === counts[z] ? x : y);
  return { ...result, counts };
}
export function board(result: { main: number; values: number[] }) {
  const dist = result.values.map((x) => Math.abs(x - 3));
  return result.main < 0
    ? pick("T", 10)
    : pick("T", result.main, dist.indexOf(Math.max(...dist)));
}
