import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import type { ContentLocale } from "@/lib/i18n/locales";
import { formText, type FormCopy } from "@/lib/i18n/formCopy";
import copy from "./copy.json";
export type Language = "zh" | "en" | "zh-TW";
const translations: Record<string, string[]> = copy;
type Question = [string,string[]];
export type JobCopy = FormCopy & {
  quoteClose:string; title:string; clear:string; selected:string;
  questions:Record<number,Question>; overrides:Record<string,Record<number,Question>>;
  titles:Record<string,string>;
  tasks:Record<string,{rows:string[][]; duties:string[]; shared?:boolean}>;
};
export const translator = (locale: ContentLocale, native?:JobCopy) => (text: string) => {
  if (isAddedLocale(locale)) {
    if (!native || native.release.locale !== locale || native.release.object !== "ai-job-replacement") throw new Error("MISSING_JOB_COPY");
    return formText(native,text);
  }
  return locale === "zh"
    ? text
    : (translations[text]?.[locale === "en" ? 0 : 1] ?? text);
};
