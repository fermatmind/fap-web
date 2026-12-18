import { JSDOM } from "jsdom";
import assert from "node:assert/strict";
import { json, out, put, read as jsonText } from "./compile.mjs";
const base = "http://127.0.0.1:" + (process.env.PORT || 4387);
const pages = json(out + "/routes.json");
const support = json(out + "/support.json");
assert.deepEqual(json(out + "/atlases.json"), {});
const verified = new Set();
const manifest = json(out + "/public-urls.json");
const states = json(out + "/links.json");
const expected = {
  mental: 5,
  flower: 6,
  difficult: 7,
  friend: 5,
  moon: 8,
};
const report = [];
assert.equal(Object.keys(pages).length, 15);
assert.equal(manifest.length, 15);
for (const [path, { bundle, lang }] of Object.entries(pages)) {
  const r = await fetch(base + path, { redirect: "manual" });
  assert.equal(r.status, 200);
  const d = new JSDOM(await r.text(), { url: "https://fermatmind.com" + path })
    .window.document;
  const canonical = d.querySelector('link[rel="canonical"]').href;
  assert.equal(canonical, "https://fermatmind.com" + path);
  assert(manifest.includes(canonical));
  const alternates = [...d.querySelectorAll("link[hreflang]")];
  assert.equal(alternates.length, 4);
  for (const link of alternates) {
    const target = pages[new URL(link.href).pathname];
    assert.equal(target.bundle, bundle);
    assert(manifest.includes(link.href));
    assert(states[link.href].ready && states[link.href].indexable);
    assert.equal(
      target.lang,
      link.hreflang === "x-default"
        ? "en"
        : link.hreflang === "zh-CN"
          ? "zh"
          : link.hreflang,
    );
  }
  const raw = [...d.querySelectorAll('script[type="application/ld+json"]')].map(
    (x) => JSON.parse(x.textContent),
  );
  const lists = raw.filter((x) => x["@type"] === "ItemList");
  const mental = bundle === "mental";
  const source = json(out + "/pages/" + bundle + "." + lang + ".json").data;
  const rows = [
    ...d.querySelectorAll(mental ? "#bands tbody tr" : "[data-atlas] tbody tr"),
  ];
  if (mental) {
    const snapshot = new JSDOM(jsonText(out + "/" + lang + ".html")).window
      .document;
    const cells = (doc) =>
      [...doc.querySelectorAll("#bands tbody tr")].map((r) =>
        [...r.cells].map((c) => c.textContent),
      );
    assert.deepEqual(cells(d), cells(snapshot));
    assert.equal(d.querySelectorAll("#bands tbody tr").length, 5);
  } else {
    const details = d.querySelector("details[data-result-details]");
    assert(details?.querySelector("summary"));
    details.removeAttribute("open");
    assert.equal(
      details.querySelectorAll("tbody tr").length,
      source.rows.length,
    );
    assert.deepEqual(
      rows.map((r) => [r.cells[0].textContent, r.cells[1].textContent]),
      source.rows.map((r) => [r.name, r.detail]),
    );
  }
  const links = support[path];
  assert.deepEqual(
    links.map((l) => l.kind),
    mental
      ? ["legacy"]
      : bundle === "friend"
        ? ["questions", "how-to-play", "scores"]
        : [],
  );
  for (const { href, kind } of links) {
    assert(!manifest.includes(href));
    assert(href.startsWith(canonical + "/"));
    assert(states[href].ready && states[href].indexable);
    const a = [...d.querySelectorAll("main a[href]")].find(
      (a) => a.href === href,
    );
    assert(a?.textContent.trim(), href);
    if (kind === "legacy") {
      const redirect = await fetch(base + new URL(href).pathname, {
        redirect: "manual",
      });
      assert.equal(redirect.status, 302);
      assert.equal(redirect.headers.get("location"), href);
    } else assert.equal(a.textContent, states[href].heading);
    verified.add(href);
  }
  assert.equal(rows.length, expected[bundle]);
  assert.equal(lists.length, rows.length ? 1 : 0);
  if (rows.length) {
    assert.equal(lists[0].numberOfItems, rows.length);
    assert.equal(lists[0].itemListElement.length, rows.length);
    rows.forEach((row, i) => {
      const x = lists[0].itemListElement[i];
      assert.equal(x.position, i + 1);
      assert.equal(x.name, row.cells[0].textContent);
      assert.equal(x.description, row.cells[mental ? 2 : 1].textContent);
      assert.equal(x.url, "#" + row.id);
      if (!mental)
        assert.equal(row.querySelector("a").getAttribute("href"), x.url);
      assert.equal(d.getElementById(row.id), row);
    });
  }
  for (const a of d.querySelectorAll("main a[href]")) {
    const u = new URL(a.href);
    if (u.origin !== "https://fermatmind.com" || u.pathname.endsWith("/take"))
      continue;
    assert(u.pathname.startsWith("/" + lang + "/"));
    assert(
      states[u.origin + u.pathname]?.indexable &&
        states[u.origin + u.pathname]?.ready,
      a.href,
    );
    if (u.pathname.includes("/results/"))
      assert(links.some((l) => l.kind === "legacy" && l.href === u.href));
  }
  {
    const privatePage = await fetch(base + path + "/take");
    const doc = new JSDOM(await privatePage.text()).window.document;
    assert.equal(privatePage.headers.get("x-robots-tag"), "noindex, nofollow");
    assert.equal(
      doc.querySelector('meta[name="robots"]').content,
      "noindex, nofollow",
    );
    assert(!doc.querySelector("link[hreflang],link[rel=canonical]"));
    const forbidden = await fetch(base + path + "/results/rose", {
      redirect: "manual",
    });
    assert.equal(forbidden.status, 404);
  }
  report.push({
    path,
    canonical,
    results: rows.length,
    alternates: alternates.length,
  });
}
assert.equal(verified.size, 12);
put("seo.json", report);
console.log(
  report.length,
  "pages checked",
  report.reduce((n, p) => n + p.results, 0),
  "SSR rows",
);
