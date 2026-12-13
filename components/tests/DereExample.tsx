import Image from "next/image";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { scoreArchetypeQuestionnaire } from "@/lib/questionnaires/basicScoring";

const picks = ["tsundere", "kuudere", "dandere", "deredere"];
const colors = ["#b8322b", "#116085", "#704b90", "#aa4900"];

export function DereExample({ quiz }: { quiz: Questionnaire }) {
  const answers = Object.fromEntries(
    quiz.questions.map((q, i) => {
      const id = picks[i < 12 ? i % 2 : i < 15 ? 2 : 3];
      return [q.id, q.options.find((o) => o.directionId === id)?.id];
    }),
  );
  const example = scoreArchetypeQuestionnaire(quiz, answers);
  if (example.status !== "complete") throw new Error("Invalid Dere example");
  return (
    <figure
      id="dere-result-preview"
      className="min-w-0 scroll-mt-24 rounded-2xl bg-white p-4 text-slate-900 shadow-sm"
    >
      <figcaption className="mb-3 font-bold">Example result · Tsundere and Kuudere tie</figcaption>
      <div className="grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_38%]">
        <div>
          <dl className="grid gap-3">
            {picks.map((id, i) => (
              <div key={id} className="grid grid-cols-[1fr_auto] gap-1">
                <dt className="capitalize">{id}</dt>
                <dd className="font-semibold">{example.counts[id]} / 16</dd>
                <dd aria-hidden="true" className="col-span-2 flex gap-0.5">
                  {Array.from({ length: 16 }, (_, j) => (
                    <span
                      key={j}
                      className="h-2 flex-1 rounded-sm"
                      style={{ backgroundColor: j < example.counts[id] ? colors[i] : "#e4e7eb" }}
                    />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">
            One choice per scene adds up to 16. Both styles with six choices get a full reading.
          </p>
        </div>
        <Image
          className="mx-auto w-full max-w-[235px] rounded-lg"
          src="/images/dere-en/example.png"
          width={1080}
          height={1440}
          sizes="235px"
          alt="Full Breakdown PNG showing the same two-way tie and all four counts"
        />
      </div>
      <p className="mt-3 text-sm">
        Save a free PNG without signing up. Simple Card shows your top styles. Choose Full Breakdown to
        include all four counts.
      </p>
    </figure>
  );
}
