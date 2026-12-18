import type { Questionnaire, Text } from "@/lib/questionnaires/types";
import { FirstQuestion } from "./products/FirstQuestion";
import { canResumeChoice } from "./firstChoice";
import styles from "./collection.module.css";

export function InlineChoice({
  quiz,
  lang,
  read,
  label,
}: {
  quiz: Questionnaire;
  lang: string;
  read: (t: Text) => string;
  label: string;
}) {
  if (!canResumeChoice(quiz.slug) || quiz.kind !== "archetype") return null;
  const q = quiz.questions[0];
  if (!q || q.interaction || q.options.some((o) => o.paletteSwatches))
    return null;
  return (
    <section id="ent-play" data-entry="quiz" className={styles.entry}>
      <FirstQuestion
        d={{
          canonical: `https://fermatmind.com/${lang}/tests/explore/${quiz.slug}`,
          questionCount: quiz.questions.length,
          version: quiz.version,
          ui: { start: label },
          questions: [
            {
              id: q.id,
              prompt: read(q.prompt),
              options: q.options.map((o) => ({
                id: o.id,
                text: read(o.label),
              })),
            },
          ],
        }}
      />
    </section>
  );
}
