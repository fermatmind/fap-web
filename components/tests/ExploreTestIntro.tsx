import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import {
  NativeDeck,
  NativeQuestion,
} from "@/components/entertainment/landing/NativePreview";
import { collectionEntry } from "@/components/entertainment/landing/collection";
import type { ReactNode } from "react";
import type { DisplayLocale } from "@/lib/i18n/locales";
import portfolio from "@/lib/entertainment/portfolioLandingEntries.json";
import catalog from "@/lib/questionnaires/catalog.json";
import { ExploreTestEntry } from "./ExploreTestEntry";
import { ExploreHeroArtwork } from "./ExploreHeroArtwork";
import {
  ArchiveLandingReading,
  getArchiveLandingCopy,
} from "./ArchiveLandingReading";

/** The original title, instructions and actual engine remain the source of truth. */
export function ExploreTestIntro({
  children,
  slug,
  entryLink = false,
  sideContent,
  locale = "zh",
  readingLocale = locale,
  readingLeadInHero = false,
}: {
  children: ReactNode;
  slug: string;
  entryLink?: boolean;
  sideContent?: ReactNode;
  locale?: DisplayLocale;
  readingLocale?: DisplayLocale;
  readingLeadInHero?: boolean;
}) {
  const category =
    catalog.find((item) => item.slug === slug)?.category ?? "framework";
  const tool = [
    "career-match",
    "life-path-number",
    "nine-star-ki",
    "natal-chart",
    "nakshatra-spica-reference",
    "typing-speed",
    "ten-key-test",
    "data-entry",
    "written-coordination-practice",
  ].includes(slug);
  const reading = getArchiveLandingCopy(slug, readingLocale);
  const family = collectionEntry(slug, readingLocale)?.family;
  const visual =
    family === "archetype" ||
    family === "questionnaire" ||
    family === "calculator";
  const lead = (
    <>
      {children}
      {slug === "bojack-horseman-character-quiz" && locale === "en" && (
        <p className="mx-auto max-w-3xl px-5">
          How would you react when a joke falls flat? This BoJack Horseman
          character test compares your responses across 20 situations.
        </p>
      )}
      {slug === "aphantasia-test" && locale === "zh-TW" && (
        <p className="mx-auto max-w-3xl px-5">
          這份心盲症測驗可用來整理想像時的感受，無法用於診斷。
        </p>
      )}
      {entryLink && <ExploreTestEntry locale={locale} tool={tool} />}
      {Object.prototype.hasOwnProperty.call(portfolio, slug) && (
        <a className="portfolio-preview-link" href="#portfolio-preview">
          {locale === "en"
            ? "See example questions and results"
            : locale === "zh-TW"
              ? "查看題目與結果範例"
              : "查看题目与结果示例"}
          <span aria-hidden> ↓</span>
        </a>
      )}
    </>
  );
  const art = <ExploreHeroArtwork slug={slug} category={category} />;
  return (
    <>
      {visual ? (
        <>
          <VisualHero lead={lead} deck={<NativeDeck>{art}</NativeDeck>} art />
          <NativeQuestion />
        </>
      ) : (
        <header className="explore-intro">
          <div className="explore-intro-content">{lead}</div>
          {sideContent ?? (
            <div className="explore-intro-art" aria-hidden="true">
              {art}
            </div>
          )}
        </header>
      )}
      {reading && (
        <ArchiveLandingReading
          copy={reading}
          locale={readingLocale}
          slug={slug}
          leadInHero={readingLeadInHero}
        />
      )}
    </>
  );
}
