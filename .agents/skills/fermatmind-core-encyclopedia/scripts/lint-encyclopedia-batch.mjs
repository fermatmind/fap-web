import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { localeSchema, pageSchema, projectionSchema, seedSchema } from "../../../../core-encyclopedia-kb/schemas/entities.ts";

// Context Builder binds inventory/locale/sources. Authoring Subagents supply the JSON.
// Skeptical QA Subagent evaluates provenance, naturalness and semantic repetition independently.
// Rule 6 needs SSR/DOM/network/390×844 evidence from the production-preview browser check.
const root = fileURLToPath(new URL("../../../../", import.meta.url));
const kb = "core-encyclopedia-kb";
const baseline = "f022961503689007d418cc86da1ebcbbca701398";
const args = process.argv.slice(2);
const flags = new Map();
for (let i = 0; i < args.length; i += 2) {
  const [flag, value] = args.slice(i, i + 2);
  assert(["--base", "--browser"].includes(flag) && value && !flags.has(flag),
    "Usage: lint-encyclopedia-batch.mjs [--base <git-ref>] [--browser <browser-verification.json>]");
  flags.set(flag, value);
}
const base = flags.get("--base") ?? baseline;
function git(...args) {
  return spawnSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
}
assert.equal(git("rev-parse", "--verify", base + "^{commit}").status, 0, "Unreadable baseline");
const read = path => readFileSync(join(root, path), "utf8");
const json = path => JSON.parse(read(path));
const baseJson = path => {
  const result = git("show", base + ":" + path);
  return result.status === 0 ? JSON.parse(result.stdout) : undefined;
};
const errors = [];
function check(ok, where, explanation) {
  if (!ok) errors.push(where + " — " + explanation);
}
const entries = json(kb + "/manifest.json").entries;
const sources = json(kb + "/citations/authoritative-sources.v1.json");
const glossary = json(kb + "/terminology/trilingual-glossary.v1.json");
const locales = localeSchema.options;
const pageRoot = join(root, kb, "entities");
const staticAssets = read("lib/encyclopedia/staticAssets.ts");
const normalize = text => text.normalize("NFKC").toLowerCase().replace(/[\p{P}\p{S}\s]+/gu, "");
const windows = (text, size) => {
  const chars = [...text];
  return Array.from({ length: Math.max(0, chars.length - size + 1) }, (_, i) => chars.slice(i, i + size).join(""));
};
const fileRows = new Map();
const corpus = [];
for (const file of readdirSync(pageRoot, { recursive: true }).filter(path => path.endsWith(".json")).sort()) {
  const path = relative(root, join(pageRoot, file));
  const parts = file.split("/");
  const match = /^(.*)\.(zh-TW|zh|en)\.json$/.exec(parts.at(-1));
  if (!match) { check(false, path, "invalid locale filename"); continue; }
  const [, name, locale] = match;
  const entity = entries.find(entry => entry.family === parts[0] && (name === "overview" ? entry.term === "set" : entry.slug === name));
  check(entity, path, "undeclared entity");
  if (!entity) continue;
  const key = entity.id + ":" + locale;
  check(!fileRows.has(key), path, "duplicate entity/locale");
  fileRows.set(key, path);
  const parsed = pageSchema.safeParse(json(path));
  check(parsed.success, path, parsed.success ? "" : parsed.error.message);
  if (!parsed.success) continue;
  const page = parsed.data;
  const previous = baseJson(path);
  const content = ({ blocks, faq, reflection, tables }) => [
    ...blocks.flatMap(block => [block.question, block.text, ...block.steps]),
    ...faq.flatMap(item => [item.question, item.answer]),
    ...(reflection ?? []),
    ...tables.flatMap(table => [table.caption, table.note ?? ""]),
  ].map(normalize);
  const changed = JSON.stringify(content(page)) !== (previous ? JSON.stringify(content(pageSchema.parse(previous))) : undefined);
  if (entity.status === "published") {
    check(staticAssets.includes("@/" + path) && staticAssets.includes(JSON.stringify((entity.term === "set" ? entity.id : name) + ":" + locale)), path, "published static import or locale binding missing");
  }
  // Rule 2: Same-page overlap windows and whole-batch duplicate phrasing for new work.
  const blocks = new Set(page.blocks.map(block => block.id));
  check(blocks.size === page.blocks.length, path, "duplicate CB ID");
  for (const block of page.blocks) {
    const size = locale === "en" ? (block.text.match(/[A-Za-z0-9]+(?:[’\x27-][A-Za-z0-9]+)*/g) ?? []).length :
      (block.text.match(/\p{Script=Han}|[0-9]+/gu) ?? []).length;
    check(size >= (locale === "en" ? 48 : 95) && size <= (locale === "en" ? 75 : 145), path, block.id + " length " + size);
    const references = [block.source, ...(block.supportingSources ?? [])].filter(Boolean);
    check((block.source || block.editorialExample) && !(!block.source && block.supportingSources?.length) &&
      new Set(references).size === references.length && references.every(id => entity.citations.includes(id) && sources[id]?.url.startsWith("https://")),
    path, "missing, duplicate or unbound CB source");
    if (changed && entity.family === "jung-archetypes" && !previous) {
      check(block.editorialExample && (block.id !== "CB-J1" ||
        ["jung", "pearson", "mark", "jung48"].every(id => references.includes(id))) &&
        (!/\b48\b/u.test(block.text) || references.includes("jung48")), path, block.id + " needs explicit attribution");
    }
    for (const faq of page.faq) {
      check(normalize(faq.question) !== normalize(block.question), path, "FAQ title duplicates " + block.id);
      check(!windows(faq.answer, 26).some(chunk => block.text.includes(chunk)), path, "FAQ shares 26 characters with " + block.id);
    }
  }
  const phrases = new Set([...page.blocks.flatMap(block => [block.question, ...block.steps]), ...page.faq.flatMap(f => [f.question, f.answer]),
    ...(page.reflection ?? []), ...page.tables.map(t => t.caption)].map(normalize).filter(Boolean));
  corpus.push({ path, locale, id: entity.id, phrases, changed });
  for (const table of page.tables) {
    check(table.rows.every(row => row.length === table.columns.length), path, "table row width");
    check(Object.entries(table.destinations ?? {}).every(([label, url]) => table.rows.some(row => row[0] === label) &&
      entries.some(item => item.path === url && item.status === "published")), path, "table destinations must resolve to published entities");
  }
  // Rules 4/5: Detect forbidden copy, verify the named model and reflection limits.
  const copy = JSON.stringify(page);
  const forbidden = [...glossary.forbidden, ...(locale === "zh-TW" ? glossary.forbiddenTraditional : [])];
  check(forbidden.every(pattern => !new RegExp(pattern, "iu").test(copy)), path, "retired model or terminology blacklist");
  if (locale !== "en") {
    check(!/一九九一年|二[〇零]零?一年|四十八[题題]|一百[零〇]五[题題]|(?:1991|2001)年|(?:48|105)[题題]/u.test(copy), path, "use spaced Arabic numerals");
  }
  if (entity.family === "jung-archetypes" || entity.family === "enneagram") {
    check(entity.jobs.length === 0 && !entity.comparison && page.reflection?.length === 3, path, "reflection only; no occupational or pay evidence");
  }
  if (entity.family === "enneagram" && changed) {
    check(/105/u.test(copy) && /adjacent|相[邻鄰]/iu.test(copy) && /second|第二/iu.test(copy),
      path, "state the 105-item, adjacent-wing and second-highest boundaries");
  }
  if (entity.family === "jung-archetypes" && entity.term === "term") {
    check(page.title.includes(glossary.jung[entity.slug]?.[locale] ?? "\0"), path, "title diverges from glossary");
    if (changed) check(/9i/iu.test(copy) && /1991/u.test(copy) && /2001/u.test(copy) && /48/u.test(copy), path, "identify source layers and 48-item product");
  }
}
for (let i = 0; i < corpus.length; i++) {
  const a = corpus[i];
  for (const b of corpus.slice(i + 1)) {
    if (a.id === b.id || a.locale !== b.locale || (!a.changed && !b.changed)) continue;
    const duplicate = [...a.phrases].find(phrase => b.phrases.has(phrase));
    check(!duplicate, a.path, "repeated scenario, step or FAQ with " + b.path + (duplicate ? ": " + duplicate : ""));
  }
}
// Rule 1: Guard the published source lists and pre-existing integration. The browser check verifies complete SSR.
for (const path of ["lib/career/interestRelease.json", "lib/career/interestRelease.zh-TW.json"]) {
  const before = baseJson(path);
  if (!before) continue;
  const current = json(path);
  for (const [code, topic] of Object.entries(before.topics ?? {})) {
    for (const group of ["exact", "related"]) {
      const stillPresent = current.topics?.[code]?.[group] ?? [];
      check(topic[group].filter(slug => stillPresent.includes(slug)).length === topic[group].length &&
        stillPresent.filter(slug => topic[group].includes(slug)).join("|") === topic[group].join("|"), path, code + " lost or reordered published " + group + " occupations");
    }
  }
  if (!before.topics) check(Object.keys(before).every(slug => Object.hasOwn(current, slug)), path, "lost Traditional career entry");
}
check(read("app/(localized)/[locale]/personality/enneagram/[...slug]/page.tsx").includes("getEnneagramPublicContentAsset"), "Enneagram", "CMS-backed dynamic reader missing");
check(read("components/encyclopedia/EncyclopediaPage.tsx").includes("PublicContentAssetRenderer"), "Enneagram", "embedded CMS renderer missing");
const paths = new Set();
const ids = new Set();
for (const entry of entries) {
  check(seedSchema.safeParse(entry).success, entry.id, "invalid manifest entity");
  check(!ids.has(entry.id), entry.id, "duplicate manifest ID");
  ids.add(entry.id);
  for (const locale of locales) {
    const path = entry.canonicalPaths?.[locale];
    check(path === "/" + locale + entry.path && !paths.has(path), entry.id, "canonical must be unique and reciprocal at " + locale);
    paths.add(path);
    if (entry.status === "published") check(fileRows.has(entry.id + ":" + locale), path, "missing published locale file");
  }
  check(entry.citations.every(id => /^https:\/\//.test(sources[id]?.url ?? "")), entry.id, "unbound citation");
}
const registry = read("lib/encyclopedia/registry.ts");
for (const [key, target] of [["zh-CN", "zh"], ["zh-TW", "zh-TW"], ["x-default", "en"]]) {
  check(registry.includes(JSON.stringify(key) + ": entry.canonicalPaths" + (target === "zh-TW" ? "[\"zh-TW\"]" : "." + target)),
    "hreflang registry", "missing canonical target: " + key);
}
check(registry.includes("en: entry.canonicalPaths.en"), "hreflang registry", "missing English alternate");
// Rule 3: Captured official data cannot degrade to Unknown. Changed/new facts require an auditable scope.
for (const entry of entries.filter(item => item.jobs.length)) {
  for (const locale of locales) {
    for (const market of ["us", "tw", "cn"]) {
      const prefix = kb + "/evidence-shards/" + locale + "/" + market + ".";
      const selection = [...staticAssets.matchAll(/"@\/([^"]+\.json)"/g)]
        .map(match => match[1]).filter(path => path.startsWith(prefix));
      check(selection.length === 1, prefix, "ambiguous or missing runtime evidence import");
      if (selection.length !== 1) continue;
      const [path] = selection;
      const data = json(path);
      const before = baseJson(path) ?? {};
      for (const slug of entry.jobs) {
        const row = data[slug];
        const rowPath = path + " " + slug;
        check(projectionSchema.safeParse(row).success, rowPath, "invalid evidence projection");
        if (!row) continue;
        check(Buffer.byteLength(JSON.stringify(row)) <= 650 && row.marketFact.market === market, rowPath, "projection budget or market mismatch");
        const known = fact => fact?.valueText && fact.valueText !== "Unknown";
        const old = before[slug]?.marketFact;
        check(!known(old) || known(row.marketFact), rowPath, "verified baseline degraded to Unknown");
        check(!before[slug]?.jobZone || row.jobZone, rowPath, "verified Job Zone removed");
        if (JSON.stringify(old) !== JSON.stringify(row.marketFact)) {
          check(/^https:\/\//.test(sources[row.marketFact.source]?.url ?? "") && row.marketFact.scope?.trim(), rowPath,
            "changed fact needs source and scope or an explicit evidence gap reason");
        }
      }
    }
  }
}
const redirects = json(kb + "/redirects/jung-legacy-301-gate.json");
check(new Set(redirects.map(row => row.source)).size === redirects.length, "Jung redirects", "duplicate source");
for (const row of redirects) {
  if (!row.targetReady) continue;
  check(row.target === "/zh-TW/tests/jung-test" || entries.some(entry => entry.status === "published" &&
    entry.family === "jung-archetypes" && Object.values(entry.canonicalPaths).includes(row.target)), row.source, "ready redirect lacks a published target");
}
// Rule 6: Optional browser evidence checks run on a production-mode preview.
const browserPath = flags.get("--browser");
if (browserPath) {
  const browser = JSON.parse(readFileSync(browserPath, "utf8"));
  const observed = new Map(browser.results.map(row => [row.path, row]));
  check(browser.errors.length === 0, browserPath, "browser harness reported errors");
  for (const entry of entries.filter(item => item.status === "published")) {
    for (const path of Object.values(entry.canonicalPaths)) {
      const row = observed.get(path);
      check(row?.status === 200 && row.ssrGraphCount === 1 && row.api === 0, path, "SSR graph or career API boundary");
      check(row && row.browserWidth === 390 && row.browserHeight === 844 && row.dpr === 1 &&
        row.cookieBottom <= row.bannerTop - 12 && row.noCookieBottom < 844 &&
        row.faqSchemaAligned && ((entry.family === "career-planning") || !row.datasetEmitted),
      path, "390×844 geometry, visible FAQ or Dataset boundary");
    }
  }
}
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log("Passed static checks for", fileRows.size, "entity/locale files and", redirects.length, "redirect gates.");
  console.log("Context Builder source review, independent Skeptical QA and production-preview browser proof are required for acceptance.");
}
