import { expect, it } from "vitest";
import { contentLocale, contentLocales, DISPLAY_LOCALES, isSupportedLocale, type ContentLocale } from "@/lib/i18n/locales";
import { assessmentPaths, publishedAssessmentLinks, resolvePublishedPage, type PageEdition } from "@/lib/i18n/publication";

const object = "test:iq:landing";
const en: PageEdition = { object, locale: "en", path: "/en/tests/iq", published: true, index: true, recommend: true, source: "catalog", revision: "R1" };
const es: PageEdition = { ...en, locale: "es", path: "/es/tests/iq", recommend: false };
const zh: PageEdition = { ...en, locale: "zh", path: "/zh/tests/iq" };

it("keeps locale recognition separate from route activation", () => {
  expect(Object.keys(contentLocales)).toHaveLength(25);
  for (const alias of ["tl", "fil", "fil-PH", "tl_PH"]) expect(contentLocale(alias)).toBe("tl");
  expect(contentLocales).not.toHaveProperty("fil");
  for (const [key, value] of Object.entries(contentLocales)) expect(contentLocale(value.tag)).toBe(key);
  expect(contentLocale("zh-Hant-HK")).toBe("zh-TW");
  expect(contentLocale("zh-Hans-CN")).toBe("zh");
  expect(contentLocale("unknown")).toBeNull();
  expect(isSupportedLocale("es")).toBe(false);
});

const added = (Object.keys(contentLocales) as ContentLocale[]).filter(key => !DISPLAY_LOCALES.some(old => old === key));
const batch = added.flatMap(locale => Object.entries({ home: "", ...assessmentPaths }).map(([object, path]) => ({
  ...es, locale, object, path: "/" + locale + path, recommend: true,
})));
const english = { ...en, object: "iq", path: "/en" + assessmentPaths.iq };

it("never falls back from a missing language or revives a withdrawal", () => {
  expect(resolvePublishedPage(object, "es", [], [en, es])).toBeNull();
  expect(resolvePublishedPage(object, "en", [], [en])?.revision).toBe("R1");
  expect(resolvePublishedPage(object, "en", [{ ...en, published: false }], [en])).toBeNull();
  expect(resolvePublishedPage(object, "en", [en, en])).toBeNull();
  for (const rows of [[en,{...en,published:false}],[{...en,published:false},en]]) {
    expect(resolvePublishedPage(object,"en",rows,[en])).toBeNull();
    expect(resolvePublishedPage(object,"zh",[...rows,zh])?.revision).toBe("R1");
  }
  expect(resolvePublishedPage(object, "zh", [{ ...zh, index: false }])?.languages).toEqual({});
});

it("isolates absent, malformed and withdrawn editions without hiding their peers", () => {
  const [first, second] = batch;
  const single = [first, second];
  expect(resolvePublishedPage("home", first.locale, single)?.path).toBe(first.path);
  expect(publishedAssessmentLinks(first.locale, single).size).toBe(1);
  for (const change of [{published:false}, {source:""}, {revision:""}, {path:"/en"}, {path:"/es/../en"}, {path:"/es?x=1"}]) {
    const rows = [{ ...first, ...change }, ...batch.slice(1)];
    expect(resolvePublishedPage("home", first.locale, rows)).toBeNull();
    expect(resolvePublishedPage(second.object, second.locale, rows)?.path).toBe(second.path);
    expect(resolvePublishedPage("home", "pt", rows)?.path).toBe("/pt");
  }
  const partial = batch.filter(row => row.object !== "iq" || row.locale !== "es");
  expect(resolvePublishedPage("iq", "es", partial, [english])).toBeNull();
  expect(resolvePublishedPage("iq", "en", partial, [english])?.languages.es).toBeUndefined();
  expect(resolvePublishedPage("iq", "pt", partial, [english])?.languages.en).toBeTruthy();
});

it("binds routes and reciprocal alternates to exactly the same object across the batch", () => {
  for (const row of batch) {
    const page = resolvePublishedPage(row.object, row.locale, batch, [english]);
    expect(page?.canonical).toBe("https://fermatmind.com" + row.path);
    expect(Object.keys(page!.languages)).toHaveLength(row.object === "iq" ? 24 : 22);
    for (const peer of batch.filter(item => item.object === row.object)) {
      expect(page?.languages[contentLocales[peer.locale].tag]).toBe("https://fermatmind.com" + peer.path);
    }
  }
  const wrong = batch.map(row => row.object === "iq" ? { ...row, path: "/" + row.locale + assessmentPaths.mbti } : row);
  expect(resolvePublishedPage("iq", "pt", wrong)).toBeNull();
  expect(resolvePublishedPage("home", "pt", wrong)?.path).toBe("/pt");
});

it("keeps recommendation and indexing independent on complete editions", () => {
  for (const locale of added) {
    const links = publishedAssessmentLinks(locale, batch);
    expect(links.size).toBe(11);
    for (const path of Object.values(assessmentPaths)) expect(links.get(path)).toBe("/" + locale + path);
  }
  const hidden = batch.map(row => ({ ...row, recommend: false }));
  expect(publishedAssessmentLinks("es", hidden).size).toBe(0);
  expect(resolvePublishedPage("iq", "es", hidden)?.languages.es).toBeTruthy();
  expect(resolvePublishedPage("iq", "es", batch.map(row => ({ ...row, index: false })))?.languages).toEqual({});
});
