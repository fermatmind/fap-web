import type { ReactNode } from "react";
import { EntertainmentLanding } from "@/components/entertainment/landing/EntertainmentLanding";
import { pilots } from "@/components/entertainment/landing/registry";
import { JsonLd } from "@/components/seo/JsonLd";
import type { PageData } from "./model";
export function Frame({
  d,
  children,
  sample,
}: {
  d: PageData;
  children: ReactNode;
  sample: ReactNode;
}) {
  const product = pilots[d.slug],
    u = d.ui;
  const start =
    product.entry === "calculator"
      ? u.calc
      : product.entry === "challenge"
        ? u.challenge
        : u.start;
  const href = d.canonical;
  const graph = [
    {
      "@type": "WebPage",
      "@id": href + "#page",
      url: href,
      name: d.title,
      inLanguage: d.lang,
      mainEntity: { "@id": href + "#app" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "FermatMind", item: new URL("/" + d.lang, href).href },
        { name: d.title, item: href },
      ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
    },
    {
      "@type": "WebApplication",
      "@id": href + "#app",
      name: d.title,
      url: href,
      applicationCategory: "EntertainmentApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    },
    ...(product.entry === "quiz"
      ? [
          {
            "@type": "Quiz",
            "@id": href + "#quiz",
            name: d.title,
            url: href,
            inLanguage: d.lang,
          },
        ]
      : []),
  ];
  return (
    <>
      <JsonLd
        id="ent-graph"
        data={{ "@context": "https://schema.org", "@graph": graph }}
      />
      <EntertainmentLanding
        page={{
          editorial: d.editorial,
          slug: d.slug,
          lang: d.lang,
          theme: product.theme,
          hero: {
            title: d.title,
            hook: u[d.slug],
            description: d.intro,
            primary: { label: start, href: "#play" },
            facts: [
              ...(d.minutes
                ? [
                    (d.questionCount ?? d.questions.length) + " " + u.question,
                    d.minutes + " " + u.minutes,
                  ]
                : []),
              u.free,
              u.no,
            ],
          },
          sample,
          entry:
            product.entry === "quiz"
              ? { kind: "quiz", firstQuestion: children }
              : { kind: product.entry, launch: children },
          summary: {
            title: u.more,
            body: (
              <>
                <p>{d.facts}</p>
                {d.editorial?.summary}
                {!!d.auxiliary?.length && (
                  <ul data-auxiliary>
                    {d.auxiliary.map(({ href, label }) => (
                      <li key={href}>
                        <a href={href}>{label}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ),
          },
          method: {
            title: u.method,
            body: (
              <>
                <p>{d.formula}</p>
                {d.editorial?.method}
              </>
            ),
          },
          atlas: d.atlas,
          profiles: {
            kind:
              d.slug === "difficult-person-test"
                ? "dimensions"
                : d.slug === "friendship-quiz"
                  ? "bands"
                  : "types",
            fold: d.rows.length > 4,
            title: u.types,
            columns: [u.profile, u.detail],
            rows: d.rows,
          },
          faq: { title: u.faq, items: d.faq },
          contentsLabel: u.contents,
        }}
      />
    </>
  );
}
