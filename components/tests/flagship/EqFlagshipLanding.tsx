import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipFaqSchema } from "./FlagshipFaqSection";
import { StructuredChapter } from "./sections/StructuredChapter";
import { EqPreview, EqFirstAnswer } from "./EqEntry";
import type { FlagshipPrimaryCta, SelfReportChapter, Thirteen } from "@/content/tests/flagship/schema";
import { eqUi, type EqLocale } from "@/content/tests/flagship/eq60/ui";
import { eqEditions } from "@/content/tests/flagship/eq60";
import { validateEqLanding } from "@/lib/tests/flagshipValidation";
import local from "../career94-rebuild.module.css";
import shared from "./big5.module.css";

export const EqFlagshipLanding = defineFlagshipLanding<{ primaryCta: FlagshipPrimaryCta; faqAllowed: boolean; locale?: EqLocale }>(
  ({ primaryCta, faqAllowed, locale = "zh" }) => {
    const { chapters, faq, hero } = eqEditions[locale];
    const ui = eqUi[locale];
    const slots: Thirteen<SelfReportChapter> = chapters;
    validateEqLanding(slots, faq, locale);
    return {
      locale,
      brand: ui.brand,
      root: "div",
      className: local.landing + " " + shared.landing,
      attributes: { "data-eq-flagship": true },
      headContent: faqAllowed ? (
        <FlagshipFaqSchema faq={faq} id="test-faq-eq-test-emotional-intelligence-assessment" />
      ) : null,
      hero,
      heroOptions: { headerAttributes: { id: "what-it-is" } },
      heroPreview: <EqPreview locale={locale} />,
      primaryCta,
      firstQuestion: primaryCta.href ? (
        <FlagshipFirstQuestionCard interaction={EqFirstAnswer} handoff={{ cta: primaryCta, locale }} />
      ) : null,
      toc: ui.toc,
      sections: ui.sections,
      chapters: slots,
      renderChapters: (closing) =>
        Object.fromEntries(
          slots.map((ch) => [
            ch.id,
            <div key={ch.id}>
              {ch.aliases?.map((id) => (
                <span key={id} id={id} className={shared.anchor} />
              ))}
              <StructuredChapter
                chapter={ch}
                primaryCta={primaryCta}
                copy={{ locale, hero, swipe: ui.swipe }}
              />
              {ch.id === "faq" && closing}
            </div>,
          ]),
        ),
      faq,
      faqAnchorPrefix: "eq-faq",
      closingId: "eq-finish",
      closingCtaTestId: "free-assessment-start-closing",
      closing: {
        title: ui.title,
        subtitle: ui.subtitle,
        trustBadges: hero.trustBadges,
      },
    };
  },
);
