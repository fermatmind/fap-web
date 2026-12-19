import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { Landing as Foundation } from "@/components/entertainment/landing/foundation/Landing";
import { authored } from "../entertainment/landing/foundation/assets";
import { localizedPlan } from "./jaLanding";
import { Deck } from "./Deck";
import { Round } from "./Round";
import { itemList } from "@/components/entertainment/landing/product";
import {
  VisualFAQ,
  VisualQuestion,
  VisualFinish,
} from "@/components/entertainment/landing/VisualSections";
import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import { scoreMiniVirtuesQuestionnaire } from "@/lib/questionnaires/miniVirtues";
import source from "@/lib/questionnaires/data/seven-sins-virtues-test.json";
import { guides, article, origin } from "@/lib/sevenSinsLocal/registry";
import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { Sticky } from "./Take";
import { Samples } from "./Radar";
import { Schema } from "./Shell";
import s from "./local.module.css";

// Keep copy.h1 unchanged for the quiz, results and exported cards.
export const italianLandingTitle =
  "Test dei 7 peccati capitali e delle 7 virtù";

const examples = ["5444", "2525", "5243"].map((values, k) => {
  const answers = Object.fromEntries(
    source.questions.map((q, i) => [
      q.id,
      Math.floor(i / 4) === [0, 5, 6][k] ? values[i % 4] : "22332322"[i % 8],
    ]),
  );
  const result = scoreMiniVirtuesQuestionnaire(source, answers);
  if (result.status !== "complete" || result.model !== "dual")
    throw Error("Invalid sample");
  return result.miniVirtues;
});
export function Landing({
  hasArticle,
  copy,
  u,
  lang,
  path,
}: PageProps & { hasArticle: boolean; path: string }) {
  const { roles } = copy.feature;
  const url = origin + path;
  const schema = (
    <Schema
      value={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            url,
            name: copy.h1,
            inLanguage: lang,
            description: copy.description,
          },

          {
            "@type": "WebApplication",
            url,
            name: copy.h1,
            inLanguage: lang,
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          {
            "@type": "FAQPage",
            mainEntity: copy.faq.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "FermatMind",
                item: origin + "/en",
              },
              { "@type": "ListItem", position: 2, name: copy.h1, item: url },
            ],
          },
        ],
      }}
    />
  );
  if (foundationEnabled("seven-sins-virtues-test", lang)) {
    const page = localizedPlan(
      { copy, u, lang },
      path,
      hasArticle,
      examples[0][0].sin,
    );
    const pairs = copy.pairs.map(({ sin, virtue, shortSin, shortVirtue }) => ({
      sin,
      virtue,
      shortSin,
      shortVirtue,
    }));
    return (
      <Foundation
        page={authored(page)}
        deck={
          <Deck
            rtl={lang === "ar"}
            copy={{ pairs, report: copy.report }}
            u={u}
            samples={examples}
          />
        }
        figure={
          <div className="plot-card">
            <Round
              rtl={lang === "ar"}
              sample
              rows={examples[0]}
              copy={{ pairs }}
              u={u}
            />
          </div>
        }
        schema={
          <>
            {schema}
            <Schema
              value={itemList(
                page.reading.guides!.map((g) => ({
                  id: g.id,
                  name: g.link.text,
                  detail: g.text,
                })),
              )}
            />
          </>
        }
      />
    );
  }
  const cta = (
    <a className={s.start} data-ent-start href={path + "/take"}>
      {u[0]} {lang === "ar" ? "←" : "→"}
    </a>
  );
  return (
    <CollectionLayout
      slug="seven-sins-virtues-test"
      lang={lang}
      attributes={{ "data-ent-landing": true, "data-ent-slot": "B" }}
      columns={[u[7], u[8]]}
      rows={copy.pairs.map((p, i) => ({
        id: guides[i].split("/").pop()!,
        name: p.sin + " · " + p.virtue,
        detail: roles[i][3],
      }))}
      hero={
        <VisualHero
          moduleName="hero"
          lead={
            <>
              <p className={s.facts}>{u[1]}</p>
              <h1>{lang === "it" ? italianLandingTitle : copy.h1}</h1>
              <p>{copy.feature.intro}</p>
              {cta}
              {
                <a className={s.jump} href="#guides">
                  {copy.feature.jump} ↓
                </a>
              }
            </>
          }
          deck={
            <Samples rtl={lang === "ar"} copy={copy} u={u} samples={examples} />
          }
        />
      }
      sections={
        <>
          {" "}
          <section data-ent-module="summary">
            <p data-ent-summary>{copy.summary}</p>
            <div className={s.grid}>
              {["14 · " + u[40], "7 · " + u[7], u[39] + " · PNG"].map((t) => (
                <strong key={t} data-ent-deliverable>
                  {t}
                </strong>
              ))}
            </div>
          </section>
          <section data-ent-module="method">
            <h2>{u[5]}</h2>
            <p>
              {u[30]} {u[6]}
            </p>
            <blockquote>
              {u[2]} · {copy.questions[0]}
            </blockquote>
            <p data-ent-formula dir={lang === "ar" ? "ltr" : undefined}>
              (A + B − 2) × 12.5 = 0–100
            </p>
          </section>
          {
            <section id="signals">
              <h2>{copy.feature.signals}</h2>
              <table>
                <thead>
                  <tr>
                    <th>
                      {u[3]} · {u[4]}
                    </th>
                    <th>{copy.feature.first}</th>
                    <th>{copy.feature.other}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.pairs.map((p, i) => (
                    <tr key={i}>
                      <td>
                        <a href={"/" + lang + guides[i]}>
                          {p.sin} · {p.virtue}
                        </a>
                      </td>
                      <td>{roles[i][0]}</td>
                      <td>{roles[i][1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          }
          <section data-ent-module="profiles" id="guides">
            <h2>{u[7]}</h2>
            <div className={s.grid}>
              {copy.pairs.map((p, i) => (
                <article
                  key={i}
                  data-ent-result-id={guides[i].split("/").pop()}
                >
                  <h3 data-ent-title>{roles[i][2]}</h3>
                  <p data-ent-hook>{roles[i][3]}</p>

                  <a data-ent-guide href={"/" + lang + guides[i]}>
                    {p.sin} · {p.virtue} {lang === "ar" ? "←" : "→"}
                  </a>
                </article>
              ))}
            </div>
          </section>
          <section data-ent-module="interpretation">
            <h2>{u[8]}</h2>
            <div className={s.grid}>
              {u.slice(9, 12).map((t) => (
                <p data-ent-interpretation key={t}>
                  {t}
                </p>
              ))}
            </div>
          </section>
          <section data-ent-module="related">
            <h2>{u[12]}</h2>
            {hasArticle ? (
              <a href={"/" + lang + article}>
                {u[41]} {lang === "ar" ? "←" : "→"}
              </a>
            ) : (
              <a href="#guides">{u[7]}</a>
            )}
          </section>
          <section data-ent-module="comparison">
            <h2>{u[13]}</h2>
            <table>
              <thead>
                <tr>
                  {u.slice(14, 18).map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[18, 21, 24].map((n, i) => (
                  <tr key={n}>
                    <td>{u[n]}</td>
                    <td>{u[n + 1]}</td>
                    <td>{["28 × 1–5", "7 × 2", "7 + 7"][i]}</td>
                    <td>{u[n + 2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      }
      questions={
        <>
          {" "}
          <section data-ent-module="reference">
            <VisualFAQ
              id="sins-faq"
              caption={u[27]}
              title={copy.h1 + " · " + u[27]}
            >
              {copy.faq.map(({ q, a }, i) => (
                <VisualQuestion marker key={i} question={q} open={i < 3}>
                  {lang === "ar"
                    ? a.split(/(1080 × 1440)/).map((part, k) =>
                        k % 2 ? (
                          <bdi key={k} dir="ltr">
                            {part}
                          </bdi>
                        ) : (
                          part
                        ),
                      )
                    : a}
                </VisualQuestion>
              ))}
            </VisualFAQ>
            <details data-ent-boundary>
              <summary>{u[28]}</summary>
              <p>{u[29]}</p>
              {
                <p>
                  {copy.feature.method}{" "}
                  <a href={source.references[0].url} lang="en">
                    Catechism §1866
                  </a>
                </p>
              }
            </details>
            <VisualFinish
              title={copy.feature.jump}
              intro={copy.feature.intro}
              action={cta}
              facts={u[1].split(/\s*[·•]\s*/u)}
            />
          </section>
          {
            <Sticky
              title={copy.h1}
              rtl={lang === "ar"}
              path={path}
              label={u[0]}
            />
          }
          {schema}
        </>
      }
    />
  );
}
