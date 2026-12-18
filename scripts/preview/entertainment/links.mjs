import { tools, approved, put } from "./compile.mjs";
import { JSDOM } from "jsdom";
const t = await tools();
const { inventory, blocked } = approved(t);
const urls = [];
for (const [slug, p] of Object.entries(t.pilots)) {
  for (const lang of p.locales) {
    urls.push(inventory.get(slug).canonicalUrls[lang]);
    for (const { href } of t.supportingPages(slug, lang, p)) urls.push(href);
    if (p.atlasCanonicalUrls) urls.push(p.atlasCanonicalUrls[lang]);
  }
}
const table = {};
// Only registered destinations and direct recommendations. No historical result crawl.
const related = new Set();

async function worker() {
  while (urls.length) {
    const url = urls.pop();
    if (blocked.has(url)) continue;
    try {
      const response = await fetch(url, {
        redirect: "manual",
        signal: AbortSignal.timeout(12000),
      });
      const d = new JSDOM(await response.text()).window.document;
      if (url.endsWith("/explore/mental-age")) {
        for (const a of d.querySelectorAll(".launch a[href]")) {
          const target = new URL(a.href, url);
          if (
            target.origin === "https://fermatmind.com" &&
            /^\/(en|zh|zh-TW)\/tests\/(explore\/)?[a-z0-9-]+$/.test(
              target.pathname,
            ) &&
            target.href !== url
          )
            related.add(target.href);
        }
      }
      const tags = [
        response.headers.get("x-robots-tag"),
        ...[
          ...d.querySelectorAll('meta[name="robots"],meta[name="googlebot"]'),
        ].map((e) => e.content),
      ];
      table[url] = {
        title: d.title,
        description: d.querySelector('meta[name="description"]')?.content,
        heading: d.querySelector("h1")?.textContent,
        ready:
          response.status === 200 &&
          d.querySelector('link[rel="canonical"]')?.href === url &&
          d.documentElement.lang.toLowerCase() ===
            new URL(url).pathname.split("/")[1].toLowerCase(),
        indexable: !tags.some((x) => /noindex|none/i.test(x)),
      };
    } catch {
      throw Error("Cannot verify " + url);
    }
  }
}
await Promise.all([worker(), worker(), worker()]);
urls.push(...related);
await Promise.all([worker(), worker(), worker()]);
put("links.json", table);
console.log(
  Object.keys(table).length,
  Object.values(table).filter((x) => x.ready && x.indexable).length,
);
