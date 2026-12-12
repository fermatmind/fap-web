import type { FlagshipFaq } from "@/content/tests/flagship/schema";
import { buildFAQPageJsonLd } from "@/lib/seo/generateSchema";
import { JsonLd } from "@/components/seo/JsonLd";
import iq from "../trio/iq-an-landing.module.css";

export function FlagshipFaqSection({ faq, initiallyOpen, anchorPrefix }: {
  faq: FlagshipFaq; initiallyOpen: number; anchorPrefix?: string;
}) {
  return <div className={iq.faqGroup}>{faq.map(({ question, answer }, i) =>
    <details key={question} id={anchorPrefix ? `${anchorPrefix}-${i + 1}` : undefined} open={i < initiallyOpen}>
      <summary>{question}</summary><p>{answer}</p>
    </details>)}</div>;
}

export function FlagshipFaqSchema({ faq, id }: { faq: FlagshipFaq; id: string }) {
  return <JsonLd id={id} data={buildFAQPageJsonLd([...faq])} />;
}
