// Compare typed decimals before formatting. The 18-character input limit
// leaves at most 16 fractional places, including a leading zero and dot.
export function profileGaps(values: string[]) {
  if (
    values.length !== 4 ||
    values.some((x) => x.length > 18 || !/^\d+(?:\.\d+)?$/.test(x))
  )
    return null;
  const digits = 16;
  const unit = BigInt("10000000000000000");
  const scores = values.map((value) => {
    const [whole, fraction = ""] = value.split(".");
    return BigInt(whole + fraction.padEnd(digits, "0"));
  });
  const peak = scores.reduce((x, y) => (x > y ? x : y));
  if (peak > BigInt(100) * unit) return null;
  return scores
    .map((value, i) => {
      const delta = peak - value;
      const fraction = String(delta % unit)
        .padStart(digits, "0")
        .replace(/0+$/, "");
      const display = String(delta / unit) + (fraction ? "." + fraction : "");
      return {
        name: "DISC"[i],
        delta,
        display,
        included: delta * BigInt(4) <= BigInt(25) * unit,
      };
    })
    .sort((x, y) => (x.delta === y.delta ? 0 : x.delta < y.delta ? -1 : 1))
    .map(({ name, display, included }) => ({
      name,
      display,
      included,
      gap: Number(display),
    }));
}
export function profile(values: string[]) {
  return (
    profileGaps(values)
      ?.filter((x) => x.included)
      .map(({ name, gap }) => ({ name, gap })) ?? null
  );
}
export function code(value: string) {
  const x = value.trim().toUpperCase();
  return /^[RIASEC]{3}$/.test(x) && new Set(x).size === 3 ? x : null;
}
// Normal CDF approximation (Abramowitz & Stegun 26.2.17); invert on a bounded, symmetric domain.
function cdf(z: number): number {
  if (!z) return 0.5;
  if (z < 0) return 1 - cdf(-z);
  const t = 1 / (1 + 0.2316419 * z);
  return (
    1 -
    (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) *
      t *
      (0.31938153 +
        t *
          (-0.356563782 +
            t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  );
}
export function scale(value: string, sd: number, inverse: boolean) {
  if (
    ![15, 16, 24].includes(sd) ||
    value.length > 64 ||
    !/^\d+(\.\d+)?$/.test(value)
  )
    return null;
  // Reject a decimal outside the model even if Number would round it to the endpoint.
  const [whole, decimal = ""] = value.split(".");
  const factor = BigInt(10) ** BigInt(decimal.length);
  const exact = BigInt(whole + decimal) * BigInt(100);
  const low = inverse ? 1 : (100 - 4 * sd) * 100;
  const high = inverse ? 9999 : (100 + 4 * sd) * 100;
  if (exact < BigInt(low) * factor || exact > BigInt(high) * factor)
    return null;
  const n = Number(value);
  let z = (n - 100) / sd;
  if (inverse) {
    let a = -4,
      b = 4;
    for (let i = 0; i < 48; i++) {
      const m = (a + b) / 2;
      if (cdf(m) * 100 < n) a = m;
      else b = m;
    }
    z = n === 50 ? 0 : (a + b) / 2;
  }
  if (Math.abs(z) > 4) return null;
  return { z, score: 100 + sd * z, pr: cdf(z) * 100 };
}
