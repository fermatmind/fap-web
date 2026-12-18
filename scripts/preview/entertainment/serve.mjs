import { invite, challenge } from "./invitations.mjs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { resolve, extname } from "node:path";
import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { out, json } from "./compile.mjs";
const req = createRequire(import.meta.url),
  React = req("react"),
  { renderToString } = req("react-dom/server");
const routes = json(out + "/routes.json"),
  atlases = json(out + "/atlases.json");
// The legacy guide remains a live destination, never a generated preview route.
const liveGuides = new Map(
  Object.values(json(out + "/support.json"))
    .flat()
    .filter((x) => x.kind === "legacy")
    .map((x) => [new URL(x.href).pathname, x.href]),
);
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const mime = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};
const port = Number(process.env.PORT || 4387);
const server = createServer(async (r, res) => {
  function send(text, type = "text/html;charset=utf-8", status = 200) {
    const compress =
      /^(text|application)/.test(type) &&
      r.headers["accept-encoding"]?.includes("gzip");
    res.writeHead(status, {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy":
        "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
      ...(compress ? { "Content-Encoding": "gzip" } : {}),
    });
    res.end(compress ? gzipSync(text) : text);
  }
  try {
    if (r.headers.host !== "127.0.0.1:" + port)
      return send("Host", "text/plain", 403);
    const u = new URL(r.url, "http://127.0.0.1");
    const p = u.pathname;
    const local = p.match(/^\/local\/challenge\/([a-zA-Z-]+)$/);
    if (
      local &&
      r.method === "POST" &&
      r.headers.origin === "http://" + r.headers.host &&
      r.headers["content-type"] === "application/json"
    ) {
      const code = local[1];
      if (!routes["/" + code + "/tests/explore/friendship-quiz"])
        return send("Unknown", "text/plain", 404);
      return await invite(
        r,
        send,
        code,
        json(out + "/bank/" + code + ".json"),
        req(out + "/tools.cjs"),
      );
    }
    if (r.method !== "GET") return send("Unsupported", "text/plain", 405);
    if (liveGuides.has(p)) {
      res.setHeader("Location", liveGuides.get(p));
      return send("Existing public guide", "text/plain", 302);
    }
    if (p === "/")
      return send(
        '<meta charset="utf-8"><title>FermatMind · v1.2</title><style>body{font:18px/2 system-ui;margin:6vw;color:#123}a{color:#075b53}</style><h1>娱乐测试 · 本地预览</h1>' +
          Object.keys({ ...routes, ...atlases })
            .map((x) => '<a href="' + x + '">' + x + "</a>")
            .join("<br>"),
      );
    if (p === "/rss")
      return send(String(process.memoryUsage().rss), "text/plain");
    if (
      mime[extname(p)] &&
      /^\/(?:assets|_next\/static|images|mental-age|brand|fonts|quiz|entertainment)\/[a-zA-Z0-9_./-]+$/.test(
        p,
      ) &&
      !p.includes("..")
    ) {
      const file = resolve(
        /^\/(assets|_next)\//.test(p) ? out : "public",
        "." + p,
      );
      return send(await readFile(file), mime[extname(p)]);
    }
    const join = p.match(
      /^\/([a-zA-Z-]+)\/share\/friendship\/([a-f0-9-]{36})$/,
    );
    const route = join
      ? routes["/" + join[1] + "/tests/explore/friendship-quiz"]
      : (atlases[p] ?? routes[p.replace(/\/take$/, "")]);
    if (!route) return send("Not in local preview", "text/plain", 404);
    const { bundle, lang } = route;
    const chrome = json(out + "/" + lang + "-chrome.json");
    const { data, alternates, metaTitle, description } = JSON.parse(
      await readFile(
        out + "/pages/" + (route.key ?? bundle) + "." + lang + ".json",
        "utf8",
      ),
    );
    data.take = p.endsWith("/take");
    if (join) {
      const c = challenge(join[2], lang);
      if (!c?.answers) return send("Invitation expired", "text/plain", 410);
      data.invite = join[2];
      data.questions = c.questions;
    }
    const { Page } = req(
      out +
        "/ssr/" +
        bundle +
        (["mental", "atlas"].includes(bundle) ? "." + lang : "") +
        ".cjs",
    );
    const html = renderToString(React.createElement(Page, { data }));
    const links =
      data.take || join
        ? ""
        : '<link rel="canonical" href="' +
          data.canonical +
          '">' +
          Object.entries(alternates)
            .map(
              ([l, url]) =>
                '<link rel="alternate" hreflang="' +
                l +
                '" href="' +
                url +
                '">',
            )
            .join("");
    send(
      `<!DOCTYPE html><html lang="${lang}" dir="${route.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${data.take || join ? '<meta name="robots" content="noindex, nofollow">' : ""}<title>${esc(metaTitle)}</title><meta name="description" content="${esc(description)}">${links}${chrome.css.map((h) => '<link rel="stylesheet" href="' + esc(h) + '">').join("")}<link rel="stylesheet" href="/assets/${bundle === "atlas" ? "mental" : bundle}.css"></head><body class="${chrome.body}"><div class="${chrome.wrap}">${data.take ? "" : chrome.header}<div id="app" data-bundle="${bundle}">${html}</div>${data.take ? "" : chrome.footer}</div>${bundle === "atlas" ? "" : `<script type="application/json" id="props">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script><script type="module" src="/assets/boot.js"></script>`}</body></html>`,
    );
  } catch (e) {
    if (e.code !== "ENOENT") console.error(e);
    send("Unavailable", "text/plain", e.code === "ENOENT" ? 404 : 500);
  }
});
server.listen(port, "127.0.0.1", () => console.log("Listening", port));
