import { roundGuide } from "@/lib/entertainment/roundGuides";
import { isFixedComparisonPreviewEnabled } from "@/lib/career/fixedComparisonPreview";
import { getModularComparisonIndexEntry } from "@/lib/career/modularComparisons/discoverability";
import { legacyModularComparisonDates } from "@/lib/career/modularComparisons/legacyMetadata";
import { encyclopediaEntry } from "@/lib/encyclopedia/registry";
import { entertainmentReaderPath, migratedPlaySlugs } from "@/lib/entertainment/playRoutes.mjs";
import { type DisplayLocale } from "@/lib/i18n/locales";
import { traditionalPath } from "@/lib/i18n/traditionalRoutes";
import { isTraditionalTopicPath } from "@/lib/i18n/traditionalTopicPaths";
import { getTraditionalPublicAssetRoute, isTraditionalMbtiDetailPath } from "@/lib/personality/traditionalPublicAssetRoutes";
import questionnaireCatalog from "@/lib/questionnaires/catalog.json";

const protectedComparisonPaths = new Set(
  legacyModularComparisonDates.map(([locale, pairId]) => `/${locale}/career-compare/${pairId}`),
);
const protectedExpansionPaths = new Set([
  "/zh-TW/personality/infj",
  "/en/tests/explore/tsundere-dere-type",
  ...["en", "zh", "zh-TW"].flatMap((locale) => [
    `/${locale}/tests/explore/global-history-quiz`,
    `/${locale}/tests/play/global-history-quiz`,
  ]),
]);
const exploreSlugs = new Set(questionnaireCatalog.filter(({ collection }) => collection === "explore").map(({ slug }) => slug));
const playSlugs = new Set<string>(migratedPlaySlugs);

export function isProtectedReleasePath(path: string): boolean {
  return protectedExpansionPaths.has(path) || protectedComparisonPaths.has(path);
}

/** Resolve registered public entries that are outside the legacy refresh patterns. */
export function registeredReleasePath(path: string): string | null {
  const match = /^\/(en|zh|zh-TW)(\/.*)$/.exec(path);
  if (!match) return null;
  const locale = match[1] as DisplayLocale;
  const suffix = match[2];

  const pair = /^\/career-compare\/([a-z0-9-]+)$/.exec(suffix)?.[1];
  if (pair) {
    return isFixedComparisonPreviewEnabled() && getModularComparisonIndexEntry(locale, pair) ? path : null;
  }

  if (suffix === "/career/compare" || suffix === "/learn/riasec"
    || (suffix.startsWith("/learn/") && encyclopediaEntry(locale, path))) return path;

  if (locale === "zh-TW" && (
    suffix === "/personality" || getTraditionalPublicAssetRoute(path) || isTraditionalMbtiDetailPath(path)
    || isTraditionalTopicPath(suffix)
    || (/^\/tests(?:\/[a-z0-9-]+)?$/.test(suffix) && traditionalPath(path))
  )) return path;

  if (roundGuide(suffix)) return entertainmentReaderPath(path);
  const entry = /^\/tests\/(explore|play)\/([a-z0-9][a-z0-9-]*)$/.exec(suffix);
  if (!entry) return null;
  const [, collection, slug] = entry;
  const isPlay = playSlugs.has(slug);
  if (collection === "play" && !isPlay) return null;
  if (locale === "zh-TW") {
    if (!traditionalPath(`/${locale}/tests/explore/${slug}`)) return null;
  } else if (!isPlay && !exploreSlugs.has(slug) && slug !== "gta-6-character-quiz") {
    return null;
  }

  // Next's actual reader is the /play destination for migrated entries.
  return entertainmentReaderPath(path);
}
