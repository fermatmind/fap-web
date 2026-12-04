import { rows } from "@/public/datasets/fermatmind-history-personality-atlas.json";

const typeCounts = new Map<string, number>();
for (const row of rows) {
  const type = row.biographical_mbti;
  typeCounts.set(type, (typeCounts.get(type) ?? 0) + 1);
}

export const historySampleSize = rows.length;
export const historyEuropeCount = rows.filter(row => row.region_en === "Europe").length;

export function historyTypeCount(type: string): number {
  return typeCounts.get(type) ?? 0;
}
