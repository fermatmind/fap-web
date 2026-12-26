import { expect, it } from "vitest";
import { resolveLocaleSwitchHref, resolveTraditionalSwitchHref } from "@/components/i18n/useLocaleSwitchHref";

const take = "/tests/mbti-personality-test-16-personality-types/take";
for (const from of ["zh", "zh-TW", "en"]) {
  for (const to of ["zh", "zh-TW", "en"] as const) {
    if (from === to) continue;
    const href = (query: string) => to === "zh-TW"
      ? resolveTraditionalSwitchHref("/" + from + take, undefined, query)
      : resolveLocaleSwitchHref("/" + from + take, to, undefined, query);
    it(from + " → " + to + " retains only the MBTI form", () => {
      for (const n of [36, 93, 144]) {
        for (const arg of ["form=mbti_", "form_code=standard_", "form="]) {
          expect(href("?" + arg + n + "&attempt_id=a&answer=A&token=t&release=R2")).toBe("/" + to + take + "?form=mbti_" + n);
        }
      }
      expect(href("?form=x")).toBe("/" + to + take.slice(0, -5));
      expect(href("?answer=A")).toBe("/" + to + take);
    });
  }
}
