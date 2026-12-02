import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";

it("rejects APIs imported into the browser and leaves Node-only files alone", () => {
  const root = mkdtempSync(join(tmpdir(), "fm-browser-guard-"));
  const entry = join(root, "app", "client.tsx");
  const scan = () => spawnSync(process.execPath, [resolve("scripts/testing/check-browser-apis.mjs")], { cwd: root, encoding: "utf8" });

  try {
    execFileSync("git", ["init", "-q"], { cwd: root });
    mkdirSync(join(root, "app"));
    mkdirSync(join(root, "lib"));
    writeFileSync(entry, '"use client";\nimport("@/lib/shared");\nimport "./action";');
    writeFileSync(join(root, "app", "action.ts"), '"use server";\nimport "@/lib/server";');
    writeFileSync(join(root, "lib", "server.ts"), "Object.groupBy([], x => x);");
    const shared = join(root, "lib", "shared.ts");
    writeFileSync(shared, "Map['groupBy']([], x => x);\nnew Set().union(new Set());\nconst expression = /[a&&b]/v;\nnew RegExp('a', 'v');");
    const bad = scan();
    expect(bad.status).toBe(1);
    expect(bad.stderr).toContain("lib/shared.ts:1:1");
    expect(bad.stderr).toContain("Map.groupBy");
    expect(bad.stderr).toContain(".union");
    expect(bad.stderr.match(/RegExp v/g)).toHaveLength(2);
    expect(bad.stderr).not.toContain("lib/server.ts");

    writeFileSync(shared, "new Map();");
    const good = scan();
    expect(good.status).toBe(0);
    expect(good.stdout).toContain("2 first-party client modules");
  } finally {
    rmSync(root, { recursive: true });
  }
});
