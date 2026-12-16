import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { build } from "esbuild";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const read = async (name) =>
  JSON.parse(await readFile("lib/career/" + name + ".json", "utf8"));
const dst = "public/ai-suite";
await mkdir(dst + "/job-briefs", { recursive: true });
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

const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const dir = "public/models/ai-suite";
async function weight(file) {
  const bytes = await readFile(dir + "/" + file);
  const notice = await readFile(dir + "/" + file.split("/")[0] + "/NOTICE.md", "utf8");
  if (!notice.includes(hash(bytes))) throw Error("Unverified model: " + file);
  return bytes;
}
const face = await weight("mediapipe/face_landmarker.task");
const age = await weight("age/age_googlenet.onnx");
// Lossless byte-plane transform. Restore the exact original protobuf before inference.
const planes = Buffer.alloc(age.length);
let offset = 0;
for (let lane = 0; lane < 4; lane++)
  for (let i = lane; i < age.length; i += 4) planes[offset++] = age[i];
const packed = gzipSync(planes, {level: 6});
const facePacked = gzipSync(face, {level: 6});
const files = new Map([["mediapipe/face.pack", facePacked], ["age/weights.pack", packed]]);
for (const [folder, [, names]] of Object.entries(roots)) {
  for (const name of names) {
    const file = folder + "/" + name.split("/").pop();
    files.set(file, await readFile(dir + "/" + file));
  }
}
const revision = hash(JSON.stringify(Array.from(files, ([file, data]) => [file, hash(data)])));
const root = "/models/ai-suite/v/" + revision;
for (const folder of Object.keys(roots)) await mkdir("public" + root + "/" + folder, {recursive:true});
for (const [file, data] of files) await writeFile("public" + root + "/" + file, data);
const manifest = {
  root,
  face: {size: face.length, hash: hash(face), packedSize: facePacked.length},
  age: {size: age.length, hash: hash(age), packedSize: packed.length},
};
await build({
  entryPoints: ["components/ai-suite/preview/vision.worker.ts"],
  bundle: true,
  format: "iife",
  minify: true,
  define: {VISION_ASSETS: JSON.stringify(manifest)},
  outfile: dst + "/vision.worker.js",
});
