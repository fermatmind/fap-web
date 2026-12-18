import type { Language } from "./registry";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { PortfolioFlagshipLanding } from "@/components/tests/PortfolioFlagshipLanding";
import { mainUrl } from "./product";
import { hasInlineChoice } from "./firstChoice";

const labels = {
  en: () => import("./locales/en.json"),
  zh: () => import("./locales/zh.json"),
  "zh-TW": () => import("./locales/zh-TW.json"),
};

// Adapt the existing localized flagship content. The full form and saved reports stay in /take.
export async function liveLanding(quiz: Questionnaire, lang: Language) {
  const { slug, version, minutes } = quiz;
  if (!hasInlineChoice(slug)) throw Error("Unregistered pilot");
  const key = lang === "en" ? "en" : "zh";
  const loaders = {
    flower: () => import("./products/flower"),
    "moon-phase": () => import("./products/moon"),
    "difficult-person-test": () => import("./products/difficult"),
  };
  const { Page } = await loaders[slug]();
  const ui: Record<string, string> = { ...(await labels[lang]()).default };
  delete ui.local;
  const q = quiz.questions[0];
  return (
    <PortfolioFlagshipLanding
      quiz={quiz}
      locale={lang}
      template={({
        copy,
        profiles,
        insight,
        afterProfiles,
        heroLinks,
        rules,
        exploreLinks,
      }) => {
        const lunar = slug === "moon-phase";
        return (
          <Page
            data={{
              slug,
              lang,
              version,
              minutes,
              canonical: mainUrl(lang, slug),
              take: false,
              ui,
              questionCount: quiz.questions.length,
              questions: [
                {
                  id: q.id,
                  prompt: q.prompt[key],
                  options: q.options.map((o) => ({
                    id: o.id,
                    text: o.label[key],
                  })),
                },
              ],
              title: copy.title,
              intro: copy.description,
              facts: copy.facts,
              formula: copy.formula,
              rows: profiles.map(({ id, lead, range }) => ({
                id: id!,
                name: range,
                detail: lead,
              })),
              faq: copy.faq.map(([question, answer]) => [question, answer]),
              editorial: {
                note: heroLinks,
                method: insight,
                boundary: rules,
                interpretation: afterProfiles,
                summary: (
                  <>
                    {lunar && <p>{copy.facts}</p>}
                    {copy.benefits.map(([a, b]) => (
                      <article key={a}>
                        <h3>{a}</h3>
                        <p>{b}</p>
                      </article>
                    ))}
                  </>
                ),
                related: {
                  title: copy.exploreTitle,
                  body: (
                    <ul>
                      {copy.explore.map(([a, b, c], i) => (
                        <li key={a}>
                          <strong>{a}</strong> · {b}{" "}
                          <a href={exploreLinks[i]}>{c}</a>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                comparison: {
                  title: copy.compareTitle,
                  body: (
                    <table>
                      <thead>
                        <tr>
                          {copy.columns.map((c) => (
                            <th scope="col" key={c}>
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {copy.compare.map(([a, ...cells]) => (
                          <tr key={a}>
                            <th scope="row">{a}</th>
                            {cells.map((value, i) => (
                              <td key={i}>{value}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ),
                },
              },
            }}
          />
        );
      }}
    />
  );
}
