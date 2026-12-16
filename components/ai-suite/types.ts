import type {
  AiSuiteLocale,
  ToolContentPack,
} from "../../lib/ai-suite/schemas/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SharedContentPack = Record<string, any>;

export interface ToolPageProps {
  locale: AiSuiteLocale;
  pseudoRtl?: boolean;
  toolPack: ToolContentPack;
  sharedPack: SharedContentPack;
  allToolTitles: Record<string, string>;
  directory?: import("./JobLookup").DirectoryRow[];
  guide?: import("./Guide").GuideData;
}
