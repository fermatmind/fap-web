import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { ModularCareerComparison } from "@/components/career/ModularCareerComparison";
import { resolveFixedComparisonPair } from "@/lib/career/fixedComparisonPreview";
import { legacyModularComparisonSpecs } from "@/lib/career/modularComparisons/legacy";
import { comparisonTaskKeywords, supportsComparisonTaskPrompt } from "@/lib/career/publicGovernance";
import { isCareerAssessmentUrl, testPaths } from "@/lib/career/assessmentLinks";

it("keeps source citations distinct from duplicate assessment entries", () => {
  expect(isCareerAssessmentUrl("/en" + testPaths.mbti + "?ref=job")).toBe(true);
  expect(isCareerAssessmentUrl("https://fermatmind.com/zh-TW" + testPaths.career)).toBe(true);
  expect(isCareerAssessmentUrl("https://example.org/en" + testPaths.mbti)).toBe(false);
  expect(isCareerAssessmentUrl("/zh/career/tests")).toBe(false);
});

it("requires real, distinct context for both roles, including legacy term arrays", () => {
  expect(comparisonTaskKeywords(["check records", "resolve discrepancies"])).toBe("check records · resolve discrepancies");
  for (const invalid of [[], ["tbd"], ["valid", null], ["N/A"], "AT26-V1"]) {
    expect(comparisonTaskKeywords(invalid)).toBe("");
  }
  const spec = legacyModularComparisonSpecs[0];
  expect(supportsComparisonTaskPrompt(spec)).toBe(true);
  expect(supportsComparisonTaskPrompt({ ...spec, hero: { ...spec.hero, roleB: spec.hero.roleA } })).toBe(false);
  expect(supportsComparisonTaskPrompt({ ...spec, matrix: { ...spec.matrix, rows: [] } })).toBe(false);
});

it.each(["en", "zh", "zh-TW"] as const)("renders a single localized link per tool and denies unapproved AI links for %s", locale => {
  const spec = legacyModularComparisonSpecs.find(item => item.locale === locale)!;
  const pair = resolveFixedComparisonPair(spec.pairId)!;
  for (const eligible of [true, false, undefined]) {
    const html = renderToStaticMarkup(<ModularCareerComparison spec={spec} locale={locale} pair={pair}
      pluginFlags={spec.defaultPlugins} aiLinkEligible={eligible} />);
    const hrefs = Array.from(html.matchAll(/ href="([^"]+)"/g), match => match[1]);
    for (const id of ["riasec", "career", "ai", "mbti", "big-five"] as const) {
      expect(hrefs.filter(href => href.includes(testPaths[id]))).toEqual(
        id === "ai" && !eligible ? [] : [`/${locale}${testPaths[id]}`],
      );
    }
  }
});
