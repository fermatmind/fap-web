import { groups, languages, pilots } from "@/components/entertainment/landing/registry";
import { testPaths } from "@/lib/career/assessmentLinks";
import { isFixedComparisonPreviewEnabled } from "@/lib/career/fixedComparisonPreview";
import { listModularComparisonIndexEntries } from "@/lib/career/modularComparisons/discoverability";
import { GLOBAL_HISTORY_SLUG } from "@/lib/entertainment/global-history/config";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { isSharedDiscoverabilityDeniedPath } from "./discoverabilityExposurePolicy";
import { shouldIncludeInSitemap } from "./indexingPolicy";
import { isExcludedResult } from "./resultSearchPolicy";

// ENT110 includes three products outside the pilot and collection renderers.
const entertainment = [
  ...Object.keys(pilots), ...Object.values(groups).flat(),
  GLOBAL_HISTORY_SLUG, "tsundere-dere-type", "seven-sins-virtues-test",
];
const backendAssessments = new Set<string>([
  testPaths.mbti, testPaths["big-five"], testPaths.enneagram, testPaths.riasec, testPaths.eq, testPaths.iq,
]);
const assessments = [
  ...Object.values(testPaths), DISC_LANDING_PATH, "/tests/jung-test", "/tests/jung-cognitive-functions-test",
];
const roots = Object.keys(languages).flatMap(locale => [
  "/tests", "/career", "/career/tests", ...assessments,
  ...entertainment.map(slug => `/tests/explore/${slug}`),
].map(path => `/${locale}${path}`));

function eligible(path: string) {
  return !isExcludedResult(path) && !isSharedDiscoverabilityDeniedPath(path) && shouldIncludeInSitemap(path);
}

const publicRoots = roots.filter(eligible);
const comparisons = listModularComparisonIndexEntries()
  .map(({ locale, pairId }) => `/${locale}/career-compare/${pairId}`)
  .filter(eligible);

export function llmsDirectoryPaths(hasEntry: (path: string) => boolean) {
  // The CMS and IQ ramp decide eligibility on each surface. Never invent
  // a disabled landing or its Traditional Chinese equivalent.
  const paths = publicRoots.filter(path => {
    const suffix = path.slice(path.indexOf("/", 1));
    if (suffix === testPaths.iq) return false;
    if (!backendAssessments.has(suffix)) return true;
    return path.startsWith("/zh-TW/") && hasEntry("/en" + suffix) && hasEntry("/zh" + suffix);
  });
  return isFixedComparisonPreviewEnabled() ? [...paths, ...comparisons] : paths;
}

// Supplement existing rich entries without extra CMS requests or per-job enrichment.
export function directoryLines(lines: readonly string[], siteUrl: string, full: boolean) {
  const prefix = full ? "- URL: " : "- ";
  const seen = new Set(lines.filter(line => line.startsWith(prefix)));
  const additions = llmsDirectoryPaths(path => seen.has(prefix + siteUrl + path))
    .map(path => prefix + siteUrl + path)
    .filter(line => !seen.has(line));
  return additions.length ? ["## Public assessments and career directory", ...additions, ""] : [];
}
