import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dir, json, out, put } from "./compile.mjs";
import assert from "node:assert/strict";
const manifest = json(out + "/client.json").outputs;
const assets = Object.keys(manifest).filter((k) => k.endsWith(".js"));
function size(files) {
  return (
    Math.round(
      (files.reduce((n, k) => n + gzipSync(readFileSync(k)).length, 0) / 1024) *
        10,
    ) / 10
  );
}
const paths = Object.keys(json(out + "/routes.json"));
const report = { allKiB: size(assets), initialKiB: {}, rssMiB: [] };
for (const entry of new Set(
  Object.values(json(out + "/routes.json")).map((x) => x.bundle),
)) {
  const seen = new Set();
  function visit(k) {
    if (seen.has(k)) return;
    seen.add(k);
    for (const i of manifest[k].imports)
      if (i.kind !== "dynamic-import") visit(i.path);
  }
  for (const name of ["boot", entry])
    visit(assets.find((k) => k.endsWith("/" + name + ".js")));
  report.initialKiB[entry] = size([...seen]);
}
const server = spawn(process.execPath, [dir + "/serve.mjs"], {
  env: { ...process.env, PORT: "4389", NODE_ENV: "production" },
  stdio: ["ignore", "pipe", "inherit"],
});
try {
  await once(server.stdout, "data");
  async function request(path) {
    const r = await fetch("http://127.0.0.1:4389" + path);
    assert.equal(r.status, 200);
    return r.text();
  }
  async function measure() {
    report.rssMiB.push(
      Math.round((Number(await request("/rss")) / 1048576) * 10) / 10,
    );
  }
  await measure();
  await request(paths[0]);
  await measure();
  for (let round = 0; round < 6; round++) {
    for (const path of paths) await request(path);
    await measure();
  }
  console.log(report);
  put("perf.json", report);
} finally {
  server.kill();
}
