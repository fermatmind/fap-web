import englishBands from "./interest-band-readings.en.json";
import traditionalBands from "./interest-band-readings.zh-TW.json";
import englishContexts from "./interest-profile-contexts.en.json";
import traditionalContexts from "./interest-profile-contexts.zh-TW.json";
import { getInterestProfileContexts, interestReadings } from "./interest-readings.zh-CN";
import type { Career94ReportLocale } from "./report-copy";
import type { RiasecCode } from "./schema";

type Contexts = Readonly<Record<string, Readonly<Record<RiasecCode, string>>>>;
const profileContexts: Record<Exclude<Career94ReportLocale, "zh">, Contexts> = {
  "zh-TW": traditionalContexts,
  en: englishContexts,
};

const bandReadings = { zh: interestReadings, "zh-TW": traditionalBands, en: englishBands } as const;

export function hasLocalizedInterestReadings(locale: Career94ReportLocale, id: string) {
  return id !== "protected" && (locale === "zh" || Object.prototype.hasOwnProperty.call(profileContexts[locale], id));
}

export function getLocalizedInterestReadings(locale: Career94ReportLocale, id: string) {
  if (!hasLocalizedInterestReadings(locale, id)) throw new Error(`Missing Career94 interest copy: ${locale}/${id}`);
  return {
    contexts: locale === "zh" ? getInterestProfileContexts(id) : profileContexts[locale][id],
    readings: bandReadings[locale],
  };
}
