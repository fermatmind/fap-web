import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import { register } from "../../instrumentation";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

function standalone() {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  vi.stubEnv("__NEXT_PRIVATE_STANDALONE_CONFIG", "{}");
  const patchFetch = vi.fn();
  const loadComponents = vi.fn(async () => ({ ComponentMod: { patchFetch } }));
  const runtimeRequire = vi.fn(() => ({ loadComponents }));
  vi.spyOn(process, "getBuiltinModule").mockReturnValue({ createRequire: () => runtimeRequire });
  return { loadComponents, patchFetch, runtimeRequire };
}

it("replaces eager loading with exactly two module loads per standalone startup", async () => {
  expect(readFileSync("next.config.mjs", "utf8")).toContain("preloadEntriesOnStart: false");
  const { loadComponents, patchFetch, runtimeRequire } = standalone();
  const fetch = vi.spyOn(globalThis, "fetch");
  await register();
  expect(runtimeRequire).toHaveBeenCalledWith("next/dist/server/load-components");
  expect(loadComponents.mock.calls).toEqual([
    [expect.objectContaining({ isAppPath: true, page: "/(localized)/[locale]/career/jobs/[slug]/page" })],
    [expect.objectContaining({ isAppPath: true, page: "/(localized)/[locale]/tests/[slug]/page" })],
  ]);
  expect(patchFetch).toHaveBeenCalledTimes(2);
  expect(fetch).not.toHaveBeenCalled();
});

it("skips edge and non-standalone runtimes", async () => {
  const { runtimeRequire } = standalone();
  vi.stubEnv("NEXT_RUNTIME", "edge");
  await register();
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  vi.stubEnv("__NEXT_PRIVATE_STANDALONE_CONFIG", undefined);
  await register();
  expect(runtimeRequire).not.toHaveBeenCalled();
});

it("falls back to on-demand loading without exposing error details", async () => {
  const { loadComponents } = standalone();
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  loadComponents.mockRejectedValueOnce(new Error("private detail"));
  await expect(register()).resolves.toBeUndefined();
  expect(warn).toHaveBeenCalledWith("[startup] selected routes unavailable, using on-demand loading");
});
