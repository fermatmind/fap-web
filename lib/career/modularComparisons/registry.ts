import type { FixedComparisonLocale } from "../fixedComparisonPreview";
import type { ModularComparisonSpec } from "../modularComparison";
import { legacyModularComparisonSpecs } from "./legacy";
import { wave3Wave4ComparisonSpecs } from "./wave3-wave4/index";
import { wave3ComparisonSpecs } from "./wave3/index";

const MODULAR_COMPARISON_SPECS: readonly ModularComparisonSpec[] = [
  ...legacyModularComparisonSpecs,
  ...wave3ComparisonSpecs,
  ...wave3Wave4ComparisonSpecs,
];

const specsByUrl = new Map(MODULAR_COMPARISON_SPECS.map((spec) => [`${spec.locale}/${spec.pairId}`, spec]));

export function listModularComparisonSpecs(): readonly ModularComparisonSpec[] {
  return MODULAR_COMPARISON_SPECS;
}

export function getModularComparisonSpec(
  locale: FixedComparisonLocale,
  pairId: string
): ModularComparisonSpec | null {
  return specsByUrl.get(`${locale}/${pairId}`) ?? null;
}
