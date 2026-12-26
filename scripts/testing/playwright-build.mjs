import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { once } from "node:events";

// The standalone build pre-renders localized encyclopedia pages before
// Playwright starts any per-test fixtures. Release their port before serving.
const local = process.env.NEXT_PUBLIC_API_URL === "http://127.0.0.1:8000";
const atlas = JSON.parse(gunzipSync(readFileSync(new URL("../../tests/fixtures/public-content/atlas.json.gz", import.meta.url))).toString());
const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://127.0.0.1");
  const match = req.method === "GET" && Object.hasOwn(atlas, pathname);
  if (!match) console.warn("Unmatched build request", req.method, pathname);
  res.writeHead(match ? 200 : 404, { "Content-Type": "application/json" });
  res.end(match ? JSON.stringify(atlas[pathname]) : '{"ok":false,"error_code":"UNMOCKED_PUBLIC_REQUEST"}');
});
if (local) await once(server.listen(8000, "127.0.0.1"), "listening");
try {
  const build = spawn("pnpm", ["build"], { stdio: "inherit" });
  const [code] = await once(build, "exit");
  process.exitCode = code ?? 1;
} finally {
  if (local) server.close();
}
