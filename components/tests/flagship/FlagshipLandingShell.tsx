// Load the original base layers before the flagship overrides.
import iq from "../trio/iq-an-landing.module.css";
import "../holland-landing.module.css";
import styles from "../holland-flagship.module.css";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { FOOTER_SOCIAL_ITEMS } from "@/lib/ui/footerSocialIcons";
import type { Career94FlagshipContent, ChapterHeading, FlagshipPrimaryCta, HollandFlagshipContent, Thirteen } from "@/content/tests/flagship/schema";
import { HollandHeroReport } from "../HollandReportPreview";
import { Career94Sample } from "../Career94Sample";
import { FlagshipHero } from "./FlagshipHero";
import { FlagshipStickyBar } from "./FlagshipStickyBar";
import { FlagshipFirstQuestionCard, type FlagshipFirstQuestion } from "./FlagshipFirstQuestionCard";
import { FlagshipToc } from "./FlagshipToc";
import { FlagshipFaqSchema, FlagshipFaqSection } from "./FlagshipFaqSection";
import { FlagshipClosingCta } from "./FlagshipClosingCta";
import { hollandSections } from "./sections/HollandVariants";
import { StructuredChapter } from "./sections/StructuredChapter";
import legacySample from "../career94-landing.module.css";
import local from "../career94-rebuild.module.css";

import { career94Delivery } from "@/lib/tests/flagshipLinks";
import { validateCareer94 } from "@/lib/tests/flagshipValidation";

type StartChoice = Pick<FlagshipPrimaryCta, "href" | "testId"> & {
  eventProperties?: FlagshipPrimaryCta["eventProperties"];
};
type ShellProps =
  | { kind: "holland"; copy: HollandFlagshipContent; start?: StartChoice }
  | { kind: "career94"; copy: Career94FlagshipContent; question?: Career94FirstQuestion };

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
      name: copy.hero.title + copy.hero.subtitle, description: copy.description,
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

export function FlagshipLandingShell(props: ShellProps) {
  if (props.kind === "career94") validateCareer94(props.copy);
  const { copy, kind } = props;
  const isHolland = kind === "holland";
  const Root = isHolland ? "div" : "main";
  const primaryCta: FlagshipPrimaryCta = isHolland ? {
    href: props.start?.href ?? null, label: props.copy.primaryLabel, unavailableLabel: props.copy.unavailableLabel,
    testId: props.start?.testId, eventProperties: props.start?.eventProperties ?? {}, prefetch: false,
  } : { ...props.copy.start, testId: "free-assessment-start", unavailableLabel: props.copy.start.label, eventProperties: {} };
  const closing = <>
    <FlagshipFaqSection faq={copy.faq} initiallyOpen={isHolland || copy.locale === "zh" ? 3 : copy.faq.length}
      anchorPrefix={isHolland ? undefined : "career-faq"} />
    <FlagshipClosingCta {...copy.closing} id={isHolland ? "holland-start" : undefined}
      primaryCta={{ ...primaryCta, testId: isHolland ? undefined : "free-assessment-start-closing" }} />
  </>;

  let slots: Thirteen<ChapterHeading>;
  let content: Record<string, ReactNode>;
  let firstQuestion: FlagshipFirstQuestion | undefined;
  if (isHolland) {
    slots = props.copy.chapters;
    const variants = hollandSections({
      locale: props.copy.locale, brand: props.copy.brand, primaryCta: { ...primaryCta, testId: undefined },
    });
    content = Object.fromEntries(props.copy.chapters.map(chapter =>
      [chapter.id, chapter.variant === "faq" ? closing : variants[chapter.variant]]));
    if (primaryCta.href) firstQuestion = { kind: "riasec", locale: props.copy.locale, name: props.copy.brand, href: primaryCta.href };
  } else {
    const { copy: career, question } = props;
    const slot = (chapter: Career94FlagshipContent["chapters"][number], index: number): ChapterHeading => ({
      id: chapter.id, title: chapter.title, question: chapter.label, tone: chapter.tone, number: String(index + 1).padStart(2, "0"),
    });
    const [result, structure, dimensions, framework, reading, jobs, scoring, scenarios, tools, steps, evidence, action, faq] = career.chapters;
    slots = [
      slot(result, 0), slot(structure, 1), slot(dimensions, 2), slot(framework, 3), slot(reading, 4), slot(jobs, 5),
      slot(scoring, 6), slot(scenarios, 7), slot(tools, 8), slot(steps, 9), slot(evidence, 10), slot(action, 11), slot(faq, 12),
    ];
    content = Object.fromEntries(career.chapters.map(chapter => [chapter.id, chapter.variant === "faq"
      ? <div className={local.chapter}><p className={local.lead}>{chapter.lead}</p>{closing}</div>
      : <StructuredChapter chapter={chapter} copy={career} primaryCta={primaryCta} />]));
    if (question) firstQuestion = { kind: "career94", question, href: career.start.href, resume: career.resume, ...career.first };
  }
  return <Root className={`${iq.page} ${styles.page}${isHolland ? "" : ` ${local.landing}`}`}
    data-holland-flagship={isHolland ? true : undefined} data-career94-landing={isHolland ? undefined : true} data-landing-locale={copy.locale}>
    {isHolland && copy.locale === "zh" && <link rel="preload" as="image" href="/brand/mark-20261013.png" />}
    {!isHolland && <CareerSchema copy={props.copy} />}
    <FlagshipHero kind={kind} copy={copy.hero} brand={copy.brand} primaryCta={primaryCta} preview={isHolland
      ? <HollandHeroReport locale={copy.locale} />
      : <div className={`${legacySample.page} ${local.productionReport}`}><Career94Sample data={props.copy.heroSample} headingLevel={3} /></div>} />
    {!isHolland && career94Delivery(copy.locale).notice && <p className={iq.wrap}>{career94Delivery(copy.locale).notice}</p>}
    {firstQuestion && <FlagshipFirstQuestionCard handoff={firstQuestion} />}
    <FlagshipToc slots={slots} content={content} labels={{ navigation: copy.toc, sectionCount: count => `${count} ${copy.sections}` }} />
    {primaryCta.href && <FlagshipStickyBar href={primaryCta.href} name={copy.brand} label={primaryCta.label} eventProperties={primaryCta.eventProperties} />}
  </Root>;
}
