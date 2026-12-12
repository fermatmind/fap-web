import fixture from "@/content/career94/ira-synthetic-sample.json";
import { isCareer94ProfilePayload } from "@/components/career/result-v2/savedReportData";

export const career94SyntheticFirstQuestion = fixture.firstQuestion;

export function career94SyntheticInterest() {
  const profile = career94SyntheticProfile();
  const axes = ["R", "I", "A", "S", "E", "C"] as const;
  const scores = axes.map(axis => ({ axis, score: profile.axes.interest[axis].score ?? 0 }));
  const rank = [...scores].sort((a, b) => b.score - a.score);
  return { scores, code: rank.slice(0, 3).map(({ axis }) => axis).join(""), tie: rank.filter(({ score }) => score === rank[2]?.score).map(({ axis }) => axis) };
}

export function career94SyntheticProfile() {
  if (!isCareer94ProfilePayload(fixture.profile)) throw new Error("Invalid synthetic Career94 projection.");
  return fixture.profile;
}

export function career94SyntheticMethodExample() {
  // A separate worked example using real question keys and mixed illustrative responses.
  const items = [
    { id: "career_v1_044", reverse: false, raw: 4 },
    { id: "career_v1_049", reverse: false, raw: 4 },
    { id: "career_v1_054", reverse: true, raw: 3 },
    { id: "career_v1_059", reverse: true, raw: 1 },
  ] as const;
  const answers = items.map(item => ({ ...item, value: item.reverse ? 6 - item.raw : item.raw }));
  const mean = answers.reduce((sum, item) => sum + item.value, 0) / answers.length;
  return { answers, mean, score: 25 * (mean - 1) };
}
