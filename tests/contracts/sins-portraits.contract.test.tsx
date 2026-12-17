import { statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { withSinsArt } from "@/components/articles/SinsArticle";
import { renderSimpleMarkdown } from "@/lib/content/renderSimpleMarkdown";
import { SinsPortraits, sins } from "@/components/questionnaires/SinsPortraits";
import assets from "@/components/questionnaires/sinsPortraits.json";

it("serves the reviewed pairs with sized, translated images in every public guide", () => {
  expect(sins).toHaveLength(7);
  expect(Object.keys(assets)).toHaveLength(14);
  for (const asset of Object.values(assets)) {
    const bytes = statSync("public" + asset.src).size;
    expect(bytes).toBeGreaterThanOrEqual(35 * 1024);
    expect(bytes).toBeLessThanOrEqual(75000);
    expect(Object.keys(asset.labels)).toHaveLength(17);
  }
  for (const sin of sins) {
    const asset = assets[sin];
    const virtue = assets[asset.pair as keyof typeof assets];
    expect(virtue.pair).toBe(sin);
    expect(virtue.profileId).toBe(asset.profileId);
    for (const [locale, label] of Object.entries(asset.labels)) {
      const html = renderToStaticMarkup(<SinsPortraits locale={locale} profileId={asset.profileId} />);
      expect(html).toContain(`dir="${locale === "ar" ? "rtl" : "ltr"}"`);
      expect(html).toContain(`alt="${label}"`);
      expect(html).toContain(`alt="${virtue.labels[locale as keyof typeof virtue.labels]}"`);
      expect(html.match(/width="800" height="800"/g)).toHaveLength(2);
    }
  }
});

it("places pairs by translated headings and only on selected articles", () => {
  const body = renderSimpleMarkdown("### 1. Wrath and patience\n\nExample.\n\n### 2. Pride and humility\n\n### 6. Gluttony and temperance: one episode, as agreed");
  const html = renderToStaticMarkup(withSinsArt(body, "seven-deadly-sins-and-seven-virtues", "en"));
  expect(html.match(/loading="lazy"/g)).toHaveLength(6);
  expect(html).toContain("rewards-reading");
  expect(html).not.toContain("resources-reading");
  expect(html.indexOf("anger-reading")).toBeLessThan(html.indexOf("recognition-reading"));
  expect(withSinsArt(body, "another-article", "en")).toBe(body);
});

it("keeps the final call to action and adds one contextual test link", () => {
  const path = "/zh/tests/explore/seven-sins-virtues-test";
  const body = renderSimpleMarkdown(`## 场景\n\n[查看结果](${path})`, { locale: "zh" });
  const html = renderToStaticMarkup(withSinsArt(body, "greed-vs-ambition", "zh"));
  expect(html).toContain("resources-reading");
  expect(html.split('href="' + path + '"')).toHaveLength(3);
  expect(html).toContain("查看结果");
});

it("links each illustrated reading in the eleven missing hub locales without duplicating existing guides", () => {
  const locales = ["en", "zh", "zh-TW", "es", "pt", "de", "fr", "it", "id", "tr", "pl"];
  for (const lang of Object.keys(assets.pride.labels)) {
    const path = `/${lang}/tests/explore/seven-sins-virtues-test/results/`;
    const headings = sins.map((sin, i) =>
      <h3 key={sin}>{`${i + 1}. ${assets[sin].labels[lang as keyof typeof assets.pride.labels]}`}</h3>);
    const first = path + assets.pride.profileId;
    const html = renderToStaticMarkup(withSinsArt([...headings, <a key="existing" href={"https://fermatmind.com" + first}>Pride</a>],
      "seven-deadly-sins-and-seven-virtues", lang));
    expect(html.split(path).length - 1).toBe(locales.includes(lang) ? 7 : 1);
    expect(html.split(first)).toHaveLength(2);
    expect(html.match(/data-pair=/g)).toHaveLength(7);
  }
});

it("adds one matching guide before the closing test link on five articles in three languages", () => {
  for (const lang of ["en", "zh", "zh-TW"]) {
    const path = `/${lang}/tests/explore/seven-sins-virtues-test`;
    for (const [slug, id] of [
      ["diligence-vs-sloth", "starting-rest-reading"],
      ["sloth-vs-burnout-acedia-seven-deadly-sins", "starting-rest-reading"],
      ["generosity-vs-greed-gifts-with-strings-attached", "resources-reading"],
      ["greed-vs-ambition", "resources-reading"],
      ["pride-vs-vanity-hubris-seven-deadly-sins", "recognition-reading"],
    ]) {
      const target = path + "/results/" + id;
      const body = [<h2 key="section">Example</h2>, <p key="cta"><a href={path}>Test</a></p>];
      const render = (nodes: typeof body) => renderToStaticMarkup(withSinsArt(nodes, slug, lang));
      const html = render(body);
      expect(html.split(target)).toHaveLength(2);
      expect(html.indexOf(target)).toBeLessThan(html.lastIndexOf('href="' + path + '"'));
      expect(render([<a key="existing" href={target}>Guide</a>, ...body]).split(target)).toHaveLength(2);
      expect(withSinsArt(body, slug, "it")).toBe(body);
    }
  }
});
