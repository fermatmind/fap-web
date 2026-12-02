import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, extname, relative, resolve } from "node:path";
import ts from "typescript";

const root = process.cwd();
const extensions = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts", ".cts"];
const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard", "--"], { maxBuffer: 16 * 1024 * 1024 })
  .toString().split("\0").filter(file => extensions.includes(extname(file)) && !/\.d\.[cm]?ts$/.test(file) && existsSync(file));
const paths = new Set(files);
const sources = new Map(files.map(file => [file, ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true)]));
const directive = (source, value) => {
  for (const statement of source.statements) {
    if (!ts.isExpressionStatement(statement) || !ts.isStringLiteral(statement.expression)) break;
    if (statement.expression.text === value) return true;
  }
  return false;
};

function runtimeDependency(node) {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
    if (node.isTypeOnly || node.importClause?.isTypeOnly) return;
    const bindings = node.importClause?.namedBindings ?? node.exportClause;
    if (!node.importClause?.name && bindings?.elements?.length && bindings.elements.every(binding => binding.isTypeOnly)) return;
    return node.moduleSpecifier?.text;
  }
  if (ts.isCallExpression(node) && (node.expression.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(node.expression) && node.expression.text === "require"))) {
    const [argument] = node.arguments;
    if (argument && ts.isStringLiteralLike(argument)) return argument.text;
  }
}

function localModule(file, request) {
  if (request.startsWith("@/")) request = resolve(root, request.slice(2));
  else if (request.startsWith(".")) request = resolve(root, dirname(file), request);
  else return;
  const base = relative(root, request);
  return [base, ...extensions.map(ext => base + ext), ...extensions.map(ext => base + "/index" + ext)].find(candidate => paths.has(candidate));
}

const client = new Set();
function visit(file) {
  if (client.has(file)) return;
  const source = sources.get(file);
  if (directive(source, "use server") || source.statements.some(node => ts.isImportDeclaration(node) && node.moduleSpecifier.text === "server-only")) return;
  client.add(file);
  function dependencies(node) {
    const request = runtimeDependency(node);
    const target = request && localModule(file, request);
    if (target) visit(target);
    ts.forEachChild(node, dependencies);
  }
  dependencies(source);
}

for (const [file, source] of sources) {
  if (file.startsWith("public/") || /^instrumentation-client\.[cm]?[jt]s$/.test(file) ||
    (!/^tests?\//.test(file) && directive(source, "use client"))) visit(file);
}

const methods = new Set(["at", "toSorted", "toReversed", "toSpliced", "with", "findLast", "findLastIndex", "intersection", "difference", "symmetricDifference", "isSubsetOf", "isSupersetOf", "isDisjointFrom"]);
const statics = new Map([
  ["Map", new Set(["groupBy"])], ["Object", new Set(["groupBy", "hasOwn"])],
  ["Promise", new Set(["withResolvers"])], ["URL", new Set(["canParse"])],
  ["AbortSignal", new Set(["timeout", "any"])],
]);
const hits = [];
for (const file of client) {
  const source = sources.get(file);
  const note = (node, api) => {
    const start = node.getStart(source);
    const position = source.getLineAndCharacterOfPosition(start);
    hits.push({ file, api, start, end: node.getEnd(), line: position.line + 1, column: position.character + 1 });
  };
  function scan(node) {
    if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node)) {
      const property = node.name?.text ?? (node.argumentExpression && ts.isStringLiteralLike(node.argumentExpression) ? node.argumentExpression.text : "");
      const receiver = node.expression.getText(source).replace(/^(?:globalThis|window|self)\./, "");
      // Zod also calls its schema combinator union(). It is independent of native Set.union.
      const called = ts.isCallExpression(node.parent) && node.parent.expression === node;
      const zodUnion = property === "union" && /^z(?:\.|$)/.test(receiver);
      if (statics.get(receiver)?.has(property)) note(node, receiver + "." + property);
      else if (property === "randomUUID" && file !== "lib/browser/compat.ts") note(node, "crypto.randomUUID");
      else if ((called || receiver.endsWith(".prototype")) && (methods.has(property) || (property === "union" && !zodUnion))) note(node, "." + property);
    } else if (ts.isIdentifier(node) && node.text === "structuredClone") {
      if (!ts.isPropertyAccessExpression(node.parent) || node.parent.name === node) note(node, "structuredClone");
    } else if (ts.isRegularExpressionLiteral(node) && /\/[a-z]*v[a-z]*$/.test(node.text)) note(node, "RegExp v");
    else if ((ts.isCallExpression(node) || ts.isNewExpression(node)) && /^(?:(?:globalThis|window|self)\.)?RegExp$/.test(node.expression.getText(source))) {
      const flags = node.arguments?.[1];
      if (flags && ts.isStringLiteralLike(flags) && flags.text.includes("v")) note(node, "RegExp v");
    }
    ts.forEachChild(node, scan);
  }
  scan(source);
}

hits.sort((a, b) => a.file.localeCompare(b.file) || a.start - b.start);
if (process.argv.includes("--audit")) {
  console.log(JSON.stringify({ clientFiles: client.size, hits }, null, 2));
} else if (hits.length) {
  for (const hit of hits) console.error(`${hit.file}:${hit.line}:${hit.column} Browser API above Chrome 100 / Safari 15.4: ${hit.api}`);
  process.exitCode = 1;
} else {
  console.log(`Browser API check passed (${client.size} first-party client modules).`);
}
