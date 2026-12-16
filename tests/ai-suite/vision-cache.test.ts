import { expect, it, afterEach, vi } from "vitest";
import { gzipSync } from "node:zlib";
import { createHash, webcrypto } from "node:crypto";
import { Blob } from "node:buffer";
import { DecompressionStream, ReadableStream } from "node:stream/web";

const original = new Uint8Array([1, 4, 8, 12, 16, 21, 28, 33, 40]);
const packed = gzipSync(Buffer.from([1,16,40,4,21,8,28,12,33]));
const spec = { size:original.length, packedSize:packed.length, hash:createHash("sha256").update(original).digest("hex") };

afterEach(() => {vi.unstubAllGlobals(); vi.resetModules();});
async function setup() {
  vi.stubGlobal("VISION_ASSETS",{root:"/models/ai-suite/v/test",age:spec,face:spec});
  vi.stubGlobal("Blob", Blob);
  vi.stubGlobal("crypto",webcrypto);
  vi.stubGlobal("ReadableStream",ReadableStream);
  vi.stubGlobal("DecompressionStream", DecompressionStream);
  vi.stubGlobal("postMessage", vi.fn());
  const store = {match:vi.fn(),put:vi.fn().mockResolvedValue(undefined),delete:vi.fn().mockResolvedValue(true)};
  vi.stubGlobal("caches",{open:vi.fn().mockResolvedValue(store)});
  const fetcher = vi.fn(async ()=>new Response(packed));
  vi.stubGlobal("fetch", fetcher);
  const {ageWeights} = await import("../../components/ai-suite/preview/modelAssets");
  return {store,fetcher,ageWeights};
}

it("restores all byte planes and only persists the public, verified model",async()=>{
  const {store,fetcher,ageWeights}=await setup();
  expect(await ageWeights()).toEqual(original);
  const [key,body]=store.put.mock.calls[0];
  expect(key).toBe(self.location.origin+"/models/ai-suite/v/test/age/weights.pack");
  store.match.mockResolvedValue(body);
  expect(await ageWeights()).toEqual(original);
  expect(fetcher).toHaveBeenCalledTimes(1);
});
it("discards corrupt cache, tolerates storage failure and fails closed on hash drift",async()=>{
  const {store,fetcher,ageWeights}=await setup();
  store.match.mockResolvedValueOnce(new Response("broken"));
  store.put.mockRejectedValue(new Error("quota"));
  expect(await ageWeights()).toEqual(original);
  expect(store.delete).toHaveBeenCalledOnce();
  fetcher.mockImplementation(async()=>new Response(new Uint8Array(original.length)));
  await expect(ageWeights()).rejects.toThrow("MODEL_HASH");
  expect(store.put).toHaveBeenCalledOnce();
});
it("supports browsers without decompression or model storage",async()=>{
  const {store,fetcher,ageWeights}=await setup();
  vi.stubGlobal("DecompressionStream",undefined);
  fetcher.mockImplementation(async()=>new Response(original));
  expect(await ageWeights()).toEqual(original);
  expect(store.put).not.toHaveBeenCalled();
});
