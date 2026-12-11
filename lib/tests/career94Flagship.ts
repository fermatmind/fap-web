import { career94ZhFlagship } from "./career94ZhLanding";
import type { DisplayLocale } from "@/lib/i18n/locales";

export type Career94Link = { label: string; href: string };
type Field = { label: string; text: string };
type Card = { title: string; text?: string; badge?: string; chips?: readonly string[]; fields?: readonly Field[]; link?: Career94Link };
type Cell = string | Career94Link;
type Group = "standard" | "jobs" | "tradeoffs" | "compare" | "evidence" | "steps" | "days" | "workshop";

export type Career94Block =
  | { type: "cards"; items: readonly Card[]; columns: 1 | 2 | 3 | 4; variant?: Group; title?: string; caption?: string }
  | { type: "modules"; items: readonly (Card & { count: number; countLabel: string })[]; label: string }
  | { type: "spectra"; items: readonly (Card & { axis: "coordination" | "method_discretion" | "task_switching" | "external_contact" | "physical_activity"; ends: readonly [string, string] })[]; scale: string }
  | { type: "funnel"; items: readonly Card[]; sources: readonly Card[] }
  | { type: "formula"; title: string; formula: string; reverse: string; direct: string; mean: string; unit: string }
  | { type: "table"; title: string; columns: readonly string[]; rows: readonly (readonly Cell[])[] }
  | { type: "note"; title: string; text: string }
  | { type: "links"; items: readonly Career94Link[] }
  | { type: "sample"; free: Card; deep: Card }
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
  intro: string;
  trust: readonly string[];
  promises: readonly string[];
  start: Career94Link;
  resume: string;
  sample: Career94Link;
  sampleLabels: readonly string[];
  sampleCandidates: () => readonly { slug: string; name: string; task?: string }[];
  sampleCaption: string;
  samplePreview: {
    title: string; example: string; tie: string; free: string; candidates: string; top: string; remaining: string;
    deep: string; source: string; fields: readonly Field[];
  };
  sections: string;
  toc: string;
  first: { progress: string; hint: string };
  swipe: string;
  chapters: Chapters;
  faq: readonly { question: string; answer: string }[];
  closing: string;
  editorial: { team: string; version: string; reviewed: string; links: readonly Career94Link[] };
};

export const career94FlagshipContent: Partial<Record<DisplayLocale, Career94FlagshipContent>> = { zh: career94ZhFlagship };
