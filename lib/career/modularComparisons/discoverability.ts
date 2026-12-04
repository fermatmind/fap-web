import type { FixedComparisonLocale } from "../fixedComparisonPreview";
import { wave3Wave4ComparisonDates } from "./wave3-wave4/metadata";
import { legacyModularComparisonSpecs } from "./legacy";
import { wave3ComparisonDates } from "./wave3/metadata";

const indexEntries = [
  ...legacyModularComparisonSpecs.map(({ locale, pairId, dateModified }) => ({ locale, pairId, dateModified })),
  ...wave3ComparisonDates.map(([pairId, dateModified]) => ({ locale: "zh" as const, pairId, dateModified })),
  ...wave3Wave4ComparisonDates.map(([locale, pairId, dateModified]) => ({ locale, pairId, dateModified })),
];

const indexablePaths = new Set(indexEntries.map(({ locale, pairId }) => `${locale}/${pairId}`));

export function isModularComparisonIndexable(locale: FixedComparisonLocale, pairId: string): boolean {
  return indexablePaths.has(`${locale}/${pairId}`);
}

export function listModularComparisonIndexEntries(): readonly (typeof indexEntries)[number][] {
  return indexEntries;
}
