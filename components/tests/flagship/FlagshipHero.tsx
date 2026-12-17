import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import type { FlagshipHeroCopy, FlagshipLink, FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import type { ReactNode } from "react";
import iq from "../trio/iq-an-landing.module.css";
import styles from "../holland-flagship.module.css";

export function FlagshipTextLink({ item, className }: { item: FlagshipLink; className?: string }) {
  return item.href.startsWith("/")
    ? <Link className={className} href={item.href} prefetch={false}>{item.label}</Link>
    : <a className={className} href={item.href}>{item.label}</a>;
}

export function FlagshipPrimaryLink({ cta, className=styles.primary }: { cta: FlagshipPrimaryCta; className?:string }) {
  return cta.href
    ? <TrackedEntryCtaLink className={className} href={cta.href} data-testid={cta.testId}
      prefetch={cta.prefetch} eventProperties={cta.eventProperties}>{cta.label}<ArrowRight size={18} aria-hidden /></TrackedEntryCtaLink>
    : <button type="button" className={className} disabled>{cta.unavailableLabel}</button>;
}

export function FlagshipHero({ copy, brand, primaryCta, preview, headerAttributes, prefetchBreadcrumb, headingSeparator }: {
  copy: FlagshipHeroCopy<readonly string[]>; brand: string; primaryCta: FlagshipPrimaryCta; preview: ReactNode;
  headerAttributes?: Record<`data-${string}`, true | string> & { id?: string };
  prefetchBreadcrumb?: boolean;
  headingSeparator?: string;
}) {
  const Subtitle = copy.subtitlePlacement === "inside" ? "span" : "p";
  const subtitle = <Subtitle className={styles.heroSubtitle}>{copy.subtitle}</Subtitle>;
  return <header className={`${iq.hero} ${styles.hero}`} {...headerAttributes}>
    <div className={iq.wrap}>
      <nav aria-label={copy.breadcrumb.label}>
        {prefetchBreadcrumb ? <Link href={copy.breadcrumb.home.href}>{copy.breadcrumb.home.label}</Link> : <FlagshipTextLink item={copy.breadcrumb.home} />}
        <span aria-hidden>/</span>
        {prefetchBreadcrumb ? <Link href={copy.breadcrumb.tests.href}>{copy.breadcrumb.tests.label}</Link> : <FlagshipTextLink item={copy.breadcrumb.tests} />}
        <span aria-hidden>/</span><span aria-current="page">{brand}</span>
      </nav>
      <div className={iq.heroGrid}>
        <div className={styles.heroCopy}>
          {copy.eyebrow && <p className={styles.eyebrow}>{copy.eyebrow}</p>}
          <h1 data-testid={headerAttributes?.["data-master-hero"] ? "entry-h1" : undefined}>{copy.title}{copy.titleSuffix && <><wbr /><span>{copy.titleSuffix.prefix}{copy.titleSuffix.text}</span></>}{copy.subtitlePlacement === "inside" && <>{headingSeparator}{subtitle}</>}</h1>
          {copy.subtitlePlacement === "outside" && subtitle}
          <p className={iq.heroIntro}>{copy.intro}</p>
          <div className={styles.actions}>
            <FlagshipPrimaryLink cta={copy.primaryLabel ? { ...primaryCta, label: copy.primaryLabel } : primaryCta} />
            <Link className={styles.heroLink} href={copy.secondaryCta.href} prefetch={false}>{copy.secondaryCta.label}<ArrowUpRight size={16} aria-hidden /></Link>
          </div>
          {primaryCta.switchLink && <Link className="mt-3 inline-block text-sm underline underline-offset-4" prefetch={false} href={primaryCta.switchLink.href}>{primaryCta.switchLink.label}</Link>}
          <div className={iq.trust}>{copy.trustBadges.map(item => <span key={item}><Check size={15} aria-hidden />{item}</span>)}</div>
        </div>
        {preview}
      </div>
    </div>
  </header>;
}
