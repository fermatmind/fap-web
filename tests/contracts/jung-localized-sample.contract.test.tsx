import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { LocalizedJungSample } from "@/components/result/jung/JungReportPreview";
import en from "@/components/result/jung/assets/publicSample.en.json";
import tw from "@/components/result/jung/assets/publicSample.zh-TW.json";
import { ArchetypeFlagshipLanding } from "@/components/tests/flagship/ArchetypeFlagshipLanding";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
describe("Jung public sample and landing", () => {
  for (const locale of ["en", "zh-TW"] as const) {
    it(`keeps exact scores, rank and sample paths in ${locale}`, () => {
      const copy = locale === "en" ? en : tw;
      const doc = new DOMParser().parseFromString(
        renderToStaticMarkup(
          <LocalizedJungSample locale={locale} copy={copy} />,
        ),
        "text/html",
      );
      const rows = Array.from(
        doc.querySelectorAll(
          '[data-report-mode="sample"] button[aria-pressed]',
        ),
      );
      expect(
        rows.map((row) => Number(row.querySelector("b")?.textContent)),
      ).toEqual([
        87.5, 75, 62.5, 56.25, 50, 43.75, 37.5, 31.25, 25, 18.75, 12.5, 6.25,
      ]);
      expect(
        new Set(rows.map((row) => row.querySelector("span")?.textContent)).size,
      ).toBe(12);
      if (locale === "en")
        expect(doc.body.textContent).not.toMatch(/\p{Script=Han}/u);
      const page = new DOMParser().parseFromString(
        renderToStaticMarkup(<ArchetypeFlagshipLanding locale={locale} />),
        "text/html",
      );
      expect(
        page.querySelectorAll(`a[href="/${locale}/reports/samples/archetypes"]`)
          .length,
      ).toBe(10);
    });
  }
});
