import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("both workflows check moderate production and high development advisories", () => {
  for (const file of ["ci", "nightly"]) {
    const source = readFileSync(`.github/workflows/${file}.yml`, "utf8");
    assert.match(source, /pnpm audit --prod --audit-level moderate\s*\n/);
    assert.match(source, /pnpm audit --audit-level high\s*\n/);
    assert.doesNotMatch(source, /pnpm audit[^\n]*--ignore/);
  }
});

test("runtime migration never downgrades or installs an unverified archive", () => {
  const dir = mkdtempSync(join(tmpdir(), "web-node-test-"));
  try {
    writeFileSync(join(dir, "ssh"), '#!/bin/sh\necho "$VERSION"\n', { mode: 0o700 });
    writeFileSync(join(dir, "curl"), "#!/bin/sh\necho download >&2\n", { mode: 0o700 });
    const run = (version) => spawnSync("bash", [".github/trunk/web-node-security.sh", "fixture"], {
      env: { ...process.env, PATH: dir + ":" + process.env.PATH, VERSION: version },
      encoding: "utf8",
    });
    for (const version of ["v24.24.0", "v24.25.0"]) assert.equal(run(version).status, 0);
    for (const version of ["v24.15.0", "v25.0.0", "unknown"]) {
      const result = run(version);
      assert.notEqual(result.status, 0);
      assert.doesNotMatch(result.stderr, /download/);
    }
    const invalid = run("v24.14.0");
    assert.match(invalid.stderr, /download/);
    assert.notEqual(invalid.status, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
