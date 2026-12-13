import type { PageProps } from "@/lib/sevenSinsLocal/content";
import { Radar, tracks, type Scores } from "./Radar";
import { SaveCard } from "./SaveCard";
import s from "./local.module.css";
const notes = {
  es: [
    "En el mismo par destacan las dos tendencias. ¿En qué momentos aparece cada una?",
    "Hay un empate. Recuerda un ejemplo de cada tendencia destacada.",
  ],
  pt: [
    "As duas tendências do mesmo par se destacam. Quando cada uma aparece?",
    "Há empate. Pense em um exemplo de cada tendência em destaque.",
  ],
  de: [
    "Beide Seiten desselben Paares sind stark ausgeprägt. Wann zeigt sich welche Seite?",
    "Mehrere Werte liegen gleichauf. Finde für jede dieser Tendenzen ein Beispiel.",
  ],
  fr: [
    "Les deux tendances d’une même paire ressortent. Quand chacune se manifeste-t-elle ?",
    "Plusieurs scores sont à égalité. Trouvez un exemple pour chaque tendance en tête.",
  ],
  it: [
    "Spiccano entrambe le tendenze della stessa coppia. Quando emerge ciascuna?",
    "Ci sono punteggi a pari merito. Pensa a un esempio per ogni tendenza in testa.",
  ],
  id: [
    "Kedua sisi dalam satu pasangan sama-sama menonjol. Kapan masing-masing muncul?",
    "Ada skor tertinggi yang sama. Ingat satu contoh untuk setiap kecenderungan yang menonjol.",
  ],
  tr: [
    "Aynı çiftin iki yönü de öne çıkıyor. Hangisi ne zaman beliriyor?",
    "En yüksek puanı paylaşan eğilimler var. Her biri için bir örnek düşün.",
  ],
  pl: [
    "Obie strony tej samej pary są wyraźne. Kiedy ujawnia się każda z nich?",
    "Kilka wyników zajmuje pierwsze miejsce. Przypomnij sobie przykład każdej z tych tendencji.",
  ],
};
export function Result({
  rows,
  reset,
  pattern,
  ...props
}: PageProps & { rows: Scores; pattern: string; reset: () => void }) {
  const { copy, u } = props;
  return (
    <main className={s.read}>
      <h1>{u[34]}</h1>
      {tracks.map((track, i) => {
        const peak = Math.max(...rows.map((r) => r[track]));
        return (
          <p key={track}>
            {u[i + 3]} ·{" "}
            <b>
              {copy.pairs
                .filter((_, j) => rows[j][track] === peak)
                .map((p) => p[track])
                .join(" · ")}{" "}
              — {Math.round(peak)}
            </b>
          </p>
        );
      })}
      {pattern === "same" || pattern === "tied" ? (
        <p>{notes[props.lang][pattern === "same" ? 0 : 1]}</p>
      ) : null}
      <Radar rows={rows} copy={copy} u={u} />
      <SaveCard {...props} rows={rows} />
      <p>
        {u[6]} {u[29]}
      </p>
      {copy.pairs.map((p, i) => (
        <details key={i}>
          <summary>
            {p.sin} {Math.round(rows[i].sin)} · {p.virtue}{" "}
            {Math.round(rows[i].virtue)}
          </summary>
          {p.sections.map((section, j) => (
            <div key={j}>
              <h3>{section.title}</h3>
              {section.paragraphs.map((t, k) => (
                <p key={k}>{t}</p>
              ))}
            </div>
          ))}
        </details>
      ))}
      <button onClick={reset}>{u[37]}</button>
    </main>
  );
}
