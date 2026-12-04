import type { ModularComparisonSpec } from "../../modularComparison";

type AuthoredSpec = Omit<ModularComparisonSpec, "locale" | "faqs" | "checklist"> & {
  locale: ModularComparisonSpec["locale"] | "zh-CN";
  h1?: string;
  checklist: Omit<ModularComparisonSpec["checklist"], "defaultInterviewQuestions"> & {
    defaultInterviewQuestions: readonly (string | { label: string; question: string })[];
  };
  faqs: readonly (Omit<ModularComparisonSpec["faqs"][number], "id"> & { id?: string })[];
};

export const authoredWave3Wave4Specs: readonly AuthoredSpec[];
