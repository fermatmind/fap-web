import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { POST } from "@/app/client-error/route";
import { moduleImportFailure, reportBrowserError } from "@/lib/observability/browserErrorReport";

const logError = vi.hoisted(() => vi.fn());
vi.mock("@/lib/observability/logger", () => ({ logError }));

const origin = "https://fermatmind.com";
const release = "0123456789abcdef0123456789abcdef01234567";
const pii = "person@example.invalid";

beforeEach(() => logError.mockClear());

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  window.history.replaceState(null, "", "/");
});

it.each([
  [new Error("Failed to load chunk https://private.invalid/a?session=secret"), "NEXT_CHUNK_LOAD_FAILED"],
  [moduleImportFailure(new Error(pii)), "MODULE_IMPORT_FAILED"],
  [new Error("Minified React error #418; private context"), "REACT_MINIFIED"],
  [new TypeError("Map.groupBy is not a function"), "BROWSER_CAPABILITY"],
  [new Error(pii), "UNKNOWN"],
])("classifies browser errors before sending only fixed fields", (error, code) => {
  const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubEnv("NEXT_PUBLIC_RELEASE", release);
  vi.stubGlobal("navigator", { userAgent: "FermatMind-Compat-QA full-UA-private" });
  vi.stubGlobal("fetch", fetch);
  window.history.replaceState(null, "", "/zh/result/private-record?token=private-token");
  reportBrowserError(error, "content-module");
  expect(fetch).toHaveBeenCalledWith("/client-error", expect.objectContaining({
    keepalive: true, referrerPolicy: "no-referrer", credentials: "omit",
  }));
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
    error_code: code, build_sha: release, surface: "content-module", synthetic: true,
  });
});

function send(payload: unknown, userAgent = "full-UA-private") {
  return POST(new Request(`${origin}/client-error`, {
    method: "POST",
    headers: { host: "fermatmind.com", origin, "sec-fetch-site": "same-origin", "content-type": "application/json", "user-agent": userAgent },
    body: JSON.stringify(payload),
  }));
}

function loggedReport() {
  expect(logError).toHaveBeenCalledOnce();
  return JSON.parse(logError.mock.calls[0][0].slice("[client-error] ".length));
}

it.each([release, release.toUpperCase(), `${release}\n`, pii, undefined])("validates the reported build SHA", async (build_sha) => {
  const expectedBuild = build_sha === release ? release : null;
  const res = await send({
    error_code: "NEXT_CHUNK_LOAD_FAILED", build_sha, surface: pii,
    message: pii, userAgent: "full-UA-private", stack: pii, digest: pii, url: `${origin}/?session=secret`,
  });
  expect(res.status).toBe(204);
  expect(loggedReport()).toEqual({
    error_code: "NEXT_CHUNK_LOAD_FAILED", name: "NEXT_CHUNK_LOAD_FAILED",
    build_sha: expectedBuild, surface: "global", synthetic: false,
  });
});

it("accepts old clients with unknown builds and drops all original error details", async () => {
  const res = await send({
    name: "Error", message: "[redacted]", stack: pii, digest: pii,
    url: `${origin}/zh/result/private-record?token=private-token`, surface: "tests",
    userAgent: "FermatMind-QA full-UA-private",
  });
  expect(res.status).toBe(204);
  expect(loggedReport()).toEqual({
    error_code: "UNKNOWN", name: "UNKNOWN", build_sha: null, surface: "tests", synthetic: true,
  });
});

it("rejects an invalid enum without a valid legacy report", async () => {
  expect((await send({ error_code: pii, build_sha: release })).status).toBe(400);
  expect(logError).not.toHaveBeenCalled();
});

it("keeps the boundary usable when fetch is blocked", () => {
  const fetch = vi.fn().mockRejectedValue(new Error("Blocked"));
  vi.stubGlobal("fetch", fetch);
  expect(() => reportBrowserError(new Error("temporary"), "global")).not.toThrow();
  expect(fetch).toHaveBeenCalledOnce();
});
