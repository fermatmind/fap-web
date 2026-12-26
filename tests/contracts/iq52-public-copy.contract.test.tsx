import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { IqStandardResult } from "@/components/result/iq/IqStandardResult";

it.each([
  ["en", "Take the career planning test", "Career94 assessment preview"],
  ["zh", "做职业规划测试", "Career94 职业测试样张"],
  ["zh-TW", "做職涯規劃測驗", "Career94 職涯測驗範例"],
] as const)("limits the career action to IQ52 samples in %s", (locale, action, original) => {
  for (const sample of [true, false]) {
    for (const total of [40, 52]) {
      const html = renderToStaticMarkup(<IqStandardResult locale={locale} sample={sample}
        presentation={{ total, correct: 20, percentCorrect: 50, standardScore: 100,
          scoreKind: "beta_reference", referenceSource: null, dimensions: [], blocked: false }} />);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const link = doc.querySelector("#career-exploration p a");
      expect(link?.getAttribute("href")).toBe(`/${locale}/tests/career-planning-and-work-style-test`);
      expect(link?.textContent).toBe(sample && total === 52 ? action : original);
    }
  }
});
