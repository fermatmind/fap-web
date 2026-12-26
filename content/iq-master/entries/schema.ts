export type Guide = {
  intro: string;
  links: readonly [string, string][];
  /** Stable module IDs, excluding the fixed final FAQ and action. */
  chapterOrder?: readonly string[];
  anchorOrder?: readonly number[];
};

export type ChapterCopy = { title?: string; question?: string; lead?: string };
export type Edition = {
  navigation: Readonly<Record<string, string>>;
  sections: Record<string, ChapterCopy>;
  guide: Guide;
};

export type JobBenefitsCopy = {
  intro: string[];
  points: [string, string, string, string][];
  title: string;
  caption: string;
  names: [string, string, string, string];
  assistance: string;
  reliance: string;
  note: string;
};
