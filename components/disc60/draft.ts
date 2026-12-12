import { randomUuid } from "@/lib/browser/compat";
import type { DisplayLocale } from "@/lib/i18n/locales";
import items from "./questions.json";

const form = "disc_likert_60";
const version = "2.0.0";
const revision = "disc60-2.0.0-1";
const ttl = 24 * 60 * 60 * 1000;
const ids = new Set(items.map(item => item.id));

export const key = (locale: DisplayLocale) => `fm:assessment:disc:${form}:${version}:${locale}`;

export function createDraft(locale: DisplayLocale, owner: string) {
  return {
    form_code: form, form_version: version, bank_revision: revision, locale, owner,
    answers: {} as Record<string, string>, current_group: 0, client_ref: randomUuid(),
    saved_at: Date.now(), active_ms: 0,
    submission_state: "answering" as "answering" | "review" | "submitting" | "retryable_error",
    handoff: false,
  };
}
export type Draft = ReturnType<typeof createDraft>;

export function readDraft(raw: string, locale: DisplayLocale, owner: string): Draft | null {
  try {
    const value: Draft = JSON.parse(raw);
    if (!owner || value.owner !== owner || value.locale !== locale || value.form_code !== form ||
        value.form_version !== version || value.bank_revision !== revision ||
        !Number.isSafeInteger(value.saved_at) || value.saved_at > Date.now() || Date.now() - value.saved_at >= ttl ||
        !Number.isSafeInteger(value.active_ms) || value.active_ms < 0 ||
        !Number.isInteger(value.current_group) || value.current_group < 0 || value.current_group > 9 ||
        typeof value.handoff !== "boolean" || typeof value.client_ref !== "string" ||
        !/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(value.client_ref) ||
        !["answering", "review", "submitting", "retryable_error"].includes(value.submission_state) ||
        !value.answers || typeof value.answers !== "object" || Array.isArray(value.answers)) return null;
    const answers = Object.entries(value.answers);
    if (items.slice(0,value.current_group*6).some(item => !value.answers[item.id]) ||
        answers.some(([id, x]) => !ids.has(id) || typeof x !== "string" || !/^[1-5]$/.test(x)) ||
        (value.submission_state !== "answering" && answers.length !== 60) ||
        (value.handoff && (answers.length !== 1 || !value.answers[items[0].id] || value.current_group))) return null;
    return value;
  } catch {
    return null;
  }
}
