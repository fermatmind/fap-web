import { describe, expect, it } from "vitest";
import { entry as archetypes } from "@/content/tests/iq-master/entries/archetypes";
import { entry as big5 } from "@/content/tests/iq-master/entries/big5";
import { entry as career } from "@/content/tests/iq-master/entries/career";
import { entry as cognitive } from "@/content/tests/iq-master/entries/cognitive";
import { entry as disc } from "@/content/tests/iq-master/entries/disc";
import { entry as enneagram } from "@/content/tests/iq-master/entries/enneagram";
import { entry as eq } from "@/content/tests/iq-master/entries/eq";
import { entry as holland } from "@/content/tests/iq-master/entries/holland";
import { chinese } from "@/content/tests/iq-master/entries/chinese";
import { order } from "@/content/tests/iq-master/entries/order";
import { iqCopy } from "@/content/tests/iq-master/entries/iq";
import { tables } from "@/content/tests/iq-master/entries/mbti";
import { translations as en } from "@/content/tests/iq-master/entries/job.en";
import { translations as tw } from "@/content/tests/iq-master/entries/job.zh-TW";
import { translations as zh } from "@/content/tests/iq-master/entries/job.zh";
import english from "@/components/tests/mbti/copy/en.json";
import traditional from "@/components/tests/mbti/copy/zh-TW.json";
import simplified from "@/components/tests/mbti/copy/zh.json";

const products = { archetypes, big5, career, cognitive, disc, enneagram, eq, holland };

describe("core landing configuration", () => {
  for (const key of Object.keys(products) as (keyof typeof products)[]) {
    it(`keeps ${key} navigation and reading links addressable`, () => {
      const product = products[key];
      expect(new Set(order[key]).size).toBe(order[key].length);
      expect(Object.keys(product.en.navigation).sort()).toEqual(Object.keys(product["zh-TW"].navigation).sort());
      for (const edition of [chinese[key], product.en, product["zh-TW"]]) {
        expect(edition.guide.links.length).toBeGreaterThan(0);
        for (const [label, href] of edition.guide.links) {
          expect(label.trim()).toBeTruthy();
          expect(href).toMatch(/^(#|\/|https:\/\/).+/);
        }
      }
    });
  }

  it("keeps all three IQ translations including optional unit suffixes", () => {
    for (const group of Object.values(iqCopy)) {
      for (const text of Object.values(group)) {
        expect(Object.keys(text).sort()).toEqual(["en", "zh", "zh-TW"]);
        expect(text.zh.trim()).toBeTruthy();
        expect(text["zh-TW"].trim()).toBeTruthy();
      }
    }
  });

  it("keeps the same MBTI navigation targets and career associations", () => {
    const rows = [simplified, english, traditional].map(({ body }) => {
      const { nav, jobs } = tables(body);
      expect(new Set(jobs.map(([code]) => code)).size).toBe(16);
      expect(nav.every(({ label }) => label.trim())).toBe(true);
      return [nav.map(({ id }) => id), jobs.map(([code, , slug]) => [code, slug])];
    });
    expect(rows[1]).toEqual(rows[0]);
    expect(rows[2]).toEqual(rows[0]);
  });

  it("keeps the job example labels aligned with the four tasks", () => {
    for (const { JobBenefits } of [zh, en, tw]) {
      expect(JobBenefits.names).toHaveLength(4);
      expect(JobBenefits.names.every((name) => name.trim())).toBe(true);
      for (const point of JobBenefits.points) expect(point).toHaveLength(4);
    }
  });
});
