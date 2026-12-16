import type { Language } from "./i18n";
import type { Form } from "./model";
import top from "./top.json";
// Localized lists can have different rows. Only suggest a category for an explicit action.
const rules: [Form, RegExp][] = [
  [
    "S",
    /^(?:Final sign-off|Audit opinions and final sign-off|最終簽|重大判斷、審計意見)/i,
  ],
  ["W", /^(?:draft |write |outline |compose |起草|撰寫|編寫)/i],
  [
    "D",
    /^(?:invoice checks|bank reconciliation|organize records|match records|record preparation|整理資料|發票與憑證|銀行對[賬帳])/i,
  ],
  [
    "R",
    /^(?:review |compare |version checks|month-end close and draft|月結、財務報表|audit |check |查閱|查核|檢查|審查|比對|全量交易掃描)/i,
  ],
  ["C", /^(?:negotiate |coordinate |resolve conflicts|協調|協商|與客戶溝通)/i],
  ["F", /^(?:install |repair |replace or repair|安裝|維修|更換)/i],
];
export function localizedPreset(
  locale: Language,
  slug: string,
  title: string,
): Form | undefined {
  if (locale === "zh" || !Object.prototype.hasOwnProperty.call(top, slug))
    return;
  return rules.find(([, pattern]) => pattern.test(title))?.[0];
}
