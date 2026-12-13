import {
  sevenSinsResultRadarPoint,
  sevenSinsResultRadar,
  type SevenSinsTrack,
} from "@/lib/questionnaires/sevenSinsCard";

// The same pair occupies the same height on both sides of the chart.
export function ray(side: SevenSinsTrack, index: number, score: number) {
  const { center } = sevenSinsResultRadar;
  const { x, y } = sevenSinsResultRadarPoint(side, index, score);
  return [x - center.x, y - center.y] as const;
}
