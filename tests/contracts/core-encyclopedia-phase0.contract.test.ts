import { describe, expect, it } from "vitest";
import manifest from "@/core-encyclopedia-kb/manifest.json";
import redirects from "@/core-encyclopedia-kb/redirects/jung-legacy-301-gate.json";
import provenance from "@/core-encyclopedia-kb/evidence-shards/seed-provenance.json";
import glossary from "@/core-encyclopedia-kb/terminology/trilingual-glossary.v1.json";
import { markets, projectionSchema } from "@/core-encyclopedia-kb/schemas/entities";
import { careerEvidence, readEncyclopedia, sourceList } from "@/lib/encyclopedia/content";
import { encyclopediaEntry, encyclopediaLocales } from "@/lib/encyclopedia/registry";
import { learnSitemapEntries } from "@/lib/encyclopedia/sitemap";
import { staticEvidenceShards } from "@/lib/encyclopedia/staticAssets";
import { hasReleasedCareerInterestCode, traditionalInterestReleaseCodes } from "@/lib/career/interestReleaseCodes";
import legacyInterest from "@/lib/career/interestRelease.json";

describe("Core encyclopedia phase 0", () => {
  it("binds exactly 8 canonical trilingual page groups to complete authored data", () => {
    const paths = new Set<string>();
    expect(manifest.entries).toHaveLength(8);
    for (const entry of manifest.entries) {
      for (const locale of encyclopediaLocales) {
        const path = entry.canonicalPaths[locale];
        const data = readEncyclopedia(locale, path)!;
        expect(path).toBe("/" + locale + entry.path);
        expect(paths.has(path)).toBe(false);
        paths.add(path);
        expect(Object.keys(data.alternates).sort()).toEqual(["en", "x-default", "zh-CN", "zh-Hant-TW"]);
        expect(data.alternates["x-default"]).toBe(entry.canonicalPaths.en);
        expect(data.page.faq).toHaveLength(4);
        const copy = JSON.stringify(data.page);
        for (const forbidden of glossary.forbidden) expect(copy).not.toMatch(new RegExp(forbidden, "iu"));
        if (locale === "zh-TW") {
          for (const forbidden of glossary.forbiddenTraditional) {
            expect(copy).not.toContain(forbidden);
          }
        }
        for (const item of data.page.blocks) {
          const count = locale === "en"
            ? (item.text.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) ?? []).length
            : (item.text.match(/\p{Script=Han}/gu) ?? []).length;
          expect(count).toBeGreaterThanOrEqual(locale === "en" ? 48 : 95);
          expect(count).toBeLessThanOrEqual(locale === "en" ? 75 : 145);
          expect(data.seed.citations).toContain(item.source);
          expect(sourceList[item.source].url).toMatch(/^https:\/\//);
        }
        expect(new Set(data.page.blocks.map(block => block.id)).size).toBe(data.page.blocks.length);
        for (const table of data.page.tables) {
          expect(table.rows.every(row => row.length === table.columns.length)).toBe(true);
          for (const dest of Object.values(table.destinations ?? {})) {
            expect(encyclopediaEntry(locale, "/" + locale + dest)).toBeDefined();
          }
        }
        if (data.seed.jobs.length) {
          const payload = {
            locale, family: data.seed.family, slug: data.seed.slug,
            jobs: careerEvidence(locale, data.seed.jobs), comparison: data.seed.comparison,
          };
          expect(Buffer.byteLength(JSON.stringify(payload))).toBeLessThanOrEqual(2560);
        } else {
          expect(data.page.reflection).toHaveLength(3);
        }
      }
    }
    expect(paths.size).toBe(24);
  });

  it("keeps all market shards source-bound, below 650 bytes and free of cross-market salaries", () => {
    for (const entry of manifest.entries) {
      if (entry.comparison) expect(provenance.comparisonSlugs).toContain(entry.comparison);
      for (const locale of encyclopediaLocales) {
        for (const market of markets) {
          for (const slug of entry.jobs) {
            expect(provenance.jobs).toContain(slug);
            const item = projectionSchema.parse((staticEvidenceShards[locale][market] as Record<string, unknown>)[slug]);
            expect(item.canonicalJobPath).toBe("/" + locale + "/career/jobs/" + slug);
            expect(Buffer.byteLength(JSON.stringify(item))).toBeLessThanOrEqual(650);
            expect(item.marketFact.market).toBe(market);
            if (market !== "us") expect(item.marketFact.valueText).toBe("Unknown");
          }
        }
      }
    }
  });

  it("keeps the 37-route Jung gate and exact Traditional interest boundary", () => {
    expect(redirects).toHaveLength(37);
    expect(redirects.filter(row => row.targetReady)).toHaveLength(7);
    const readyDetails = redirects.filter(row => row.source.includes("/results/") && row.targetReady);
    for (const row of readyDetails) {
      expect(row.target.endsWith("/caregiver") || row.target.endsWith("/sage")).toBe(true);
      expect(encyclopediaEntry(row.target.split("/")[1], row.target)).toBeDefined();
    }
    expect(Object.keys(legacyInterest.topics).sort()).toEqual([...traditionalInterestReleaseCodes].sort());
    for (const candidate of ["sai", "xyz", "ias", "ais", "ase"]) expect(hasReleasedCareerInterestCode("zh-TW", candidate)).toBe(false);
    expect(hasReleasedCareerInterestCode("zh-TW", "sia")).toBe(true);
    expect(glossary.jung.everyperson.en).toBe("Everyperson");
    expect(glossary.riasec.R["zh-TW"]).toBe("現實型（又稱實作型）");
    expect(glossary.riasec.S["zh-TW"]).toContain("社交型");
    expect(glossary.riasec.C["zh-TW"]).toContain("事務型");
    expect(learnSitemapEntries()).toHaveLength(12);
  });
});
