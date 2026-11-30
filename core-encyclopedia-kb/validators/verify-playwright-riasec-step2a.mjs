import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const origin = process.env.ENCYCLOPEDIA_PREVIEW_ORIGIN;
const output = process.env.ENCYCLOPEDIA_VERIFICATION_DIR;
assert(origin && output, "Set preview origin and evidence directory");
assert(["127.0.0.1", "localhost"].includes(new URL(origin).hostname), "Run against the local preview");
const canonicalOrigin = "https://fermatmind.com";
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));
const manifest = await read("../manifest.json");
const legacy = await read("../../lib/career/interestRelease.json");
const coverage = await read("../../lib/career/interestDirectory.json");
const traditional = await read("../../lib/career/interestRelease.zh-TW.json");
const singles = ["r", "i", "a", "e", "c"];
const open = ["ces", "cei", "sic", "iec", "sec", "sir", "ecr"];
const held = ["icr", "scr", "cer", "cir", "cre", "rac", "rce", "rcs", "cri", "eci", "sce", "sai"];
const languages = ["zh", "zh-TW", "en"];
const samples = new Set([
  "/zh-TW/learn/riasec", "/zh-TW/career/interests/r", "/zh/career/interests/i", "/en/career/interests/e",
  "/zh-TW/career/interests/c", "/zh-TW/career/interests/ces", "/zh/career/tests", "/zh-TW/career/tests",
]);
const screenshotDir = join(output, "screenshots_390x844");
await mkdir(screenshotDir, { recursive: true });
const link = (locale, suffix) => canonicalOrigin + "/" + locale + suffix;
const alternates = suffix => ({ "zh-CN": link("zh", suffix), "zh-TW": link("zh-TW", suffix), en: link("en", suffix), "x-default": link("en", suffix) });
const sameLetters = code => [...code.toUpperCase()].sort().join("");
const ordered = obj => Object.entries(obj).sort(([first], [second]) => first.localeCompare(second));
const request = path => fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(45000) });
const browser = await chromium.launch();
const results = [];
const counterpartResults = [];
const errors = [];

function expectedDirectory(code, locale) {
  if (singles.includes(code)) return legacy.topics[code];
  if (locale !== "zh-TW" || !open.includes(code)) return;
  const matches = Object.keys(coverage.careers).filter(slug => sameLetters(legacy.careers[slug].interest) === sameLetters(code));
  return { exact: matches.filter(slug => legacy.careers[slug].interest === code.toUpperCase()),
    related: matches.filter(slug => legacy.careers[slug].interest !== code.toUpperCase()) };
}

async function screenshot(page, context, path, state) {
  const filename = path.slice(1).replaceAll("/", "_");
  const stem = join(screenshotDir, filename + "_" + state);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  if (process.env.ENCYCLOPEDIA_REUSE_PREVIEW_SCREENSHOTS === "1") {
    const [viewport, full] = await Promise.all([
      readFile(stem + "首屏.png").catch(() => null),
      readFile(stem + "整页.png").catch(() => null),
    ]);
    if (viewport && full && viewport.readUInt32BE(16) === 390 && viewport.readUInt32BE(20) === 844 &&
      full.readUInt32BE(16) === 390 && Math.abs(full.readUInt32BE(20) - height) <= 1) return;
  }
  const viewport = await page.screenshot({ path: stem + "首屏.png" });
  assert.deepEqual([viewport.readUInt32BE(16), viewport.readUInt32BE(20)], [390, 844]);
  if (height <= 16000) {
    const full = await page.screenshot({ path: stem + "整页.png", fullPage: true });
    assert.equal(full.readUInt32BE(16), 390);
    assert(full.readUInt32BE(20) >= height);
    return;
  }
  const python = process.env.ENCYCLOPEDIA_SCREENSHOT_PYTHON;
  assert(python, "Set ENCYCLOPEDIA_SCREENSHOT_PYTHON to a Python interpreter with Pillow for scrolling tall catalogs");
  const cdp = await context.newCDPSession(page);
  const folder = await mkdtemp(join(tmpdir(), "riasec-longshot-"));
  try {
    for (let y = 0; y < height; y += 12000) {
      const { data } = await cdp.send("Page.captureScreenshot", {
        format: "png", captureBeyondViewport: true, clip: { x: 0, y, width: 390, height: Math.min(12000, height - y), scale: 1 },
      });
      await writeFile(join(folder, String(y) + ".png"), Buffer.from(data, "base64"));
    }
    const joinImages = [
      "from pathlib import Path", "from PIL import Image", "import sys",
      "folder, out, height = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3])",
      "page=Image.new('RGB',(390,height))",
      "for path in folder.glob('*.png'):",
      " with Image.open(path) as tile:",
      "  assert tile.size == (390,min(12000,height-int(path.stem)))",
      "  page.paste(tile, (0,int(path.stem)))",
      "page.save(out)",
    ].join("\n");
    execFileSync(python, ["-c", joinImages, folder, stem + "整页.png", String(height)]);
  } finally {
    await cdp.detach();
    await rm(folder, { recursive: true });
  }
}

function geometry() {
  const cta = document.querySelector("[data-first-cta]");
  const banner = document.querySelector("[data-cookie-banner]");
  const box = cta?.getBoundingClientRect();
  const element = box && document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
  const selection = document.querySelector('[data-testid="career-tests-selection-map"]');
  return { width: innerWidth, height: innerHeight, dpr: devicePixelRatio, top: box?.top, bottom: box?.bottom,
    mapBottom: selection?.getBoundingClientRect().bottom ?? null, hit: element === cta || cta?.contains(element), banner: banner?.getBoundingClientRect().top ?? null };
}

async function verify(path, entry) {
  const [, locale] = path.split("/");
  const suffix = path.slice(locale.length + 1);
  const code = path.split("/").at(-1);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  let api = 0;
  try {
    await context.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.pathname.includes("/v0.5/career/jobs/")) { api++; return route.abort(); }
      return url.origin === origin ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    const res = await page.goto(origin + path, { waitUntil: "domcontentloaded", timeout: 40000 });
    assert.equal(res?.status(), 200);
    await page.locator("[data-site-header-ready=true]").waitFor({ timeout: 25000 });
    await page.locator("[data-cookie-banner]").waitFor({ timeout: 25000 });
    await page.evaluate(() => document.fonts.ready);
    const identity = await page.evaluate(() => ({
      canonical: document.querySelector('link[rel="canonical"]').href,
      robots: document.querySelector('meta[name="robots"]')?.content,
      alternates: Object.fromEntries([...document.querySelectorAll("link[hreflang]")].map(node => [node.hreflang, node.href])),
      directory: Object.fromEntries([...document.querySelectorAll("[data-interest-group]")].map(section => [
        section.dataset.interestGroup,
        [...section.querySelectorAll("[data-interest-job]")].map(row => [row.dataset.interestJob, row.querySelector("h3 a").getAttribute("href"), row.querySelector("h3 a").textContent]),
      ])),
      faq: Array.from(document.querySelectorAll("[data-seed-faq]"), row => [row.querySelector("h3").textContent, row.querySelector("p").textContent]),
      bytes: Number(document.querySelector("[data-encyclopedia]")?.dataset.evidenceBytes ?? "0"),
      related: [...document.querySelectorAll('[data-encyclopedia] a, [data-testid=career-tests-selection-map] a')].map(a => a.getAttribute("href")),
      matrix: document.querySelectorAll('[data-testid="career-tests-holland-mbti-comparison"] thead th').length,
      title: document.querySelector("h1")?.textContent,
      intro: document.querySelector("[data-direct-answer]")?.textContent,
    }));
    assert.equal(identity.canonical, canonicalOrigin + path);
    assert.deepEqual(ordered(identity.alternates), ordered(alternates(suffix)));
    assert(identity.robots?.includes("index") && !identity.robots.includes("noindex"));
    const raw = await res.text();
    const scripts = [...raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
    assert.equal(scripts.length, 1);
    const graph = scripts[0]["@graph"] ?? [scripts[0]];
    const types = graph.map(n => n["@type"]);
    const pageNodeType = code === "tests" ? "CollectionPage" : "WebPage";
    const pageNode = graph.find(node => node["@type"] === pageNodeType);
    assert.equal(pageNode?.inLanguage, locale === "zh" ? "zh-CN" : locale, "Schema language");
    assert(!types.includes("Dataset"));
    const faq = graph.find(node => node["@type"] === "FAQPage");
    const faqSchemaAligned = !entry || (faq?.mainEntity && JSON.stringify(faq.mainEntity.map(row => [row.name, row.acceptedAnswer.text])) === JSON.stringify(identity.faq));
    if (entry) {
      assert.equal(faqSchemaAligned, true);
      assert(Array.isArray(scripts[0]["@graph"]));
      assert(types.includes(entry.term === "set" ? "DefinedTermSet" : "DefinedTerm"));
    }
    const expected = expectedDirectory(code, locale);
    let directory;
    if (expected && suffix.startsWith("/career/interests/")) {
      directory = {};
      for (const [kind, slugs] of Object.entries(expected)) {
        const observed = identity.directory[kind] ?? [];
        const projected = slugs.map(slug => [slug, "/" + locale + "/career/jobs/" + slug,
          (locale === "zh-TW" ? traditional[slug] : legacy.careers[slug].copy[locale]).name]);
        assert.deepEqual(observed, projected, "directory " + kind + " slugs/order/locale");
        directory[kind] = observed.length;
      }
    }
    if (entry?.id === "riasec-overview") {
      for (const axis of [...singles, "s", "sia"]) assert(identity.related.includes("/" + locale + "/career/interests/" + axis));
      assert.equal(graph.find(node => node["@type"] === "DefinedTermSet").hasDefinedTerm.length, 6);
    }
    if (path === "/zh-TW/career/interests/r") {
      assert(identity.title.includes("現實型（又稱實作型，Realistic）") && identity.intro.includes("現實型（又稱實作型，Realistic）"));
    }
    if (path === "/zh-TW/career/interests/c") assert(identity.intro.includes("常規型（台灣職涯亦常稱事務型，Conventional）"));
    if (suffix === "/career/tests") {
      assert.equal(identity.matrix, 5);
      assert.deepEqual(identity.related, ["holland-career-interest-test-riasec", "career-planning-and-work-style-test",
        "mbti-personality-test-16-personality-types", "big-five-personality-test-ocean-model"].map(slug => "/" + locale + "/tests/" + slug));
    }
    assert.equal(identity.bytes <= 2560 && (entry?.jobs.length ? identity.bytes > 0 : identity.bytes === 0), true);
    const before = await page.evaluate(geometry);
    assert.deepEqual([before.width, before.height, before.dpr], [390, 844, 1]);
    assert(before.hit && before.top >= 0 && before.bottom <= before.banner - 12, "CTA blocked by banner: " + JSON.stringify(before));
    if (suffix === "/career/tests") assert(before.mapBottom <= before.banner - 12, "selection map overlaps consent banner: " + before.mapBottom);
    if (samples.has(path)) await screenshot(page, context, path, "未同意");
    await page.getByTestId("cookie-banner-accept").click();
    await page.locator("[data-cookie-banner]").waitFor({ state: "hidden", timeout: 8000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const after = await page.evaluate(geometry);
    assert(after.hit && after.top >= 0 && after.bottom < 844 && after.banner === null, "CTA after consent: " + JSON.stringify(after));
    if (samples.has(path)) await screenshot(page, context, path, "已同意");
    if (entry?.jobs.length && singles.includes(entry.id)) {
      const comparison = "/" + locale + "/career-compare/" + entry.comparison;
      assert(identity.related.includes(comparison));
      for (const market of ["US", "TW", "CN"]) {
        const button = page.getByRole("button", { name: market, exact: true });
        await button.click();
        assert.equal(await button.getAttribute("aria-pressed"), "true");
        assert.equal(new URL(page.url()).pathname, path);
        assert.equal(new URL(page.url()).search, "");
      }
    }
    assert.equal(api, 0);
    results.push({ path, status: res.status(), ssrGraphCount: scripts.length, canonical: identity.canonical, alternates: identity.alternates,
      datasetEmitted: false, faqSchemaAligned, bytes: identity.bytes, api, directory,
      browserWidth: before.width, browserHeight: before.height, dpr: before.dpr, cookieBottom: before.bottom,
      bannerTop: before.banner, mapBottom: before.mapBottom, noCookieBottom: after.bottom, ctaClearance: before.banner - before.bottom });
  } catch (err) {
    errors.push({ path, message: err.message });
    console.error(path + ": " + err.message);
  } finally {
    await context.close();
  }
}

try {
  const all = manifest.entries.filter(entry => entry.status === "published").flatMap(entry =>
    Object.values(entry.canonicalPaths).map(path => ({ path, entry }))
  );
  for (const code of open) all.push({ path: "/zh-TW/career/interests/" + code });
  for (const locale of languages) all.push({ path: "/" + locale + "/career/tests" });
  for (const { path, entry } of all) await verify(path, entry);
  const hard404 = [];
  for (const code of held) {
    const path = "/zh-TW/career/interests/" + code;
    const result = await request(path);
    hard404.push({ path, status: result.status, genericShell: (await result.text()).includes("繁體中文測評") });
  }
  assert(hard404.every(item => item.status === 404 && !item.genericShell));
  const getXml = async path => {
    const res = await request(path);
    assert.equal(res.status, 200, path);
    return await res.text();
  };
  const learnXml = await getXml("/sitemaps/learn.xml");
  const paths = [...learnXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(paths.length, 45);
  assert.deepEqual([...paths].sort(), manifest.entries.filter(entry => entry.path.startsWith("/learn/"))
    .flatMap(entry => Object.values(entry.canonicalPaths).map(path => canonicalOrigin + path)).sort());
  const siteSitemap = await getXml("/sitemap.xml");
  const familyUrl = [...siteSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(arr => arr[1]).find(url => /\/sitemaps\/career\.xml$/.test(url));
  const careerXml = familyUrl ? await getXml(new URL(familyUrl).pathname) : siteSitemap;
  for (const code of open) {
    const suffix = "/career/interests/" + code;
    for (const locale of languages) {
      const path = "/" + locale + suffix;
      const sitemapRow = [...careerXml.matchAll(/<url>(.*?)<\/url>/gs)].find(row => row[1].includes("<loc>" + canonicalOrigin + path + "</loc>"));
      assert(sitemapRow, path + " absent from sitemap");
      for (const [language, href] of Object.entries(alternates(suffix))) assert(sitemapRow[1].includes('hreflang="' + language + '" href="' + href + '"'));
      if (locale === "zh-TW") continue;
      const res = await request(path);
      assert.equal(res.status, 200, path);
      const raw = (await res.text()).replace(/hrefLang=/g, "hreflang=");
      assert(raw.includes('rel="canonical" href="' + canonicalOrigin + path + '"'));
      for (const [language, href] of Object.entries(alternates(suffix))) assert(raw.includes('hreflang="' + language + '" href="' + href + '"'), path + " missing " + language);
      counterpartResults.push({ path, status: res.status, alternates: alternates(suffix) });
    }
  }
  const comparisons = [];
  for (const entry of manifest.entries.filter(item => item.wave === "step-2a" && item.comparison)) {
    for (const locale of languages) {
      const path = "/" + locale + "/career-compare/" + entry.comparison;
      const res = await request(path);
      comparisons.push({ path, status: res.status });
      await res.body?.cancel();
    }
  }
  assert(comparisons.every(row => row.status === 200), JSON.stringify(comparisons));
  await writeFile(join(output, "browser-verification.json"), JSON.stringify({
    origin, results, counterpartResults, hard404, comparisons, learn: { count: paths.length, paths },
    evidenceTree: process.env.ENCYCLOPEDIA_VALIDATED_TREE, errors,
  }, null, 2) + "\n");
} finally {
  await browser.close();
}
if (errors.length) throw new Error(JSON.stringify(errors, null, 2));
assert.equal(results.length, 82);
console.log("Verified", results.length, "production-preview pages across both consent states.");
