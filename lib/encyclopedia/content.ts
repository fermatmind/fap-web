import provenance from "@/core-encyclopedia-kb/evidence-shards/seed-provenance.json";
import manifest from "@/core-encyclopedia-kb/manifest.json";
import citations from "@/core-encyclopedia-kb/citations/authoritative-sources.v1.json";
import glossary from "@/core-encyclopedia-kb/terminology/trilingual-glossary.v1.json";
import { pageSchema, projectionSchema, seedSchema, type Market } from "@/core-encyclopedia-kb/schemas/entities";
import { encyclopediaAlternates, encyclopediaEntry, type EncyclopediaLocale } from "./registry";
import { localizedSeedFiles, staticEvidenceShards } from "./staticAssets";

export const editorialDate = manifest.modified;
export const sourceList: Record<string, { title: string; url: string }> = citations;
export const archetypeTerms = glossary.jung;
export const riasecTerms = glossary.riasec;

export function readEncyclopedia(locale: EncyclopediaLocale, path: string) {
  const registered = encyclopediaEntry(locale, path);
  if (!registered) return;
  const seed = seedSchema.parse(registered);
  const lookup = seed.term === "set" ? seed.id : seed.slug;
  const page = pageSchema.parse(localizedSeedFiles[[lookup, locale].join(":")]);
  return { seed, page, alternates: encyclopediaAlternates(registered) };
}

export function careerEvidence(locale: EncyclopediaLocale, slugs: string[]) {
  return slugs.map((slug) => {
    const project = (market: Market) => projectionSchema.parse(
      (staticEvidenceShards[locale][market] as Record<string, unknown>)[slug],
    );
    const { marketFact: us, ...common } = project("us");
    const fact = ({ valueText, statPeriod, scope }: typeof us) => [valueText, statPeriod, scope] as const;
    // Send the common occupation fields once. Market-specific facts stay isolated on disk.
    const facts = { us: fact(us), tw: fact(project("tw").marketFact), cn: fact(project("cn").marketFact) };
    return { ...common, facts };
  });
}
export type EvidenceCardItem = ReturnType<typeof careerEvidence>[number];

export const siaPermutationSlugs = provenance.siaPermutationSlugs;
