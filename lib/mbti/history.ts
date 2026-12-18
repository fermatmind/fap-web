import "server-only";
import { historyPeople } from "@/lib/entertainment/global-history/people";
import { getHistoryResult } from "@/lib/entertainment/global-history/result-v2";

import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
export async function getRows(lang: "zh" | "zh-TW" | "en") {
  const convert =
    lang === "zh-TW" ? await loadTraditionalAssessmentText() : null;
  const text = (v: { zh: string; en: string; "zh-TW"?: string }) =>
    convert ? (v["zh-TW"] ?? convert(v.zh)) : (v[lang] ?? v.zh);
  return historyPeople.flatMap((person) => {
    const profile = getHistoryResult(person);
    if (!profile) return [];
    return [
      {
        id: person.id,
        name: text(person.name),
        bio: text(person.bio),
        field: text(person.field),
        type: profile.personality_benchmark.inferred_mbti,
      },
    ];
  });
}

export const historyTypes = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP",
];
