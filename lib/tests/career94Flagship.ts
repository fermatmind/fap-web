import { career94ZhFlagship } from "./career94ZhLanding";
import type { DisplayLocale } from "@/lib/i18n/locales";

export type Career94Link = { label: string; href: string };
export type Career94Card = { title: string; text: string; note?: string; link?: Career94Link };
export type Career94Cell = string | Career94Link;

export type Career94Block =
  | { type: "cards"; items: readonly Career94Card[]; columns: 2 | 3 | 4; tone?: "scope" | "matrix" | "tradeoffs" | "jobs" | "pool" | "life" | "steps" | "evidence" }
  | { type: "rail"; title: string; items: readonly Career94Card[]; layout: "timeline" | "decision" | "activity"; durations?: readonly number[]; note?: string }
  | { type: "table"; title: string; columns: readonly string[]; rows: readonly (readonly Career94Cell[])[]; layout: "science" | "scoring" | "career" | "tools" }
  | { type: "formula"; title: string; formula: string; text: string; scale?: { label: string; points: readonly { value: number; label: string }[] } }
  | { type: "scale"; title: string; label: string; points: readonly {value: number; label: string}[]; text: string }
  | { type: "theory"; left: Career94Card; right: Career94Card; title: string }
  | { type: "links"; items: readonly Career94Link[] }
  | { type: "sample"; title: string; checklist: readonly string[] }
  | { type: "start" }
  | { type: "faq" };

type Chapter = { id: string; title: string; label: string; tone?: "dark" | "warm"; lead: string; blocks: readonly Career94Block[] };
type Chapters = readonly [Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter, Chapter];

export type Career94FlagshipContent = {
  locale: DisplayLocale;
  language: string;
  brand: string;
  publisher: { name: string; description: string };
  breadcrumb: { home: Career94Link; tests: Career94Link };
  title: string;
  description: string;
  heading: readonly string[];
  eyebrow: string;
  intro: string;
  promises: readonly string[];
  start: Career94Link;
  resume: string;
  entryNote?: string;
  sample: Career94Link;
  sampleLabels: readonly string[];
  sampleCodeNote: string;
  sampleCaption: string;
  samplePreview: {
    title: string;
    example: string;
    tabs: readonly [string, string, string];
    code: string;
    tie: string;
    score: string;
    reading: string;
    action: string;
    tip: string;
  };
  tradeoffLabels: { hours: string; income: string; learning: string };
  labels: { sections: string; retakeCaption: string; scoreGap: string; scoringSteps: readonly Career94Card[] };
  toc: string;
  first: { progress: string; hint: string };
  swipe: { cards: string; table: string };
  chapters: Chapters;
  faq: readonly { question: string; answer: string }[];
  closing: string;
  editorial: { team: string; version: string; reviewed: string; links: readonly Career94Link[] };
};

export const career94FlagshipContent: Partial<Record<DisplayLocale, Career94FlagshipContent>> = { zh: career94ZhFlagship };
