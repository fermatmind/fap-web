import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { MbtiReaderHero } from "@/components/personality/MbtiReaderLayout";
import slugs from "./mbti-reader-slugs.json";
import { MBTI_GUIDE_TYPES } from "@/lib/personality/mbtiTypeGuide";
import { reportText } from "@/lib/personality/mbtiReportText";
import {
  mbtiFunctionStacks,
  type MbtiLandingType,
} from "@/lib/mbti/landingTypeDynamics";

it.each(["zh", "zh-TW", "en"] as const)(
  "binds every %s reader card to its own type, in route order",
  (locale) => {
    const root = document.createElement("div");
    const types = MBTI_GUIDE_TYPES.map((type) => type.code);
    expect(new Set(types).size).toBe(16);
    expect(new Set(slugs).size).toBe(184);
    for (const suffix of ["-A", "-T"]) {
      const scenes = types.map((code) => reportText(code + suffix, locale)[0]);
      expect(new Set(scenes).size).toBe(16);
    }
    for (const slug of slugs) {
      const codes = slug.toUpperCase().split("-VS-");
      root.innerHTML = renderToStaticMarkup(
        <MbtiReaderHero
          locale={locale}
          slug={slug}
          id="test"
          kind={codes.length === 1 ? "detail" : "comparison"}
          title={slug}
        />,
      );
      const cards = Array.from(
        root.querySelectorAll<HTMLElement>("[data-type-card]"),
      );
      expect(cards.map((card) => card.dataset.typeCard)).toEqual(codes);
      cards.forEach((card, i) => {
        const code = codes[i],
          base = code.slice(0, 4) as MbtiLandingType;
        const type = MBTI_GUIDE_TYPES.find((item) => item.code === base)!;
        expect(card.dataset.tone).toBe(type.group);
        expect(card.querySelector("h2")?.textContent).toContain(
          type.nickname[locale],
        );
        expect(card.textContent).toContain(
          mbtiFunctionStacks[base].join(" · "),
        );
        expect(card.querySelector("img")?.getAttribute("src")).toBe(
          "/images/mbti/result-portraits/" + base.toLowerCase() + ".webp",
        );
        const letters = Array.from(
          card.querySelectorAll<HTMLElement>("[data-axis]"),
          (row) => {
            const score = row.querySelector("progress")!.value;
            expect(row.textContent).toContain(100 - score + "%");
            return row.dataset.axis![score > 50 ? 0 : 1];
          },
        );
        expect(letters.join("")).toBe(code.replace("-", ""));
        expect(card.querySelectorAll("button:not([data-axis])")).toHaveLength(
          codes.length === 1 ? 4 : 0,
        );
        expect(card.querySelector("a")?.getAttribute("href")).toBe(
          "/" +
            locale +
            (codes.length === 1
              ? "/tests/mbti-personality-test-16-personality-types"
              : "/personality/" + code.toLowerCase()),
        );
        const text = reportText(code, locale);
        expect(text).toHaveLength(5);
        expect(text.every((s) => s.trim().length > 0)).toBe(true);
        if (code.length > 4) expect(card.textContent).toContain("NERIS");
      });
    }
  },
  30000,
);
