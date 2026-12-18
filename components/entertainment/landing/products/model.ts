import type { AtlasRow } from "../product";
import type {
  Pilot,
  Language,
} from "@/components/entertainment/landing/registry";
export type Question = {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
};
export type Row = AtlasRow;
export type PageData<S extends string = Pilot> = {
  slug: S;
  lang: Language;
  canonical: string;
  take: boolean;
  atlas?: string | null;
  guide?: string | null;
  auxiliary?: { href: string; label: string }[];
  invite?: string;
  sample?: string[];
  lengths?: number[];
  scoring?: Record<string, unknown>;
  ui: Record<string, string>;
  title: string;
  intro: string;
  facts: string;
  formula: string;
  editorial?: {
    note: React.ReactNode;
    method: React.ReactNode;
    boundary: React.ReactNode;
    interpretation: React.ReactNode;
    summary: React.ReactNode;
    related: { title: string; body: React.ReactNode };
    comparison: { title: string; body: React.ReactNode };
  };
  questionCount?: number;
  questions: Question[];
  rows: Row[];
  faq: [string, string][];
  version: string;
  minutes: number;
};
