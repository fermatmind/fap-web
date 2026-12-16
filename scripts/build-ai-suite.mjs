import { createHash } from "node:crypto";
import { build } from "esbuild";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const read = async (name) =>
  JSON.parse(await readFile("lib/career/" + name + ".json", "utf8"));
const dst = "public/ai-suite";
await mkdir(dst + "/job-briefs", { recursive: true });
await build({
  entryPoints: ["components/ai-suite/preview/vision.worker.ts"],
  bundle: true,
  format: "iife",
  minify: true,
  outfile: dst + "/vision.worker.js",
});
// Only the legacy directory descriptions used by the existing lookup, never questionnaire answers.
const { careers } = await read("interestRelease");
const tw = await read("interestRelease.zh-TW");
for (const lang of ["en", "zh", "zh-TW"]) {
  const data = Object.fromEntries(
    Object.entries(careers).map(([key, v]) => [
      key,
      (lang === "zh-TW" ? tw[key] : v.copy[lang]).summary,
    ]),
  );
  await writeFile(dst + "/job-briefs/" + lang + ".json", JSON.stringify(data));
}
// Ship only the browser backends used by this worker, not the entire distributions.
const roots = {
  mediapipe: [
    "@mediapipe/tasks-vision",
    [
      "vision_bundle.mjs",
      "wasm/vision_wasm_internal.js",
      "wasm/vision_wasm_internal.wasm",
      "wasm/vision_wasm_nosimd_internal.js",
      "wasm/vision_wasm_nosimd_internal.wasm",
    ],
  ],
  age: [
    "onnxruntime-web/dist",
    [
      "ort.wasm.min.mjs",
      "ort-wasm-simd-threaded.mjs",
      "ort-wasm-simd-threaded.wasm",
    ],
  ],
};
for (const [folder, [module, files]] of Object.entries(roots)) {
  const path = "public/models/ai-suite/" + folder;
  const notice = await readFile(path + "/NOTICE.md", "utf8");
  for (const file of files) {
    const bytes = await readFile("node_modules/" + module + "/" + file);
    const name = file.split("/").pop();
    if (!notice.includes(createHash("sha256").update(bytes).digest("hex")))
      throw Error("Unverified runtime " + file);
    await writeFile(path + "/" + name, bytes);
  }
}
