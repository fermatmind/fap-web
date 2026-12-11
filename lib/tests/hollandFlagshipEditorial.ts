import { hollandLandingContent } from "@/content/tests/flagship/holland";
import type { HollandLocale } from "./hollandLanding";

export function hollandEditorialFaq(locale: HollandLocale) {
  return hollandLandingContent[locale].faq;
}

export function hollandEditorialSlots(locale: HollandLocale) {
  return hollandLandingContent[locale].chapters;
}
