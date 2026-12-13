import { DiscEvidence } from "./sections/DiscEvidence";
import { DiscGaps } from "./sections/DiscGaps";
import { DiscTakingFlow } from "./sections/DiscTakingFlow";
import { DiscApplication } from "./sections/DiscApplication";
import { DiscRetest } from "./sections/DiscRetest";
import { DiscScoring } from "./sections/DiscScoring";
import { DiscStories } from "./sections/DiscStories";
import { DiscProfileCases } from "./sections/DiscProfileCases";
import { DiscMeasurement } from "./sections/DiscMeasurement";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { DiscFirstQuestion } from "@/components/disc60/DiscTake";
import { DiscPreview } from "./sections/DiscPreview";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { StructuredChapter } from "./sections/StructuredChapter";
import type { ChapterHeading, DiscFlagshipContent, Thirteen } from "@/content/tests/flagship/schema";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import iq from "../trio/iq-an-landing.module.css";
import local from "../career94-rebuild.module.css";
import disc from "./disc-landing.module.css";

const requiredBlocks = [
  "profilePreview", "timeline", "discDimensions", "funnel", "profileCases", "portraits", "transformScore",
  "contextComparison", "table", "start", "stepRuler", "evidenceScope",
] as const;

export function validateDiscLanding({ chapters, faq, locale, hero }: DiscFlagshipContent) {
  if (chapters.length !== 13 || new Set(chapters.map(c => c.id)).size !== 13 ||
    chapters[12].variant !== "faq" || !faq.length || faq.some(x => !x.question.trim() || !x.answer.trim()) ||
    hero.secondaryCta.href !== `/${locale}/reports/samples/disc?version=2`) throw new Error("DISC landing identity");
  for (const [index, type] of requiredBlocks.entries()) {
    const chapter = chapters[index];
    const b = chapter.blocks.find(item => item.type === type);
    if (!b || chapter.variant === "faq" || !chapter.title.trim() || !chapter.lead.trim() ||
      ("items" in b && !b.items.length) ||
      (b.type === "discDimensions" && (b.items.map(item => item.axis).join("") !== "DISC" ||
        b.examples.length !== 2 || b.contexts.length !== 5 || b.contexts.some(row => row.pairs.length !== 4))) ||
      (b.type === "timeline" && (b.counts.length !== 4 || b.counts.some(count => count !== 15) || b.nodes.length !== 6 || !b.reading)) ||
      (b.type === "evidenceScope" && (b.items.length !== 2 || new Set(b.items.map(item => item.source.href)).size !== 2)) ||
      (b.type === "contextComparison" && new Set(b.items.map(item => item.sample)).size !== 2) ||
      (b.type === "profileCases" && b.items.map(item => item.sample).join() !== "single-d,tied-d-i,tied-d-i-s-c")) {
      throw new Error(`DISC chapter ${index+1} requires ${type}`);
    }
  }
}

export const DiscFlagshipLanding = defineFlagshipLanding(function configure({ copy }: { copy: DiscFlagshipContent }) {
  validateDiscLanding(copy);
  const { locale, hero, chapters, faq, closing, brand, toc, sections } = copy;
  const path = `/${locale}${DISC_LANDING_PATH}`;
  const cases = chapters[4].blocks.find(b => b.type === "profileCases");
  if (!cases || cases.items.length !== 3) throw new Error("DISC requires three report examples");
  const primaryCta = {
    href: `/${locale}/tests/explore/disc/take?start=1`, label: copy.start, testId: "disc-entry",
    unavailableLabel: copy.start, eventProperties: { slug: "disc", entry_surface: "questionnaire", test_type: "self_report", page_type: "test_detail", scale_code: "DISC_BEHAVIOR", form_code: "disc_likert_60", locale },
  };
  const slots = chapters.map(({ id, title, label, tone }, index) => ({
    id, title, question: label, tone, number: String(index + 1).padStart(2, "0"),
  })) as unknown as Thirteen<ChapterHeading>;
  return {
    locale, brand, toc, sections, hero, primaryCta, className: `${local.landing} ${disc.landing}`, attributes: { "data-disc-landing": "2", "data-profile-landing": "disc" },
    headContent: <>
      <JsonLd id="questionnaire-page" data={{
        "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
        name: hero.title, description: copy.description, inLanguage: locale === "zh" ? "zh-CN" : locale, isAccessibleForFree: true,
      }}/>
      <JsonLd id="questionnaire-breadcrumb" data={buildBreadcrumbJsonLd([
        ...[hero.breadcrumb.home, hero.breadcrumb.tests].map(i => ({ name: i.label, path: i.href })),
        { name: hero.title, path },
      ])} />
      <FlagshipFaqSchema id="questionnaire-faq" faq={faq}/>
    </>,
    heroPreview: <DiscPreview locale={locale} preview={copy.preview} items={cases.items} />,
    firstQuestion: <div id="take-test" className={iq.wrap}><DiscFirstQuestion locale={locale} /></div>,
    chapters: slots,
    renderChapters: footer => Object.fromEntries(chapters.map(chapter => [chapter.id, chapter.variant === "faq"
      ? <><div className={local.chapter}><p className={`${local.lead} ${disc.intro}`}>{chapter.lead}</p></div>{footer}</>
      : chapter.id === "disc-framework" ? <DiscMeasurement chapter={chapter} locale={locale}/>
      : chapter.id === "disc-examples" ? <DiscProfileCases chapter={chapter} copy={copy}/>
      : chapter.id === "disc-stories" ? <DiscStories chapter={chapter} locale={locale}/>
      : chapter.id === "questionnaire-method" ? <DiscScoring chapter={chapter} locale={locale}/>
      : chapter.id === "disc-context" ? <DiscRetest chapter={chapter} locale={locale}/>
      : chapter.id === "disc-cooperation" ? <DiscApplication chapter={chapter} locale={locale}/>
      : chapter.id === "disc-steps" ? <DiscTakingFlow chapter={chapter} sample={hero.secondaryCta} cta={primaryCta}/>
      : chapter.id === "questionnaire-reading-scope" ? <DiscGaps chapter={chapter} locale={locale}/>
      : chapter.id === "disc-evidence" ? <DiscEvidence chapter={chapter} copy={copy}/>
      : <StructuredChapter chapter={chapter} copy={copy} primaryCta={primaryCta}/>])),
    faq, faqAnchorPrefix: "disc-faq", closing, closingCtaTestId: "disc-entry-closing",
  };
});
