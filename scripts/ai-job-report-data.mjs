// Run from fap-web with an explicit Career Current root. No access to user answers.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const root = process.argv[2];
const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
const index = JSON.parse(
  readFileSync("content/ai-suite/job-index.json", "utf8"),
);
const out = "public/ai-suite/job-tasks";
const db = { en: {}, zh: {}, "zh-TW": {} };
const fields = ["工作方向", "任务", "当前变化", "人的控制点"];
const sums = {};
for (const file of manifest.files) {
  const { canonical_slug: slug, locale } = file;
  const lang = locale === "zh-CN" ? "zh" : locale;
  const bytes = readFileSync(join(root, file.path));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), file.sha256);
  const page = JSON.parse(bytes);
  assert.equal(page.subject.canonical_slug, slug);
  assert.equal(page.locale, locale);
  const items = new Map(
    page.blocks.flatMap((b) => b.items.map((i) => [i.id, i])),
  );
  function resolve(v) {
    if (typeof v === "string") return v.trim();
    if (Array.isArray(v)) return v.map(resolve).join(" ");
    if (v?.$join) return v.$join.map(resolve).join(v.separator ?? "");
    if (v?.$item) {
      const i = items.get(v.$item);
      assert(i && i.copy_key === v.copy_key);
      return resolve(i.data.paragraphs ?? i.data.entries ?? i.data.text);
    }
    throw Error(file.path + JSON.stringify(v)?.slice(0, 120));
  }
  const c = page.display.components;
  const rows = c.ai_impact_table.task_rows.map((r) =>
    fields.map((k) => resolve(r[k])),
  );
  assert(rows.length && rows.every((r) => r.every(Boolean)), file.path);
  const raw = c.responsibilities_block;
  const duties = (
    Array.isArray(raw) ? raw : (items.get(raw.$item)?.data.entries ?? [raw])
  ).map(resolve);
  assert(duties.length && duties.every(Boolean), file.path);
  assert(!db[lang][slug]);
  // The English profile has a shared template. Translate the audited Chinese tasks explicitly.
  if (lang === "en" && slug === "accountants-and-auditors") {
    rows.splice(
      0,
      rows.length,
      [
        "Accounting",
        "Invoice checks, transaction coding and three-way matching",
        "Extract invoice details.",
        "Check completeness, exceptions and accounting policy.",
      ],
      [
        "Accounting",
        "Bank reconciliation and unmatched transactions",
        "Suggest matches.",
        "Investigate discrepancies, document corrections and obtain approval.",
      ],
      [
        "Accounting",
        "Month-end close and draft financial disclosures",
        "Prepare a draft.",
        "Verify estimates, impairment, revenue recognition and disclosures.",
      ],
      [
        "Tax",
        "Look up rules and prepare standard returns",
        "Find relevant rules and fill in draft forms.",
        "Check eligibility and filing obligations.",
      ],
      [
        "Audit",
        "Check transactions and extract contract terms",
        "Flag unusual entries.",
        "Verify evidence and investigate exceptions.",
      ],
      [
        "Audit",
        "Draft working papers and audit communications",
        "Organize findings.",
        "Review the evidence and approve the wording.",
      ],
      [
        "Audit",
        "Audit opinions and final sign-off",
        "Organize supporting evidence.",
        "Make the final judgment and sign off.",
      ],
    );
  }
  const usable = (s) => !s.includes("for the shared criteria.");
  const work = rows.filter((r) => r.every(usable));
  const responsibilities = duties.filter(usable);
  db[lang][slug] = {
    rows: work,
    duties: responsibilities,
    ...(work.length !== rows.length ? { shared: true } : {}),
  };
}
for (const [lang, data] of Object.entries(db)) {
  assert.deepEqual(Object.keys(data).sort(), index.map((x) => x.slug).sort());
  const counts = new Map();
  for (const v of Object.values(data)) {
    const k = JSON.stringify(v.rows);
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  for (const v of Object.values(data))
    if (counts.get(JSON.stringify(v.rows)) > 1) v.shared = true;
  sums[lang] = [
    Object.keys(data).length,
    ...["rows", "duties"].map((k) =>
      Object.values(data).reduce((a, b) => a + b[k].length, 0),
    ),
    Object.values(data).filter((v) => v.shared).length,
  ];
}
mkdirSync(out, { recursive: true });
for (const [lang, data] of Object.entries(db))
  writeFileSync(join(out, lang + ".json"), JSON.stringify(data));
console.log(manifest.aggregate_sha256, sums);
