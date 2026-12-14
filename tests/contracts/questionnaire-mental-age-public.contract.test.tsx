import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { mentalMeta } from "@/components/questionnaires/mental122/metadata";
import type { Questionnaire } from "@/lib/questionnaires/types";
import { appendFunSitemapEntries } from "@/lib/entertainment/sitemap";
import { MoreTests } from "@/components/entertainment/MoreTests";
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
const quiz = JSON.parse(readFileSync("lib/questionnaires/data/mental-age.json", "utf8")) as Questionnaire;

describe("T010 playful mental age real public/native/SEO callers", () => {
  it("renders both entries and all2 full guide pages with exact bilingual metadata and sitemap membership", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://fermatmind.com"); vi.resetModules();
    try {
      const entry = await import("@/components/questionnaires/QuestionnairePage"), guide = await import("@/components/questionnaires/QuestionnaireGuide");
      const maps = appendFunSitemapEntries([]); let pages = 0;
      for (const locale of ["en", "zh"] as const) {
        const path = `/${locale}/tests/explore/mental-age`, args = { params: Promise.resolve({ locale, slug: quiz.slug }) };
        const meta = await entry.generateMetadata(args), dom = document.createElement("div"); dom.innerHTML = renderToStaticMarkup(await entry.default(args));
        const landing = mentalMeta(locale);
        expect(dom.querySelector("h1")?.textContent).toBe(locale === "en" ? "Free Mental Age Test" : "免费心理年龄测试"); expect(meta.title).toEqual({ absolute: landing.metaTitle }); expect(meta.description).toBe(landing.description);
        expect(meta.alternates?.canonical).toBe(`https://fermatmind.com${path}`);
        expect(dom.querySelector(".lead .go")?.getAttribute("href")).toBe(path + "/take");
        expect(dom.querySelectorAll(".switch button")).toHaveLength(4);
        expect(dom.querySelectorAll(".choices button")).toHaveLength(5);
        expect(dom.querySelector(".atlas")?.getAttribute("href")).toBe("#cards1");
        expect(dom.querySelectorAll(".bands tbody tr")).toHaveLength(5);
        expect(dom.querySelectorAll(".alternatives tbody tr")).toHaveLength(5);
        expect(renderToStaticMarkup(<MoreTests locale={locale} />)).toContain(`href="${path}"`);
        expect(maps.filter(e => e.loc === `https://fermatmind.com${path}`)).toHaveLength(1); pages++;
        for (const profile of quiz.profiles) {
          const publicPath = `${path}/results/${profile.id}`, props = { params: Promise.resolve({ locale, slug: quiz.slug, profile: profile.id }) };
          const m = await guide.generateMetadata(props); dom.innerHTML = renderToStaticMarkup(await guide.default(props));
          expect(dom.querySelector("h1")?.textContent).toBe(profile.title[locale]); expect(m.title).toBe(profile.seo!.title[locale]); expect(m.description).toMatch(/0–120.*1–122/);
          expect(m.alternates?.canonical).toBe(`https://fermatmind.com${publicPath}`);
          expect(m.alternates?.languages).toMatchObject({ en: `https://fermatmind.com/en/tests/explore/mental-age/results/${profile.id}`, "zh-CN": `https://fermatmind.com/zh/tests/explore/mental-age/results/${profile.id}`, "x-default": `https://fermatmind.com/en/tests/explore/mental-age/results/${profile.id}` });
          for (const s of profile.sections) expect(dom.querySelector(`#report-${s.id} p`)?.textContent?.length).toBeGreaterThan(25);
          expect(dom.querySelector("#report-examples")?.textContent).toContain("(24 × 33 + 36 × 28) ÷ 30 = 60");
          expect(dom.querySelectorAll("#calculation dt")).toHaveLength(9);
          expect(dom.textContent).not.toMatch(/七种风格|10＋30|seven styles|10 ＋ 30|10 × 1/i);
          expect(dom.querySelector("[data-mental-age-value]")).toBeNull(); expect(dom.querySelector(`a[href='${path}#take-test']`)).not.toBeNull();
          expect(maps.filter(e => e.loc === `https://fermatmind.com${publicPath}`)).toHaveLength(1); if (locale === "en") expect(dom.textContent).not.toMatch(/\p{Script=Han}/u); pages++;
        }
      }
      expect(pages).toBe(4); expect(maps.filter(e => e.loc.includes("/tests/explore/mental-age"))).toHaveLength(4);
    } finally { vi.unstubAllEnvs(); vi.resetModules(); }
  });
  it("rejects unknown public result identities instead of projecting an arbitrary private type", async () => {
    const guide = await import("@/components/questionnaires/QuestionnaireGuide"), { GET } = await import("@/app/og/fun/[slug]/route");
    for (const locale of ["en", "zh"] as const) {
      const args = { params: Promise.resolve({ locale, slug: quiz.slug, profile: "high" }) };
      expect((await guide.generateMetadata(args)).robots).toMatchObject({ index: false }); await expect(guide.default(args)).rejects.toThrow(/NEXT_NOT_FOUND|NEXT_HTTP_ERROR_FALLBACK;404/);
      expect((await GET(new Request(`https://fermatmind.com/og/fun/mental-age?locale=${locale}&portrait=high`), { params: Promise.resolve({ slug: quiz.slug }) })).status).toBe(404);
    }
    expect((await GET(new Request("https://fermatmind.com/og/fun/mental-age?locale=fr"), { params: Promise.resolve({ slug: quiz.slug }) })).status).toBe(404);
  });
});
