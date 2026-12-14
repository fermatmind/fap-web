import { RecognitionScoreComparisons } from "@/components/questionnaires/RecognitionScoreComparisons";
import type { ReactNode } from "react";
import type { traditionalSevenSins } from "@/lib/i18n/zh-TW/sevenSins";

export function SevenSinsReading({ profile, level = 2, afterIntro }: { profile: typeof traditionalSevenSins.profiles[number]; level?: 1 | 2; afterIntro?: ReactNode }) {

  return <article className="space-y-6">
    {level !== 1 && <h2 className="text-3xl font-bold">{profile.title["zh-TW"]}</h2>}
    <p className="text-xl leading-8">{profile.headline["zh-TW"]}</p>
    {level !== 1 && <p className="leading-8">{profile.summary["zh-TW"]}</p>}
    <p className="leading-8">{profile.scoreReading["zh-TW"]}</p>
    {afterIntro}
    {profile.sections.map(section => <section id={level === 1 ? "report-" + section.id : undefined} key={section.id} className="space-y-3"><h3 className="text-xl font-semibold">{section.title["zh-TW"]}</h3>{section.paragraphs.map((paragraph, index) => <p key={index} className="whitespace-pre-line leading-8">{paragraph["zh-TW"]}</p>)}
      {level === 1 && profile.id === "recognition-reading" && section.id === "numbers" && <RecognitionScoreComparisons locale="zh-TW" />}
    </section>)}
  </article>;
}
