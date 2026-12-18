import { MentalAgeClassicPage } from "@/components/questionnaires/MentalAgeClassicPage";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { Atlas } from "../Atlas";
import type { PageData } from "./model";
import "../master.css";
export function Page({
  data: d,
}: {
  data: PageData & { quiz: Questionnaire; landing?: string };
}) {
  if (d.slug !== "mental-age")
    return (
      <main className="ent-guide">
        <a href={d.landing}>{d.ui.start}</a>
        <h1>{d.title}</h1>
        <Atlas
          rows={d.rows}
          columns={[d.ui.profile, d.ui.detail]}
          title={d.title}
        />
      </main>
    );
  return (
    <MentalAgeClassicPage
      guide
      quiz={d.quiz}
      locale={d.lang === "en" ? "en" : "zh"}
      traditionalCopy={d.lang === "zh-TW" ? (x) => x : undefined}
      atlas={
        <section className="ent-guide" aria-labelledby="atlas-title">
          <h2 id="atlas-title">{d.ui.atlas}</h2>
          <nav aria-label={d.ui.atlas}>
            {d.rows
              .filter((_, i) => i % 10 === 0)
              .map((r, i) => (
                <a key={r.id} href={"#result-" + r.id}>
                  {i * 10 + 1}–{Math.min(i * 10 + 10, d.rows.length)}
                </a>
              ))}
          </nav>
          <Atlas
            rows={d.rows}
            columns={[d.ui.card, d.ui.caption]}
            title={d.ui.atlas}
          />
        </section>
      }
    />
  );
}
