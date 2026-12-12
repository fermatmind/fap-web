import { defineFlagshipLanding } from "./FlagshipLandingShell";
import type { FlagshipPrimaryCta, HollandFlagshipContent } from "@/content/tests/flagship/schema";
import { HollandHeroReport } from "../HollandReportPreview";
import { HollandInlineStart } from "../HollandFlagshipInteraction";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { hollandSections } from "./sections/HollandVariants";

type StartChoice = Pick<FlagshipPrimaryCta, "href" | "testId"> & {
  eventProperties?: FlagshipPrimaryCta["eventProperties"];
};

export const HollandFlagshipLanding = defineFlagshipLanding(function configure({ copy, start }: {
  copy: HollandFlagshipContent;
  start?: StartChoice;
}) {
  const primaryCta: FlagshipPrimaryCta = {
    href: start?.href ?? null, label: copy.primaryLabel, unavailableLabel: copy.unavailableLabel,
    testId: start?.testId, eventProperties: start?.eventProperties ?? {}, prefetch: false,
  };
  const variants = hollandSections({
    locale: copy.locale, brand: copy.brand, primaryCta: { ...primaryCta, testId: undefined },
  });
  return {
    locale: copy.locale, brand: copy.brand, root: "div",
    attributes: { "data-holland-flagship": true },
    headContent: copy.locale === "zh" ? <link rel="preload" as="image" href="/brand/mark-20261013.png" /> : undefined,
    hero: copy.hero, heroPreview: <HollandHeroReport locale={copy.locale} />,
    heroOptions: { prefetchBreadcrumb: true },
    primaryCta,
    firstQuestion: primaryCta.href ? <FlagshipFirstQuestionCard interaction={HollandInlineStart}
      handoff={{ locale: copy.locale, name: copy.brand, href: primaryCta.href }} /> : undefined,
    toc: copy.toc, sections: copy.sections, chapters: copy.chapters,
    renderChapters: closing => Object.fromEntries(copy.chapters.map(chapter =>
      [chapter.id, chapter.variant === "faq" ? closing : variants[chapter.variant]])),
    faq: copy.faq, closing: copy.closing, closingId: "holland-start",
  };
});
