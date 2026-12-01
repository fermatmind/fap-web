import { legacyModularComparisonSpecs } from "./legacy";
import { wave3ComparisonDates } from "./wave3/metadata";

const indexEntries = [
  ...legacyModularComparisonSpecs.map(({ locale, pairId, dateModified }) => ({ locale, pairId, dateModified })),
  ...wave3ComparisonDates.map(([pairId, dateModified]) => ({ locale: "zh" as const, pairId, dateModified })),
];

export function listModularComparisonIndexEntries(): readonly (typeof indexEntries)[number][] {
  return indexEntries;
}
