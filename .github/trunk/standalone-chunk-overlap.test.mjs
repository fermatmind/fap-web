import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { once } from "node:events";
import { test } from "node:test";
import { prepareStandaloneChunks } from "../../scripts/prepare-standalone-chunks.mjs";

const staticPath = ".next/static/chunks";
const sha256 = (input) => createHash("sha256").update(input).digest("hex");

function release(root, version, files) {
  const sha = version.repeat(40);
  const dir = join(root, `${sha}-${"a".repeat(64)}`);
  mkdirSync(join(dir, staticPath), { recursive: true });
  const entries = Object.entries(files);
  for (const [name, body] of entries) writeFileSync(join(dir, staticPath, name), body);
  const manifest = JSON.stringify({
    git_sha: sha,
    protected_paths: entries.map(([name]) => ({ path: `${staticPath}/${name}`, type: "file" })),
  });
  writeFileSync(join(dir, "RELEASE_MANIFEST.json"), manifest);
  writeFileSync(join(dir, "REVISION_METADATA.json"), JSON.stringify({ git_sha: sha, release_manifest_sha256: sha256(manifest) }));
  writeFileSync(join(dir, "SHA256SUMS"), entries.map(([name, body]) => `${sha256(body)}  ${staticPath}/${name}\n`).join(""));
  return dir;
}

test("a lazy chunk remains available after activation and both versions survive LKG rollback", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "fap-chunk-overlap-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const oldFile = "turbopack-0lfodk6lztsz3.js";
  const newFile = "022blwse__sns.js";
  const old = release(root, "a", { [oldFile]: "export default 'old module';", "private.html": "never publish" });
  const next = release(root, "b", { [newFile]: "export default 'new module';" });
  const oldManifest = readFileSync(join(old, "RELEASE_MANIFEST.json"), "utf8");
  const nextManifest = readFileSync(join(next, "RELEASE_MANIFEST.json"), "utf8");
  const active = join(root, "active");
  function activate(revision) {
    rmSync(active, { force: true });
    symlinkSync(revision, active, "dir");
  }
  activate(old);

  // Model the standalone server's startup snapshot of static paths.
  let published = new Set(readdirSync(join(active, staticPath)));
  const listener = createServer((req, res) => {
    const name = basename(req.url);
    if (!published.has(name) || req.url !== `/_next/static/chunks/${name}`) {
      res.writeHead(404).end();
      return;
    }
    try {
      res.end(readFileSync(join(active, staticPath, name)));
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      res.writeHead(404).end();
    }
  }).listen(0, "127.0.0.1");
  t.after(() => listener.close());
  await once(listener, "listening");
  const base = `http://127.0.0.1:${listener.address().port}/_next/static/chunks/`;
  async function loadChunk(name) {
    const response = await fetch(base + name);
    assert.equal(response.status, 200);
    return import(`data:text/javascript,${encodeURIComponent(await response.text())}`);
  }

  prepareStandaloneChunks(root, next, [old]);
  prepareStandaloneChunks(root, old, [next]);
  activate(next);
  published = new Set(readdirSync(join(active, staticPath)));
  assert.equal((await loadChunk(oldFile)).default, "old module");
  assert.equal((await loadChunk(newFile)).default, "new module");
  assert.equal((await fetch(base + "0123456789abc.js", { method: "HEAD" })).status, 404);
  assert.equal((await fetch(base + "private.html")).status, 404);

  activate(old);
  published = new Set(readdirSync(join(active, staticPath)));
  assert.equal((await loadChunk(newFile)).default, "new module");
  assert.equal((await loadChunk(oldFile)).default, "old module");
  assert.equal(readFileSync(join(old, "RELEASE_MANIFEST.json"), "utf8"), oldManifest);
  assert.equal(readFileSync(join(next, "RELEASE_MANIFEST.json"), "utf8"), nextManifest);
  activate(next);
  rmSync(old, { recursive: true });
  assert.equal((await fetch(base + oldFile)).status, 404);
});

test("refuses a tampered retained asset before making it public", (t) => {
  const root = mkdtempSync(join(tmpdir(), "fap-chunk-checksum-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const filename = "022blwse__sns.js";
  const old = release(root, "a", { [filename]: "original" });
  const next = release(root, "b", {});
  writeFileSync(join(old, staticPath, filename), "changed");
  assert.throws(() => prepareStandaloneChunks(root, next, [old]), /checksum/);
  assert.deepEqual(readdirSync(join(next, staticPath)), []);
});
