import type { FixedComparisonLocale } from "../fixedComparisonPreview";
import { legacyModularComparisonDates } from "./legacyMetadata";
import { wave3Wave4ComparisonDates } from "./wave3-wave4/metadata";
import { wave3ComparisonDates } from "./wave3/metadata";

const indexEntries = [
  ...legacyModularComparisonDates.map(([locale, pairId, dateModified]) => ({ locale, pairId, dateModified })),
  ...wave3ComparisonDates.map(([pairId, dateModified]) => ({ locale: "zh" as const, pairId, dateModified })),
  ...wave3Wave4ComparisonDates.map(([locale, pairId, dateModified]) => ({ locale, pairId, dateModified })),
];

const indexEntriesByPath = new Map(indexEntries.map((entry) => [`${entry.locale}/${entry.pairId}`, entry]));

export function getModularComparisonIndexEntry(locale: FixedComparisonLocale, pairId: string) {
  return indexEntriesByPath.get(`${locale}/${pairId}`) ?? null;
}

export function listModularComparisonIndexEntries(): readonly (typeof indexEntries)[number][] {
  return indexEntries;
}
