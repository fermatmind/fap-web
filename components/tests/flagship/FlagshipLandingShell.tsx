// Load the original base layers before the flagship overrides.
import "../career94-rebuild.module.css";
import iq from "../trio/iq-an-landing.module.css";
import "../holland-landing.module.css";
import styles from "../holland-flagship.module.css";
import type { ReactNode } from "react";
import type {
  ChapterHeading, FlagshipClosingCopy, FlagshipFaq, FlagshipHeroCopy, FlagshipPrimaryCta, Thirteen,
} from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { FlagshipHero } from "./FlagshipHero";
import { FlagshipStickyBar } from "./FlagshipStickyBar";
import { FlagshipToc } from "./FlagshipToc";
import { FlagshipFaqSection } from "./FlagshipFaqSection";
import { FlagshipClosingCta } from "./FlagshipClosingCta";

export type FlagshipLandingConfiguration = {
  locale: DisplayLocale;
  brand: string;
  root?: "main" | "div";
  className?: string;
  attributes?: Record<`data-${string}`, true | string>;
  headContent?: ReactNode;
  hero: FlagshipHeroCopy<readonly string[]>;
  heroPreview: ReactNode;
  heroOptions?: Pick<Parameters<typeof FlagshipHero>[0], "headerAttributes" | "prefetchBreadcrumb">;
  primaryCta: FlagshipPrimaryCta;
  afterHero?: ReactNode;
  firstQuestion?: ReactNode;
  toc: string;
  sections: string;
  chapters: Thirteen<ChapterHeading>;
  renderChapters: (closing: ReactNode) => Record<string, ReactNode>;
  faq: FlagshipFaq;
  faqAnchorPrefix?: string;
  closing: FlagshipClosingCopy;
  closingId?: string;
  closingCtaTestId?: string;
};

export function defineFlagshipLanding<Props>(configure: (props: Props) => FlagshipLandingConfiguration) {
  return function RegisteredFlagshipLanding(props: Props) {
    return <FlagshipLandingShell configuration={configure(props)} />;
  };
}

export function FlagshipLandingShell({ configuration }: { configuration: FlagshipLandingConfiguration }) {
  const c = configuration;
  const Root = c.root ?? "main";
  const closing = <>
    <FlagshipFaqSection faq={c.faq} initiallyOpen={3} anchorPrefix={c.faqAnchorPrefix} />
    <FlagshipClosingCta {...c.closing} id={c.closingId}
      primaryCta={{ ...c.primaryCta, testId: c.closingCtaTestId }} />
  </>;
  return <Root className={`${iq.page} ${styles.page}${c.className ? ` ${c.className}` : ""}`}
    {...c.attributes} data-landing-locale={c.locale}>
    {c.headContent}
    <FlagshipHero copy={c.hero} brand={c.brand} primaryCta={c.primaryCta} preview={c.heroPreview}
      {...c.heroOptions} />
    {c.afterHero}
    {c.firstQuestion}
    <FlagshipToc slots={c.chapters} content={c.renderChapters(closing)}
      labels={{ navigation: c.toc, sectionCount: count => `${count} ${c.sections}` }} />
    {c.primaryCta.href && <FlagshipStickyBar href={c.primaryCta.href} name={c.brand} label={c.primaryCta.label}
      eventProperties={c.primaryCta.eventProperties} />}
  </Root>;
}
