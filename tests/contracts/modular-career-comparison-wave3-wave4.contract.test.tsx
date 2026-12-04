import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ModularCareerComparison } from "@/components/career/ModularCareerComparison";
import { resolveFixedComparisonPair } from "@/lib/career/fixedComparisonPreview";
import { pruneModularComparisonSpec } from "@/lib/career/modularComparison";
import { wave3Wave4ComparisonSpecs } from "@/lib/career/modularComparisons/wave3-wave4";

it.each(wave3Wave4ComparisonSpecs)("renders $locale/$pairId with available plugins", (source) => {
  const pair = resolveFixedComparisonPair(source.pairId);
  if (!pair) throw new Error(`Missing fixed pair: ${source.pairId}`);
  const pluginFlags = { ai: true, thirtyDay: true };
  const spec = pruneModularComparisonSpec(source, pluginFlags);
  const markup = renderToStaticMarkup(
    <ModularCareerComparison spec={spec} locale={spec.locale} pair={pair} pluginFlags={pluginFlags} />,
  );
  expect(markup.includes("data-fixed-comparison-faq")).toBe(true);
});
