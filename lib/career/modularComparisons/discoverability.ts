import type { FixedComparisonLocale } from "../fixedComparisonPreview";
import { legacyModularComparisonSpecs } from "./legacy";
import { wave3ComparisonDates } from "./wave3/metadata";

const indexEntries = [
  ...legacyModularComparisonSpecs.map(({ locale, pairId, dateModified }) => ({ locale, pairId, dateModified })),
  ...wave3ComparisonDates.map(([pairId, dateModified]) => ({ locale: "zh" as const, pairId, dateModified })),
];

const registeredPaths = new Set(indexEntries.map(({ locale, pairId }) => `${locale}/${pairId}`));

export function listModularComparisonIndexEntries(): readonly (typeof indexEntries)[number][] {
  return indexEntries;
}

export function isModularComparisonIndexable(locale: FixedComparisonLocale, pairId: string): boolean {
  return registeredPaths.has(`${locale}/${pairId}`);
}
