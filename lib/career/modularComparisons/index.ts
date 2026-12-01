import type { FixedComparisonLocale } from "../fixedComparisonPreview";
import type { ModularComparisonSpec } from "../modularComparison";
import { legacyModularComparisonSpecs } from "./legacy";
import { wave3ComparisonSpecs } from "./wave3/index";

const MODULAR_COMPARISON_SPECS: readonly ModularComparisonSpec[] = [
  ...legacyModularComparisonSpecs,
  ...wave3ComparisonSpecs,
];

export function listModularComparisonSpecs(): readonly ModularComparisonSpec[] {
  return MODULAR_COMPARISON_SPECS;
}

export function getModularComparisonSpec(
  locale: FixedComparisonLocale,
  pairId: string
): ModularComparisonSpec | null {
  return MODULAR_COMPARISON_SPECS.find((spec) => spec.locale === locale && spec.pairId === pairId) ?? null;
}
