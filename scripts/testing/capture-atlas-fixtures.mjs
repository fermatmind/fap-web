// Regenerate from a reviewed fap-api checkout. Never fetch private or runtime data.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";

assert(process.argv[2], "Pass the fap-api checkout path");
const payloads = {};
for (const family of ["disc", "eq", "iq", "jung", "riasec"]) {
  const root = resolve(process.argv[2], "backend/content_assets", family + "_public", "atlas");
  const manifest = JSON.parse(readFileSync(resolve(root, "manifest.json"), "utf8"));
  for (const key of Object.keys(manifest).sort()) {
    assert.match(key, /^(zh|zh-TW|en)\/[a-z0-9-]+$/);
    const raw = readFileSync(resolve(root, key + ".json"));
    assert.equal(createHash("sha256").update(raw).digest("hex"), manifest[key].sha256);
    const data = JSON.parse(raw);
    assert(data.title && data.sections.length);
    payloads[`/api/v0.5/${family}-encyclopedia/${key}`] = data;
  }
}
assert.equal(Object.keys(payloads).length, 288);
writeFileSync(new URL("../../tests/fixtures/public-content/atlas.json.gz", import.meta.url), gzipSync(JSON.stringify(payloads), { level: 9 }));
