import { createRequire } from "node:module";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const req = createRequire(import.meta.url);
const vite = req.resolve("vitest");
export const { build } = createRequire(createRequire(vite).resolve("vite"))(
  "esbuild",
);
export const out = resolve(process.env.W || "work/ent-v11");
export const dir = "scripts/preview/entertainment";
export const read = (p) => readFileSync(p, "utf8");
export const json = (p) => JSON.parse(read(p));
export function put(p, data) {
  mkdirSync(resolve(out, p, ".."), { recursive: true });
  writeFileSync(resolve(out, p), JSON.stringify(data));
}
export async function tools() {
  mkdirSync(out, { recursive: true });
  await build({
    stdin: {
      contents: `
 export * from "./components/entertainment/landing/registry";
 export * from "./components/entertainment/landing/product";
 export {entertainmentAdPlacement} from "./lib/entertainment/adPlacement";
 export {isCookieBannerPath} from "./lib/consent/bannerPaths";
 export {mentalMeta,languages as mentalLanguages} from "./components/questionnaires/mental122/metadata";
 export {friendshipLandingCopy} from "./lib/friendship/landingCopy";
 export {selectQuestions,LENGTHS} from "./lib/friendship/core";
 `,
      resolveDir: process.cwd(),
    },
    bundle: true,
    platform: "node",
    outfile: out + "/tools.cjs",
  });
  return req(out + "/tools.cjs");
}
export function approved(t) {
  const source = json(process.env.ENT_INVENTORY);
  const inventory = t.register(source.tests);
  const lines = read(process.env.ENT_PRUNED)
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .slice(1);
  const blocked = new Set(
    lines
      .filter((line) => /^P[01],/.test(line))
      .map((line) => {
        const [group, url] = line.split(",");
        if (!/^P[01]$/.test(group) || !line.includes("noindex"))
          throw Error(line);
        return url;
      }),
  );
  if (blocked.size !== 1532) throw Error("Prune list mismatch");
  return { inventory, blocked };
}
