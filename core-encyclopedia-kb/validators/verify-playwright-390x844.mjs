import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const origin = process.env.ENCYCLOPEDIA_PREVIEW_ORIGIN ?? "http://127.0.0.1:3457";
const out = process.env.ENCYCLOPEDIA_VERIFICATION_DIR;
if (!out) throw new Error("Set ENCYCLOPEDIA_VERIFICATION_DIR to the requested archive directory");
const screenshots = join(out, "screenshots_390x844");
await mkdir(screenshots, { recursive: true });

const manifest = JSON.parse(await readFile(new URL("../manifest.json", import.meta.url), "utf8"));
const allRedirects = JSON.parse(await readFile(new URL("../redirects/jung-legacy-301-gate.json", import.meta.url), "utf8"));
const glossary = JSON.parse(await readFile(new URL("../terminology/trilingual-glossary.v1.json", import.meta.url), "utf8"));
const legacyInterest = JSON.parse(await readFile(new URL("../../lib/career/interestRelease.json", import.meta.url), "utf8"));
const traditionalInterest = JSON.parse(await readFile(new URL("../../lib/career/interestRelease.zh-TW.json", import.meta.url), "utf8"));
const provenance = JSON.parse(await readFile(new URL("../evidence-shards/seed-provenance.json", import.meta.url), "utf8"));
const states = [
  "zh/learn/jung-archetypes/everyperson",
  "zh-TW/learn/jung-archetypes/hero",
  "zh-TW/learn/jung-archetypes/creator",
  "en/learn/jung-archetypes/rebel",
  "en/learn/jung-archetypes/ruler",
  "zh-TW/learn/jung-archetypes",
];
const taken = new Set(states.map(path => "/" + path));
const canonicalOrigin = "https://fermatmind.com";
const browser = await chromium.launch();
const errors = [];
const results = [];
const routes = new Map();
const redirects = [];
const absences = [];
let learnSitemap;
const fail = (path, label, details) => errors.push({ path, label, details });
const expect = (assertion, path, label, details) => { if (!assertion) fail(path, label, details); };
const request = path => fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(45000) });
const requestStatus = async path => {
  const response = await request(path);
  await response.body?.cancel();
  return response.status;
};

function collect() {
  const main = document.querySelector("[data-encyclopedia]");
  const box = element => {
    const r = element.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: r.height, width: r.width };
  };
  const banner = document.querySelector("[data-cookie-banner]");
  const direct = main.querySelector("[data-direct-answer]");
  const cta = main.querySelector("[data-first-cta]");
  const rect = cta.getBoundingClientRect();
  const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
  const schema = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(script => JSON.parse(script.textContent));
  return {
    screen: [innerWidth, innerHeight, devicePixelRatio],
    banner: banner ? box(banner) : null, direct: box(direct), cta: box(cta), cueGap: rect.top - cta.previousElementSibling.getBoundingClientRect().bottom, hit: hit === cta || cta.contains(hit),
    directNotClipped: direct.clientHeight >= direct.scrollHeight,
    graphCount: schema.length, graph: schema[0]?.["@graph"], tables: main.querySelectorAll("table").length,
    faq: [...main.querySelectorAll("[data-seed-faq]")].map(div => [div.querySelector("h3").textContent, div.querySelector("p").textContent]),
    alternates: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(link => [link.hreflang, link.href])),
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    robots: document.querySelector('meta[name="robots"]')?.content,
    bytes: Number(main.dataset.evidenceBytes),
    blocks: [...main.querySelectorAll("[data-citeable-block]")].map(section => [section.dataset.citeableBlock, section.querySelector("[data-citeable-text]").textContent, section.querySelector("h2").textContent]),
    text: main.innerText,
    links: [...new Set([...main.querySelectorAll("a[href]")]
      .filter(a => !a.closest("[data-interest-job]"))
      .map(a => a.getAttribute("href")).filter(href => href.startsWith("/")))],
    directory: Object.fromEntries([...main.querySelectorAll("[data-interest-group]")].map(section => [
      section.dataset.interestGroup,
      [...section.querySelectorAll("[data-interest-job]")].map(job => [
        job.dataset.interestJob, job.querySelector("h3 a").getAttribute("href"), job.querySelector("h3 a").textContent,
      ]),
    ])),
    archetypeTableLinks: [...main.querySelectorAll("#evidence table a")].map(a => a.getAttribute("href")),
    cmsSections: [...main.querySelectorAll('[data-testid="public-content-section"]')].map(section => section.id),
    cmsLinks: [...main.querySelectorAll('[data-testid="enneagram-public-content-page"] a[href]')].map(a => [a.getAttribute("href"), a.textContent.trim()]),
    reviewVisible: !!main.querySelector('[data-testid="personality-public-review"]'),
    anchorsOk: [...main.querySelectorAll('a[href^="#"]')].every(a => document.getElementById(a.getAttribute("href").slice(1))),
  };
}

try {
  for (const entry of manifest.entries) {
    for (const [locale, path] of Object.entries(entry.canonicalPaths)) {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
      let api = 0;
      try {
        await context.route("**/*", route => {
          const u = new URL(route.request().url());
          if (u.pathname.includes("/v0.5/career/jobs/")) {
            api += 1;
            return route.abort();
          }
          return u.origin === origin ? route.continue() : route.abort();
        });
        const page = await context.newPage();
        const response = await page.goto(origin + path, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.locator("[data-encyclopedia]").waitFor({ timeout: 6000 });
        await page.locator('[data-site-header-ready="true"]').waitFor({ state: "visible", timeout: 25000 });
        await page.locator("[data-site-footer]").waitFor({ state: "visible", timeout: 25000 });
        await page.locator("[data-cookie-banner]").waitFor({ state: "visible", timeout: 25000 });
        await page.evaluate(() => document.fonts.ready);
        const observed = await page.evaluate(collect);
        const result = { path, status: response?.status(), bytes: observed.bytes, api, graphCount: observed.graphCount,
          canonical: observed.canonical, robots: observed.robots, links: observed.links,
          browserWidth: observed.screen[0], browserHeight: observed.screen[1], dpr: observed.screen[2],
          alternates: observed.alternates, faqCount: observed.faq.length, tables: observed.tables,
          cueGap: observed.cueGap, archetypeTableLinks: observed.archetypeTableLinks, directory: observed.directory, cmsSections: observed.cmsSections, reviewVisible: observed.reviewVisible,
          cookieTop: observed.cta.top, cookieBottom: observed.cta.bottom, bannerTop: observed.banner.top, noCookieTop: null, noCookieBottom: null };
        results.push(result);
        expect(response?.status() === 200, path, "HTTP 200", response?.status());
        const html = await response?.text();
        const scripts = [...(html ?? "").matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
        result.ssrGraphCount = scripts.length;
        expect(scripts.length === 1 && Array.isArray(JSON.parse(scripts[0][1])["@graph"]), path, "one raw SSR graph", scripts.length);
        expect(observed.screen.join(",") === "390,844,1", path, "390×844 DPR1", observed.screen);
        expect(observed.cta.top >= 0 && observed.cueGap <= 24, path, "compact CTA spacing", observed.cueGap);
        expect(observed.cta.bottom <= observed.banner.top - 12 && observed.hit, path, "CTA clearance with banner", { cta: observed.cta, banner: observed.banner, hit: observed.hit });
        expect(observed.directNotClipped && observed.direct.bottom < observed.banner.top, path, "direct answer visible", observed.direct);
        const filename = path.substring(1).replaceAll("/", "_");
        if (taken.has(path)) {
          await page.screenshot({ path: join(screenshots, filename + "_未同意首屏.png") });
          await page.screenshot({ path: join(screenshots, filename + "_未同意整页.png"), fullPage: true });
        }
        await page.getByTestId("cookie-banner-accept").click();
        await page.locator("[data-cookie-banner]").waitFor({ state: "hidden", timeout: 7000 });
        await page.evaluate(() => window.scrollTo(0, 0));
        const consented = await page.evaluate(collect);
        result.noCookieTop = consented.cta.top;
        result.noCookieBottom = consented.cta.bottom;
        expect(!consented.banner && consented.hit && consented.directNotClipped && consented.cta.top >= 0 && consented.cta.bottom < 844 && consented.cueGap <= 24,
          path, "CTA geometry after consent", consented.cta);
        if (taken.has(path)) {
          await page.screenshot({ path: join(screenshots, filename + "_已同意首屏.png") });
          await page.screenshot({ path: join(screenshots, filename + "_已同意整页.png"), fullPage: true });
        }
        if (entry.jobs.length) {
          for (const market of ["US", "TW", "CN"]) {
            await page.getByRole("button", { name: market, exact: true }).click();
            const active = await page.getByRole("button", { name: market, exact: true }).getAttribute("aria-pressed");
            expect(active === "true" && new URL(page.url()).pathname === path && !new URL(page.url()).search,
              path, "market switch keeps canonical URL", market);
          }
        }
        result.api = api;
        expect(api === 0 && observed.bytes <= 2560 && (entry.jobs.length === 0 ? observed.bytes === 0 : observed.bytes > 0), path, "evidence budget and requests", { api, bytes: observed.bytes });
        expect(observed.canonical === canonicalOrigin + path, path, "canonical", observed.canonical);
        expect(observed.robots?.includes("index") && observed.robots?.includes("follow") && !observed.robots.includes("noindex"),
          path, "robots", observed.robots);
        const expectedHrefs = Object.fromEntries([
          ["zh-CN", entry.canonicalPaths.zh], ["zh-TW", entry.canonicalPaths["zh-TW"]],
          ["en", entry.canonicalPaths.en], ["x-default", entry.canonicalPaths.en],
        ].map(([k, v]) => [k, canonicalOrigin + v]));
        expect(JSON.stringify(Object.entries(observed.alternates).sort()) === JSON.stringify(Object.entries(expectedHrefs).sort()),
          path, "hreflang self and reciprocal targets", observed.alternates);
        const graph = observed.graph ?? [];
        const types = graph.map(n => n["@type"]);
        result.datasetEmitted = types.includes("Dataset");
        expect(observed.graphCount === 1 && ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Article", "FAQPage", entry.term === "set" ? "DefinedTermSet" : "DefinedTerm"].every(type => types.includes(type)) &&
          !types.includes("Dataset") && observed.tables >= 1, path, "SSR graph node counts", types);
        const ids = graph.map(n => n["@id"]);
        expect(ids.length === new Set(ids).size, path, "graph stable and unique ids", ids);
        const article = graph.find(n => n["@type"] === "Article");
        expect(article?.citation?.length >= 1, path, "Article citation", article?.citation);
        const faq = graph.find(n => n["@type"] === "FAQPage")?.mainEntity?.map(n => [n.name, n.acceptedAnswer.text]);
        result.faqSchemaAligned = types.filter(type => type === "FAQPage").length === 1 &&
          observed.faq.length >= 4 && JSON.stringify(faq) === JSON.stringify(observed.faq);
        expect(result.faqSchemaAligned, path, "FAQ parity", observed.faq.length);
        if (entry.family === "enneagram") {
          expect(observed.cmsSections.length === (entry.id === "type4" ? 9 : 6), path, "CMS chapter retention", observed.cmsSections);
          expect(observed.cmsLinks.some(([url]) => url === "/" + locale + "/tests/enneagram-personality-test-nine-types"),
            path, "localized CMS test link", observed.cmsLinks.filter(([url]) => url.includes("/tests/")));
          if (locale !== "en") {
            expect(!observed.cmsLinks.some(([, label]) => label === "Type 5") &&
              observed.links.includes("/" + locale + "/personality/enneagram/type-5"), path, "localized Type 5 link");
          }
        }
        if (entry.family === "jung-archetypes") {
          const peers = manifest.entries.filter(other => other.family === entry.family && other.term === "term");
          if (entry.term === "set") {
            expect(observed.archetypeTableLinks.length === 12 && peers.every(peer => observed.archetypeTableLinks.includes(peer.canonicalPaths[locale])),
              path, "all 12 archetypes linked from overview", observed.archetypeTableLinks);
          } else {
            const adjacent = peers.filter(peer => peer.motive === entry.motive && peer.id !== entry.id);
            expect(adjacent.length === 2 && adjacent.every(peer => observed.links.includes(peer.canonicalPaths[locale])),
              path, "two same-motive links", observed.links);
            expect(entry.jobs.length === 0 && observed.bytes === 0, path, "reflection without career cards", observed.bytes);
          }
        }
        const expectedDirectory = entry.id === "s" ? { exact: legacyInterest.topics.s.exact, related: legacyInterest.topics.s.related } : entry.id === "sia" ? provenance.siaPermutationSlugs : {};
        const expectedRows = Object.fromEntries(Object.entries(expectedDirectory).map(([key, slugs]) => [key, slugs.map(slug => [
          slug, "/" + locale + "/career/jobs/" + slug, (locale === "zh-TW" ? traditionalInterest[slug] : legacyInterest.careers[slug].copy[locale]).name,
        ])]));
        expect(JSON.stringify(observed.directory) === JSON.stringify(expectedRows), path, "occupation directory parity",
          Object.fromEntries(Object.entries(observed.directory).map(([group, entries]) => [group, entries.length])));
        const forbidden = [...glossary.forbidden, ...(locale === "zh-TW" ? glossary.forbiddenTraditional : [])];
        expect(forbidden.every(term => !(new RegExp(term, "iu")).test(observed.text)), path, "forbidden wording", forbidden.filter(term => new RegExp(term, "iu").test(observed.text)));
        for (const [block, copy, title] of observed.blocks) {
          const size = locale === "en" ? (copy.match(/[A-Za-z0-9]+(?:[’'-][A-Za-z0-9]+)*/g) ?? []).length : (copy.match(/\p{Script=Han}|[0-9]+/gu) ?? []).length;
          for (const [question, answer] of observed.faq) {
            const chars = [...answer];
            expect(question.trim() !== title.trim() && !chars.slice(25).some((_, i) => copy.includes(chars.slice(i, i + 26).join(""))),
              path, "FAQ and citeable block distinct", { block, question });
          }
          expect(locale === "en" ? size >= 48 && size <= 75 : size >= 95 && size <= 145, path, block, size);
        }
        for (const group of Object.values(observed.directory)) {
          for (const [, href] of group) routes.set(href, null);
        }
        for (const link of observed.links) routes.set(link, null);
        expect(observed.anchorsOk, path, "internal fragments");
      } catch (e) {
        fail(path, "render", e.message);
      } finally { await context.close(); }
    }
  }

  for (const path of ["/zh-TW/career/interests/sai", "/zh-TW/career/interests/xyz",
    "/zh/learn/jung-archetypes/everyman", "/zh-TW/learn/jung-archetypes/unknown"]) {
    const response = await request(path);
    const noGenericShell = !(await response.text()).includes("繁體中文測評");
    absences.push({ path, status: response.status, noGenericShell });
    expect(response.status === 404 && noGenericShell, path, "hard 404", response.status);
  }
  for (const row of allRedirects) {
    const response = await request(row.source);
    if (row.targetReady) {
      const location = response.headers.get("location");
      const target = location ? new URL(location, origin).pathname : "";
      await response.body?.cancel();
      const status = target === row.target ? await requestStatus(target) : null;
      expect(response.status === 301 && target === row.target && status === 200, row.source, "single hop 301", { status: response.status, target, targetStatus: status });
      redirects.push({ source: row.source, target, status: response.status, targetStatus: status });
    } else {
      absences.push({ path: row.source, status: response.status });
      await response.body?.cancel();
      expect(response.status === 404, row.source, "unready legacy remains 404", response.status);
    }
  }
  const all = [...routes.keys()];
  for (let i = 0; i < all.length; i += 6) {
    await Promise.all(all.slice(i, i + 6).map(async path => {
      try {
        const status = await requestStatus(path);
        routes.set(path, status);
        expect(status === 200, path, "internal link HTTP status", status);
      } catch (e) { fail(path, "internal link request", e.message); }
    }));
  }
  const sitemap = await request("/sitemaps/learn.xml");
  const xml = await sitemap.text();
  const learn = manifest.entries.filter(entry => entry.path.startsWith("/learn/")).flatMap(entry => Object.values(entry.canonicalPaths));
  learnSitemap = { status: sitemap.status, count: (xml.match(/<loc>/g) ?? []).length, paths: learn };
  expect(sitemap.status === 200 && (xml.match(/<loc>/g) ?? []).length === 42 && (xml.match(/<xhtml:link /g) ?? []).length === 168 &&
    (xml.match(/hreflang="zh-TW"/g) ?? []).length === 42 &&
    learn.every(path => xml.includes("<loc>" + canonicalOrigin + path + "</loc>")), "/sitemaps/learn.xml", "42 accepted trilingual URLs", sitemap.status);
  expect(await requestStatus("/sitemap-learn.xml") === 404, "/sitemap-learn.xml", "former top-level sitemap removed");
  expect(results.length === 54 && results.filter(row => row.path.includes("/learn/jung-archetypes")).length === 39,
    "portfolio", "all 54 rendered including 39 Jung pages", results.length);
  expect(redirects.length === 37, "Jung redirects", "all 37 ready targets checked", redirects.length);
  for (const result of results) result.links = result.links.map(path => ({ path, status: routes.get(path) }));
} finally {
  await browser.close();
  await writeFile(join(out, "browser-verification.json"), JSON.stringify({ origin, results, redirects, absences, learn: learnSitemap, links: Object.fromEntries(routes), errors }, null, 2) + "\n");
}
assert.deepEqual(errors, []);
console.log("All", results.length, "pages, both consent states and", routes.size, "unique internal links passed.");
