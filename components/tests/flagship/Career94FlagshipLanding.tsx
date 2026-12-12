import { defineFlagshipLanding } from "./FlagshipLandingShell";
import iq from "../trio/iq-an-landing.module.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import type { Career94FlagshipContent, ChapterHeading, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { Career94Sample } from "../Career94Sample";
import { Career94FirstAnswer } from "../Career94FirstAnswer";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { StructuredChapter } from "./sections/StructuredChapter";
import legacySample from "../career94-landing.module.css";
import local from "../career94-rebuild.module.css";
import { career94Delivery } from "@/lib/tests/flagshipLinks";
import { validateCareer94 } from "@/lib/tests/flagshipValidation";

function CareerSchema({ copy }: { copy: Career94FlagshipContent }) {
  const path = `/${copy.locale}${CAREER_ASSESSMENT_LANDING_PATH}`;
  const publisher = buildOrganizationJsonLd({ path: "/", ...copy.publisher, locale: copy.locale === "en" ? "en" : "zh" });
  const sameAs = FOOTER_SOCIAL_ITEMS.flatMap(({ key, href }) => {
    if (!href || !["x", "yt", "ig"].includes(key)) return [];
    const { origin, pathname } = new URL(href);
    return [origin + pathname];
  });
  return <>
    <JsonLd id="free-assessment-page" data={{
      "@context": "https://schema.org", "@type": "WebPage", url: canonicalUrl(path),
      name: copy.hero.subtitlePlacement === "inside" ? copy.hero.title + copy.hero.subtitle : copy.hero.title,
      description: copy.description,
      inLanguage: copy.language, isAccessibleForFree: true, publisher: { "@id": publisher["@id"] },
    }} />
    <JsonLd id="free-assessment-breadcrumb" data={buildBreadcrumbJsonLd([
      ...[copy.hero.breadcrumb.home, copy.hero.breadcrumb.tests].map(item => ({ name: item.label, path: item.href })),
      { name: copy.brand, path },
    ])} />
    <JsonLd id="career94-organization" data={{ ...publisher, alternateName: copy.brand, sameAs }} />
    <FlagshipFaqSchema id="free-assessment-faq" faq={copy.faq} />
  </>;
}

export const Career94FlagshipLanding = defineFlagshipLanding(function configure({copy, question}: {
  copy: Career94FlagshipContent;
  question?: Career94FirstQuestion;
}) {
  validateCareer94(copy);
  const primaryCta: FlagshipPrimaryCta = {
    ...copy.start, testId: "free-assessment-start", unavailableLabel: copy.start.label, eventProperties: {},
  };
  const slot = (chapter: Career94FlagshipContent["chapters"][number], index: number): ChapterHeading => ({
    id: chapter.id, title: chapter.title, question: chapter.label, tone: chapter.tone, number: String(index + 1).padStart(2, "0"),
  });
  const [result, structure, dimensions, framework, reading, jobs, scoring, scenarios, tools, steps, evidence, action, faq] = copy.chapters;
  const notice = career94Delivery(copy.locale).notice;
  return {
    locale: copy.locale, brand: copy.brand, className: local.landing,
    attributes: { "data-career94-landing": true },
    headContent: <CareerSchema copy={copy} />,
    hero: copy.hero,
    heroPreview: <div className={`${legacySample.page} ${local.productionReport}`}>
      <Career94Sample data={copy.heroSample} headingLevel={3} />
    </div>,
    heroOptions: { headerAttributes: { "data-career-hero": true } },
    primaryCta,
    afterHero: notice ? <p className={iq.wrap}>{notice}</p> : undefined,
    firstQuestion: question ? <FlagshipFirstQuestionCard interaction={Career94FirstAnswer} handoff={{
      question, href: copy.start.href, resume: copy.resume, progress: copy.first.progress, hint: copy.first.hint,
      questionLanguage: copy.locale === "zh-TW" ? "zh-CN" : undefined,
    }} /> : undefined,
    toc: copy.toc, sections: copy.sections,
    chapters: [
      slot(result, 0), slot(structure, 1), slot(dimensions, 2), slot(framework, 3), slot(reading, 4), slot(jobs, 5),
      slot(scoring, 6), slot(scenarios, 7), slot(tools, 8), slot(steps, 9), slot(evidence, 10), slot(action, 11), slot(faq, 12),
    ],
    renderChapters: closing => Object.fromEntries(copy.chapters.map(chapter => [chapter.id, chapter.variant === "faq"
      ? <div className={local.chapter}><p className={local.lead}>{chapter.lead}</p>{closing}</div>
      : <StructuredChapter chapter={chapter} copy={copy} primaryCta={primaryCta} />])),
    faq: copy.faq, faqAnchorPrefix: "career-faq", closing: copy.closing, closingCtaTestId: "free-assessment-start-closing",
  };
});
