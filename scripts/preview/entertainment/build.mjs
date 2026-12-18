// Run from fap-web. No dev server, production route or network requests.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const require = createRequire(import.meta.url);
const vite = createRequire(require.resolve("vitest")).resolve("vite");
const { build } = createRequire(vite)("esbuild");
const read = (p) => readFileSync(p, "utf8");
const json = (p) => JSON.parse(read(p));
const image = (p) =>
  "data:image/" +
  p.split(".").pop() +
  ";base64," +
  readFileSync("public" + p).toString("base64");
const source = read("components/questionnaires/mental122/Mental122.jsx");
// The existing page owns the copy. Read literal arrays without executing its client code.
const ts = require("typescript");
const tree = ts.createSourceFile(
  "Mental122.jsx",
  source,
  ts.ScriptTarget.Latest,
  true,
  ts.ScriptKind.JSX,
);
function tuples(name) {
  let rows;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(tree) === name) {
      let value = node.initializer;
      if (
        ts.isCallExpression(value) &&
        ts.isPropertyAccessExpression(value.expression)
      )
        value = value.expression.expression;
      if (!ts.isArrayLiteralExpression(value))
        throw Error("Unsupported source: " + name);
      rows = value.elements.map((row) => {
        if (!ts.isArrayLiteralExpression(row)) throw Error(name);
        return row.elements.map((v) => {
          if (ts.isStringLiteral(v)) return v.text;
          if (ts.isNumericLiteral(v)) return Number(v.text);
          throw Error("Expected literal in " + name);
        });
      });
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
  if (!rows?.length) throw Error("Missing array: " + name);
  return rows;
}
const faq = tuples("questions");
const bands = tuples("bands");
if (faq.length !== 8 || bands.length !== 5)
  throw Error("Check mental-age source");
const catalog = json("components/questionnaires/mental122/catalog.json");
const art = Object.fromEntries(
  [8, 30, 58, 122].map((i) => [i, image(catalog.art[i][0])]),
);
for (const p of json("lib/questionnaires/data/flower.json").profiles)
  art[p.id] = image("/images/quiz-portraits/flower-symbols/" + p.id + ".webp");
const tw = {};
for (const [key, slug] of [
  ["archetype", "flower"],
  ["likert", "difficult-person-test"],
]) {
  const units = json(
    "lib/i18n/zh-TW/" + key + "-questionnaires.generated.json",
  ).units;
  const prefix = "lib/questionnaires/data/" + slug + ".json/";
  tw[slug] = Object.fromEntries(
    Object.entries(units)
      .filter(([k]) => k.startsWith(prefix))
      .map(([k, v]) => [k.slice(prefix.length), v.text]),
  );
}
const fixtures = {
  gaps: tuples("gaps"),
  faq,
  bands,
  art,
  tw,
  logo: image("/brand/mark-20261013.png"),
};
const opts = {
  entryPoints: ["scripts/preview/entertainment/Preview.tsx"],
  bundle: true,
  minify: true,
  write: false,
  outfile: "preview.js",
  define: {
    "process.env.NODE_ENV": '"production"',
    PREVIEW: JSON.stringify(fixtures),
  },
};
const server = await build({
  ...opts,
  platform: "node",
  format: "cjs",
  external: ["react", "react-dom", "react-dom/*"],
});
const client = await build({ ...opts, platform: "browser" });
const output = (b, ext) => b.outputFiles.find((f) => f.path.endsWith(ext)).text;
const mod = { exports: {} };
const run = new Function("module", "exports", "require", output(server, ".js"));
run(mod, mod.exports, require);
const markup = require("react-dom/server").renderToString(
  require("react").createElement(mod.exports.Preview),
);
const html =
  '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>费马测试 · 娱乐模板预览</title><style>body{margin:0}' +
  output(client, ".css") +
  '</style><body><div id="app">' +
  markup +
  "</div><script>" +
  output(client, ".js").replace(/<\/script/gi, "<\\/script") +
  "</script></body></html>";
const path = resolve(process.argv[2] ?? "entertainment-preview.html");
writeFileSync(path, html);
console.log(path, html.length);
