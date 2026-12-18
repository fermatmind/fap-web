import { ArrowRight } from "lucide-react";
import { FlagshipStickyBar } from "../flagship/FlagshipStickyBar";
import { FlagshipFirstQuestionCard } from "../flagship/FlagshipFirstQuestionCard";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildFAQPageJsonLd,
  buildBreadcrumbJsonLd,
  buildTestSoftwareAppJsonLd,
  buildWebPageJsonLd,
} from "@/lib/seo/generateSchema";
import { canonicalUrl } from "@/lib/site";
import { loadMbtiLandingPublicSample } from "@/lib/mbti/landingReportSample";
import { loadFixedSample } from "@/lib/reports/fixedSamples";
import { mbtiSlug } from "@/lib/quiz/mbtiFirst";
import { Flagship } from "./Flagship";
import { FirstQuestion } from "./FirstQuestion";
import { ReportDeck } from "./ReportDeck";
import { loadCopy, type Language } from "./copy";
import iq from "../trio/iq-an-landing.module.css";
// React hoists this route-only, versioned stylesheet into the initial HTML.
const flagshipStyles = "/mbti/flagship.css?v=badd81d7bb16";

type Choice = {
  key: string;
  href: string | null;
  testId?: string;
  eventProperties?: Record<string, string>;
};
export async function MbtiLanding({
  lang,
  choices,
  schemaAllowed,
}: {
  lang: Language;
  choices: Choice[];
  schemaAllowed: boolean;
}) {
  const locale = lang === "en" ? "en" : "zh";
  const [copy, sample, fixed] = await Promise.all([
    loadCopy(lang),
    loadMbtiLandingPublicSample(lang),
    loadFixedSample("mbti", locale),
  ]);
  const atScore =
    fixed?.mbti_public_projection_v1?.dimensions?.find(
      (item) => item.axis_code === "AT",
    )?.raw_first_pole_pct ?? undefined;
  const { pageTitle: name, description, faq } = copy;
  const inLanguage = copy.language;
  const path = "/" + lang + "/tests/" + mbtiSlug;
  const url = canonicalUrl(path);
  const page = {
    ...buildWebPageJsonLd({ path, title: name, description, locale }),
    inLanguage,
    url,
    name,
    description,
  };
  const schema = schemaAllowed
    ? {
        "@context": "https://schema.org",
        "@graph": [
          page,
          buildBreadcrumbJsonLd([
            { name: copy.home, path: copy.homePath },
            { name: copy.tests, path: "/" + lang + "/tests" },
            { name: copy.crumb, path },
          ]),
          {
            "@type": "Quiz",
            "@id": url + "#quiz",
            url,
            name,
            description,
            inLanguage,
            isAccessibleForFree: true,
          },
          {
            ...buildTestSoftwareAppJsonLd({ path, name, description, locale }),
            url,
            inLanguage,
            name,
            description,
            offers: {
              "@type": "Offer",
              price: 0,
              priceCurrency: copy.currency,
              url,
            },
          },
          buildFAQPageJsonLd(faq),
        ].map((n) =>
          Object.fromEntries(
            Object.entries(n).filter(([k]) => k !== "@context"),
          ),
        ),
      }
    : page;
  function choice(key: string, label: string) {
    const option = choices.find((x) => x.key === key && x.href);
    return option
      ? { ...option, label, href: path + "/take?form=" + key }
      : undefined;
  }
  const deep = choice("mbti_144", copy.startFull),
    quick = choice("mbti_93", copy.startShort);
  const primary = deep ?? quick;
  const entries = (hero: boolean) =>
    [deep, quick].map(
      (c) =>
        c && (
          <TrackedEntryCtaLink
            key={c.key}
            href={c.href}
            data-testid={hero ? c.testId : undefined}
            eventProperties={c.eventProperties ?? {}}
            className={iq.cta}
          >
            {c.label} <ArrowRight size={16} />
          </TrackedEntryCtaLink>
        ),
    );
  return (
    <>
      <link rel="stylesheet" href={flagshipStyles} precedence="mbti" />
      <JsonLd id={"test-webpage-" + mbtiSlug} data={schema} />
      <Flagship
        report={{ ...sample, atScore }}
        copy={copy}
        lang={lang}
        faq={faq}
        deep={!!deep}
        quick={!!quick}
        first={
          deep && (
            <FlagshipFirstQuestionCard
              interaction={FirstQuestion}
              handoff={{
                lang,
                t: copy.first,
                answerTip: copy.answerTip,
                quick,
                href: deep.href,
                events: deep.eventProperties ?? {},
              }}
            />
          )
        }
        sample={
          <ReportDeck
            lang={lang}
            t={copy.deck}
            sample={{ ...sample, atScore }}
          />
        }
        entrances={entries(true)}
        repeat={entries(false)}
        sticky={
          primary && (
            <FlagshipStickyBar
              name={copy.heading}
              label={primary.label}
              href={primary.href}
              eventProperties={primary.eventProperties ?? {}}
            />
          )
        }
      />
    </>
  );
}
