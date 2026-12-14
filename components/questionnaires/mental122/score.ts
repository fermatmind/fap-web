import spec from "./spec.json";
const [ref, anchors] = spec as [number[], number[][]];
export function convert(t: number, u: number) {
  const x = 33 * t + 28 * u;
  for (let i = 1; i < anchors.length; i++) {
    const [a, b] = anchors[i - 1],
      [c, d] = anchors[i];
    if (x <= 30 * c)
      return (
        b + Math.floor(((x - 30 * a) * (d - b) + 15 * (c - a)) / (30 * (c - a)))
      );
  }
  throw Error("out of range");
}
export function score(a: readonly string[]) {
  if (
    a.length !== 30 ||
    Array.from(a).some((v) => typeof v !== "string" || !/^[0-4]$/.test(v))
  )
    throw Error("incomplete");
  let t = 0,
    u = 0;
  a.forEach((v, i) => {
    const p = i % 2 ? Number(v) : 4 - Number(v);
    if (ref.includes(i + 1)) t += p;
    else u += p;
  });
  return { t, u, age: convert(t, u) };
}
