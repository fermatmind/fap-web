import type { ModularComparisonSpec, ModularToolCard } from "../../modularComparison";

type AuthoredToolCard = Omit<ModularToolCard, "meta"> & { meta?: string };
export type AuthoredWave3Spec = Omit<ModularComparisonSpec, "locale" | "tools"> & {
  locale: "zh" | "zh-CN";
  h1?: string;
  tools: Omit<ModularComparisonSpec["tools"], "cards"> & { cards: readonly AuthoredToolCard[] };
};

export const authoredWave3Specs: readonly AuthoredWave3Spec[];
