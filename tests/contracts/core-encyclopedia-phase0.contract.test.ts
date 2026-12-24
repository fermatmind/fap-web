import { describe, expect, it } from "vitest";
import manifest from "@/core-encyclopedia-kb/manifest.json";
import redirects from "@/core-encyclopedia-kb/redirects/jung-legacy-301-gate.json";
import provenance from "@/core-encyclopedia-kb/evidence-shards/seed-provenance.json";
import glossary from "@/core-encyclopedia-kb/terminology/trilingual-glossary.v1.json";
import { markets, projectionSchema } from "@/core-encyclopedia-kb/schemas/entities";
import { careerEvidence, readEncyclopedia, sourceList } from "@/lib/encyclopedia/content";
import { encyclopediaEntry, encyclopediaLocales, publishedJungArchetypes } from "@/lib/encyclopedia/registry";
import { ENNEAGRAM_PUBLIC_ROUTE_ENTRIES } from "@/lib/personality/enneagramPublicRoutes";
import { seedGraph } from "@/lib/encyclopedia/metadata";
import { learnSitemapEntries } from "@/lib/encyclopedia/sitemap";
import { staticEvidenceShards } from "@/lib/encyclopedia/staticAssets";
import { hasReleasedCareerInterestCode, traditionalInterestReleaseCodes } from "@/lib/career/interestReleaseCodes";
import { traditionalCombinationCodes } from "@/lib/career/interestDirectoryRoutes";
import { buildCompletePublicSitemapEntries } from "@/lib/seo/publicSitemap";
import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
import legacyInterest from "@/lib/career/interestRelease.json";

describe("Core encyclopedia manifest and Phase 0 preservation", () => {
  it("binds exactly 52 canonical trilingual page groups to complete authored data", () => {
    const paths = new Set<string>();
    expect(manifest.entries).toHaveLength(52);
    for (const entry of manifest.entries) {
      for (const locale of encyclopediaLocales) {
        const path = entry.canonicalPaths[locale];
        const data = readEncyclopedia(locale, path)!;
        expect(path).toBe("/" + locale + entry.path);
        expect(paths.has(path)).toBe(false);
        paths.add(path);
        expect(Object.keys(data.alternates).sort()).toEqual(["en", "x-default", "zh-CN", "zh-TW"]);
        expect(data.alternates["x-default"]).toBe(entry.canonicalPaths.en);
        expect(data.page.faq).toHaveLength(4);
        const copy = JSON.stringify(data.page);
        expect(copy).not.toMatch(/一九九一年|二〇〇一年|四十八[题題]|一百零五[题題]/u);
        for (const forbidden of glossary.forbidden) expect(copy).not.toMatch(new RegExp(forbidden, "iu"));
        if (locale === "zh-TW") {
          for (const forbidden of glossary.forbiddenTraditional) {
            expect(copy).not.toContain(forbidden);
          }
        }
        for (const item of data.page.blocks) {
          const count = locale === "en"
            ? (item.text.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) ?? []).length
            : (item.text.match(/\p{Script=Han}|[0-9]+/gu) ?? []).length;
          expect(count).toBeGreaterThanOrEqual(locale === "en" ? 48 : 95);
          expect(count).toBeLessThanOrEqual(locale === "en" ? 75 : 145);
          for (const question of data.page.faq) {
            expect(question.question.trim()).not.toBe(item.question.trim());
            const answer = [...question.answer];
            for (let start = 0; start + 26 <= answer.length; start++) {
              expect(item.text, question.question).not.toContain(answer.slice(start, start + 26).join(""));
            }
          }
          expect(Boolean(item.source || item.editorialExample)).toBe(true);
          const references = [
            ...(item.source ? [item.source] : []),
            ...(item.supportingSources ?? []),
          ];
          for (const source of references) {
            expect(data.seed.citations).toContain(source);
            expect(sourceList[source].url).toMatch(/^https:\/\//);
          }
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
        } else if (entry.family === "jung-archetypes" || entry.family === "enneagram") {
          expect(data.page.reflection).toHaveLength(3);
        }
      }
    }
    expect(paths.size).toBe(156);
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
            expect(item.jobZone).not.toBeNull();
            if (market === "cn") expect(item.marketFact.valueText).toBe("Unknown");
            if (market === "us") expect(item.marketFact.valueText).toMatch(/^\$[\d,]+ \/ \$[\d,]+ \/ \$[\d,]+$/u);
            if (market === "tw") {
              expect(item.marketFact.scope).toBeTruthy();
              if (["educational-guidance-and-career-counselors-and-advisors", "chemists", "purchasing-managers", "supply-chain-managers"].includes(slug)) {
                expect(item.marketFact.valueText).toBe("Unknown");
              } else {
                expect(item.marketFact.valueText).toMatch(/^NT\$[\d,]+$/u);
              }
            }
          }
        }
      }
    }
  });

  it("keeps the 37-route Jung gate and exact Traditional interest boundary", () => {
    expect(redirects).toHaveLength(37);
    expect(redirects.filter(row => row.targetReady)).toHaveLength(37);
    const readyDetails = redirects.filter(row => row.source.includes("/results/") && row.targetReady);
    expect(readyDetails).toHaveLength(36);
    expect(new Set(readyDetails.map(row => row.target)).size).toBe(36);
    expect(redirects.filter(row => !row.source.includes("/results/"))).toEqual([{
      source: "/zh-TW/tests/explore/jungian-archetype", target: "/zh-TW/tests/jung-test", targetReady: true,
    }]);
    for (const row of readyDetails) {
      expect(row.target).toBe(row.source.replace("/tests/explore/jungian-archetype/results/", "/learn/jung-archetypes/"));
      expect(encyclopediaEntry(row.target.split("/")[1], row.target)).toBeDefined();
    }
    expect(Object.keys(legacyInterest.topics).sort()).toEqual(traditionalInterestReleaseCodes.filter(code => !traditionalCombinationCodes.some(item => item === code)).sort());
    for (const candidate of ["sai", "xyz", "ias", "ais", "ase"]) expect(hasReleasedCareerInterestCode("zh-TW", candidate)).toBe(false);
    expect(hasReleasedCareerInterestCode("zh-TW", "sia")).toBe(true);
    expect(legacyInterest.topics.s.exact).toHaveLength(90);
    expect(legacyInterest.topics.s.related).toHaveLength(115);
    expect(provenance.siaPermutationSlugs.ISA).toEqual(["sociologists"]);
    for (const locale of encyclopediaLocales) {
      const jobs = manifest.entries.flatMap(entry => entry.jobs);
      const evidence = careerEvidence(locale, [...new Set(jobs)]);
      expect(new Set(evidence.map(item => item.verificationAction)).size).toBe(15);
      expect(evidence.find(item => item.jobSlug === "tutors")?.jobZone).toBe(3);
      expect(evidence.find(item => item.jobSlug === "educational-guidance-and-career-counselors-and-advisors")?.jobZone).toBe(5);
    }
    expect(glossary.jung.everyperson.en).toBe("Everyperson");
    expect(glossary.riasec.R["zh-TW"]).toBe("現實型（又稱實作型）");
    expect(glossary.riasec.S["zh-TW"]).toContain("社交型");
    expect(glossary.riasec.C["zh-TW"]).toContain("事務型");
    const learn = learnSitemapEntries();
    const existing = learn.filter(e => encyclopediaEntry(new URL(e.loc).pathname.split("/")[1],new URL(e.loc).pathname));
    expect(existing).toHaveLength(51);
    const iqPages = ["", "/70-79", "/80-89", "/90-99", "/100-109", "/110-119", "/120-129", "/130-139", "/140-149", "/150-160"];
    const expected = new Set(encyclopediaLocales.flatMap(locale => iqPages.map(end => "/" + locale + "/learn/iq" + end)));
    const paths = learn.map(entry => new URL(entry.loc).pathname);
    expect(paths.filter(path => !expected.has(path))).toHaveLength(51 + 26 * 3);
    expect(paths.filter(path => expected.has(path)).sort()).toEqual([...expected].sort());
    expect(new Set(paths).size).toBe(paths.length);
  });
  it("closes each three-member Jung motive group and every overview destination", () => {
    const archetypes = publishedJungArchetypes();
    const slugs = archetypes.map(entry => entry.slug).sort();
    expect(slugs).toEqual(Object.keys(glossary.jung).sort());
    expect(learnSitemapEntries().filter(entry => entry.loc.includes("/learn/jung-archetypes"))).toHaveLength(39);
    for (const motive of ["stability", "discovery", "change", "belonging"]) {
      expect(archetypes.filter(entry => entry.motive === motive)).toHaveLength(3);
    }
    for (const locale of encyclopediaLocales) {
      const overview = readEncyclopedia(locale, "/" + locale + "/learn/jung-archetypes")!;
      expect(Object.values(overview.page.tables[0].destinations ?? {}).sort())
        .toEqual(slugs.map(slug => "/learn/jung-archetypes/" + slug));
    }
  });

  it("gives the Enneagram overview nine local term links and a single graph FAQ", () => {
    const suffix = "/personality/enneagram";
    const paths = Array.from({ length: 9 }, (_, i) => suffix + "/type-" + (i + 1));
    for (const locale of encyclopediaLocales) {
      const path = "/" + locale + suffix;
      const data = readEncyclopedia(locale, path)!;
      const graph = seedGraph(data, locale, [{ text: data.page.title, path }])["@graph"];
      const tableLinks = data.page.tables.flatMap(table => Object.values(table.destinations ?? {}));
      expect(tableLinks.sort()).toEqual(paths);
      const set = graph.find(node => node["@type"] === "DefinedTermSet");
      expect(set?.hasDefinedTerm).toMatchObject(paths.map(typePath => ({
        "@type": "DefinedTerm",
        url: "https://fermatmind.com/" + locale + typePath,
      })));
      expect(graph.filter(node => node["@type"] === "FAQPage")).toHaveLength(1);
      expect(graph.find(node => node["@type"] === "FAQPage")?.mainEntity).toHaveLength(data.page.faq.length);
      expect(graph.some(node => node["@type"] === "Dataset")).toBe(false);
    }
  });

  it("binds all 18 adjacent Enneagram wing assets to their original URLs across three languages", () => {
    const wings = ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.filter(entry => entry.entityType === "wing");
    expect(wings).toHaveLength(18);
    const originalPaths = wings.map(({ pathSuffix }) => "/personality/enneagram" + pathSuffix);
    expect(manifest.entries.filter(entry => entry.family === "enneagram" && entry.path.includes("/wings/")).map(entry => entry.path).sort())
      .toEqual(originalPaths.sort());
    for (const wing of wings) for (const locale of encyclopediaLocales) {
      const path = "/" + locale + "/personality/enneagram" + wing.pathSuffix;
      const data = readEncyclopedia(locale, path)!;
      expect(data.seed.slug).toBe(wing.code);
      expect(data.seed.jobs).toEqual([]);
      expect(data.page.reflection).toHaveLength(3);
      expect(JSON.stringify(data.page)).toContain("105");
    }
  });

  it("adds Enneagram sitemap alternates only when CMS includes the three members", () => {
    const suffix = "/personality/enneagram";
    const url = (locale: string) => "https://fermatmind.com/" + locale + suffix;
    const alternates = { "zh-CN": url("zh"), "zh-TW": url("zh-TW"), en: url("en"), "x-default": url("en") };
    const base = [url("en"), url("zh")].map(loc => ({ loc }));
    const incomplete = buildCompletePublicSitemapEntries(base);
    expect(incomplete.find(row => row.loc === url("en"))?.alternates).toBeUndefined();
    expect(incomplete.some(row => row.loc === url("zh-TW"))).toBe(false);
    const complete = buildCompletePublicSitemapEntries([...base, { loc: url("zh-TW") }]);
    for (const loc of new Set(Object.values(alternates))) {
      expect(complete.find(row => row.loc === loc)?.alternates).toEqual(alternates);
    }
  });

  it("includes the trilingual career guides index in the career sitemap without expanding CMS child paths", () => {
    const paths = { "zh-CN": "https://fermatmind.com/zh/career/guides", "zh-TW": "https://fermatmind.com/zh-TW/career/guides",
      en: "https://fermatmind.com/en/career/guides", "x-default": "https://fermatmind.com/en/career/guides" };
    const guides = buildCompletePublicSitemapEntries([]).filter(row => new URL(row.loc).pathname.includes("/career/guides"));
    expect(guides.map(row => row.loc).sort()).toEqual([...new Set(Object.values(paths))].sort());
    expect(guides.every(row => JSON.stringify(row.alternates) === JSON.stringify(paths))).toBe(true);
  });

  it("opens exactly the 18 Traditional combinations and gives all languages reciprocal sitemap alternates", () => {
    const entries = buildCompletePublicSitemapEntries([]);
    expect(new Set(traditionalCombinationCodes)).toEqual(new Set([
      "ces", "cei", "sic", "iec", "sec", "sir", "ecr", "icr", "scr", "cer", "cir", "cre", "rac", "rce", "rcs", "cri", "eci", "sce",
    ]));
    for (const code of traditionalCombinationCodes) {
      const suffix = "/career/interests/" + code;
      const expected = { "zh-CN": `https://fermatmind.com/zh${suffix}`, "zh-TW": `https://fermatmind.com/zh-TW${suffix}`,
        en: `https://fermatmind.com/en${suffix}`, "x-default": `https://fermatmind.com/en${suffix}` };
      for (const locale of encyclopediaLocales) {
        expect(hasReleasedCareerInterestCode(locale, code)).toBe(true);
        expect(entries.find(row => row.loc === `https://fermatmind.com/${locale}${suffix}`)?.alternates).toEqual(expected);
      }
    }
    for (const code of ["sai", "xyz"]) {
      expect(hasReleasedCareerInterestCode("zh-TW", code)).toBe(false);
      expect(entries.some(row => row.loc.endsWith(`/zh-TW/career/interests/${code}`))).toBe(false);
    }
    for (const locale of ["zh", "en"]) {
      for (const suffix of ["/learn/riasec", ...["r", "i", "a", "e", "c"].map(code => "/career/interests/" + code)]) {
        expect(traditionalPath("/" + locale + suffix)).toBe("/zh-TW" + suffix);
      }
    }
    for (const locale of encyclopediaLocales) {
      const overview = readEncyclopedia(locale, `/${locale}/learn/riasec`)!;
      expect(Object.values(overview.page.tables[0].destinations ?? {}).sort())
        .toEqual(["a", "c", "e", "i", "r", "s"].map(code => "/career/interests/" + code));
    }
  });

});
