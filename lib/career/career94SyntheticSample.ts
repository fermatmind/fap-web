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
