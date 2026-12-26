import { describe, expect, it } from "vitest";
import { editionOrder, order } from "@/content/iq-master/entries/order";
import { chinese } from "@/content/iq-master/entries/chinese";

describe("localized reading order", () => {
  for (const product of Object.keys(order) as (keyof typeof order)[]) {
    it(`keeps every ${product} anchor and isolates the edition`, () => {
      const guide = chinese[product].guide;
      const baseline = [...order[product]];
      const chapterOrder = [...baseline].reverse();
      expect(editionOrder(product, { ...guide, chapterOrder })).toEqual(chapterOrder);
      expect(editionOrder(product, guide)).toEqual(baseline);
      expect(editionOrder(product)).toEqual(baseline);
      for (const invalid of [
        baseline.slice(1), [...baseline, "extra"], ["unknown", ...baseline.slice(1)],
        [baseline[1], ...baseline.slice(1)],
      ]) {
        expect(() => editionOrder(product, { ...guide, chapterOrder: invalid })).toThrow(/Invalid chapter order/);
      }
    });
  }
});
