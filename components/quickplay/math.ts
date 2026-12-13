export function reaction(ms: number) {
  return ms < 100 ? "early" : ms >= 3000 ? "late" : "valid";
}
export function summary(v: number[]) {
  const a = [...v].sort((x, y) => x - y),
    m = Math.floor(a.length / 2);
  return {
    median: (a[m] + a[a.length - 1 - m]) / 2,
    mean: a.reduce((x, y) => x + y, 0) / a.length,
    best: a[0],
    spread: a[a.length - 1] - a[0],
  };
}
export function phase(ms: number, seconds: number) {
  return ms < seconds * 1000
    ? "run"
    : ms < seconds * 1000 + 1500
      ? "lock"
      : "done";
}
export function speed(times: number[], seconds: number) {
  const buckets = Array<number>(seconds).fill(0);
  let peak = 0,
    left = 0;
  const valid = times.filter((x) => x >= 0 && x < seconds * 1000);
  valid.forEach((x, i) => {
    buckets[Math.floor(x / 1000)]++;
    while (x - valid[left] >= 1000) left++;
    peak = Math.max(peak, i - left + 1);
  });
  const first = buckets[0] + buckets[1],
    last = buckets[seconds - 2] + buckets[seconds - 1],
    rate = valid.length / seconds;
  return {
    buckets,
    peak,
    rate,
    cpm: rate * 60,
    change: seconds >= 5 && first ? ((last - first) * 100) / first : null,
  };
}
export function compare(a: number[], b: number[]) {
  const same: number[] = [],
    diff: number[] = [];
  a.forEach((v, i) => (v === b[i] ? same : diff).push(i));
  return { same, diff, percent: Math.round((100 * same.length) / a.length) };
}
