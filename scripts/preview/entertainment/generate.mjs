import { questionnaire, friendship } from "./content.mjs";
import { build, tools, approved, out, put, dir, json } from "./compile.mjs";
import { resolve } from "node:path";
const t = await tools();
const { inventory, blocked } = approved(t);
const states = json(out + "/links.json"),
  atlases = {},
  publicUrls = [];

const entries = {};
const routes = {};
const support = {};
const catalogues = {};
const mental = json("components/questionnaires/mental122/catalog.json");
for (const [slug, product] of Object.entries(t.pilots)) {
  const { bundle, locales } = product;
  entries[bundle] =
    "components/entertainment/landing/products" + "/" + bundle + ".tsx";
  const urls = inventory.get(slug).canonicalUrls;
  const pages = t.plan(slug, product, urls, t.languages, states, blocked);
  publicUrls.push(...Object.keys(pages));
  for (const lang of locales) {
    const canonical = urls[lang],
      path = new URL(canonical).pathname;
    if (!pages[canonical]) continue;
    const { alternates } = pages[canonical];
    const links = t.resolvedSupport(slug, lang, product, states, blocked);
    support[path] = links;
    const auxiliary = links
      .filter((x) => x.kind !== "legacy")
      .map(({ href }) => ({ href, label: states[href].heading }));
    if (auxiliary.some((x) => !x.label?.trim()))
      throw Error("Missing auxiliary heading");
    if (t.isCookieBannerPath(path)) throw Error(path);
    const ad = t.entertainmentAdPlacement(path, new URLSearchParams());
    routes[path] = { bundle, lang, dir: t.languages[lang].dir };
    if (bundle !== "mental") {
      const { bank, ...page } =
        bundle === "friend"
          ? friendship(t, lang, canonical)
          : questionnaire(slug, lang, canonical);
      page.data.auxiliary = auxiliary;
      if (bank) put("bank/" + lang + ".json", bank);
      t.itemList(page.data.rows);
      if (product.resultSeoMode === "consolidated_atlas") {
        const href = product.atlasCanonicalUrls[lang];
        page.data.atlas = pages[href] ? href : null;
        if (pages[href]) {
          const key = bundle + "-atlas";
          atlases[new URL(href).pathname] = {
            bundle: "atlas",
            key,
            lang,
            dir: t.languages[lang].dir,
          };
          put("pages/" + key + "." + lang + ".json", {
            data: {
              slug,
              lang,
              canonical: href,
              landing: canonical,
              ui: page.data.ui,
              rows: page.data.rows,
              title: states[href].heading,
            },
            alternates: pages[href].alternates,
            metaTitle: states[href].title,
            description: states[href].description,
          });
        }
      }
      put("pages/" + bundle + "." + lang + ".json", {
        ...page,
        alternates,
        ad,
      });
      continue;
    }
    const q = json("lib/questionnaires/data/mental-age.json");
    const { version, code, kind, source } = q;
    // Legacy readers address columns by index. Preserve that ABI, ship only the requested column.
    const column = t.mentalLanguages.indexOf(lang);
    if (column < 0) throw Error("No mental catalog for " + lang);
    const pick = (items) => items.map((row) => ({ [column]: row[column] }));
    const catalog = {
      qs: pick(mental.qs),
      rows: pick(mental.rows),
      art: mental.art,
    };
    catalogues[lang] = catalog;
    const atlas = product.atlasCanonicalUrls?.[lang];
    if (atlas && pages[atlas]) {
      const info = states[atlas];
      const ui = json(
        "components/entertainment/landing/locales/" + lang + ".json",
      );
      const rows = mental.rows.map((r, i) => ({
        id: "age-" + (i + 1),
        name: i + 1 + " · " + r[column][0],
        detail: r[column][1].replaceAll("|", " "),
      }));
      if (rows.length !== 122) throw Error("Missing ages");
      t.itemList(rows);
      atlases[new URL(atlas).pathname] = {
        bundle: "atlas",
        lang,
        dir: t.languages[lang].dir,
      };
      put("pages/atlas." + lang + ".json", {
        data: {
          canonical: atlas,
          lang,
          slug,
          rows,
          ui,
          quiz: {
            profiles: [{ title: { zh: info.heading, en: info.heading } }],
          },
        },
        alternates: pages[atlas].alternates,
        metaTitle: info.title,
        description: info.description,
      });
    }
    const data = {
      guide:
        (atlas && pages[atlas]
          ? atlas
          : links.find((x) => x.kind === "legacy")?.href) ?? null,
      recommendations: Object.keys(states).filter(
        (h) =>
          t.eligible(h, states, blocked) &&
          h.startsWith("https://fermatmind.com/" + lang + "/tests/") &&
          /^\/[^/]+\/tests\/(explore\/)?[a-z0-9-]+$/.test(new URL(h).pathname),
      ),
      shareTarget: t.shareUrl(lang, slug),

      slug,
      lang,
      canonical,
      version,
      code,
      kind,
      source: { formCode: source.formCode },
      take: false,
      catalog,
    };
    put("pages/" + bundle + "." + lang + ".json", {
      data,
      alternates,
      ...t.mentalMeta(lang),
      ad,
    });
  }
}
put("support.json", support);
put("routes.json", routes);
put("atlases.json", atlases);
const paths = Object.keys({ ...routes, ...atlases });
if (
  paths.length !== publicUrls.length ||
  paths.some((path) => !publicUrls.includes("https://fermatmind.com" + path))
)
  throw Error("Public route mismatch");
put("public-urls.json", publicUrls);
const framework = resolve(dir, "framework.tsx");
const opts = {
  plugins: [
    {
      name: "local-session",
      setup(b) {
        b.onResolve({ filter: /QuestionnaireTakeSession$/ }, () => ({
          path: framework,
        }));
      },
    },
  ],
  bundle: true,
  jsx: "automatic",
  define: { "process.env": "{}", "process.env.NODE_ENV": '"production"' },
  alias: {
    "next/image": framework,
    "next/link": resolve(dir, "guide-link.tsx"),
    "next/navigation": framework,
    "@/lib/analytics": framework,
    "@/lib/entertainment/activity": framework,
  },
  metafile: true,
};
function columnPlugin(lang) {
  return {
    name: "mental-catalog",
    setup(b) {
      b.onLoad({ filter: /mental122[\\/]catalog\.json$/ }, () =>
        lang
          ? { loader: "json", contents: JSON.stringify(catalogues[lang]) }
          : {
              loader: "js",
              contents:
                'export default JSON.parse(document.getElementById("props").textContent).catalog;',
            },
      );
    },
  };
}
for (const [name, file] of Object.entries({
  ...entries,
  ...(Object.keys(atlases).length
    ? { atlas: "components/entertainment/landing/products/atlas.tsx" }
    : {}),
})) {
  for (const lang of ["mental", "atlas"].includes(name)
    ? Object.keys(catalogues)
    : [null]) {
    const key = lang ? name + "." + lang : name;
    await build({
      ...opts,
      alias: { ...opts.alias, "next/link": resolve(dir, "guide-link.tsx") },
      plugins: [...opts.plugins, columnPlugin(lang)],
      entryPoints: { [key]: file },
      platform: "node",
      format: "cjs",
      external: ["react", "react-dom", "react/*", "react-dom/*"],
      outdir: out + "/ssr",
      outExtension: { ".js": ".cjs" },
    });
  }
}
const client = await build({
  ...opts,
  plugins: [...opts.plugins, columnPlugin(null)],
  entryPoints: { ...entries, boot: dir + "/boot.tsx" },
  platform: "browser",
  format: "esm",
  splitting: true,
  chunkNames: "chunks/[hash]",
  minifySyntax: true,
  minifyWhitespace: true,
  outdir: out + "/assets",
});
put("client.json", client.metafile);
console.log(
  Object.keys(routes).length,
  "routes",
  Object.keys(entries).length,
  "SSR products",
);
