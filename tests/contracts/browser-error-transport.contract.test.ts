import { afterEach, expect, it, vi } from "vitest";
import { reportBrowserError } from "@/lib/observability/browserErrorReport";

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

it("queues a Beacon for public URLs and uses no-referrer fetch for a private URL", () => {
  const beacon = vi.fn(() => true);
  const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
  vi.stubGlobal("navigator", { userAgent: "WebView QA", sendBeacon: beacon });
  vi.stubGlobal("fetch", fetch);
  const error = new TypeError("Map.groupBy is not a function");
  window.history.replaceState(null, "", "/?theme=light");
  reportBrowserError(error, "global");
  expect(beacon).toHaveBeenCalledWith("/client-error", expect.objectContaining({ type: "application/json" }));
  expect(fetch).not.toHaveBeenCalled();

  window.history.replaceState(null, "", "/zh/result/private-record?token=private-token");
  reportBrowserError(error, "tests");
  expect(beacon).toHaveBeenCalledTimes(1);
  expect(fetch).toHaveBeenCalledWith("/client-error", expect.objectContaining({ referrerPolicy: "no-referrer", keepalive: true }));
  const payload = fetch.mock.calls[0][1].body;
  expect(payload).not.toContain("private-record");
  expect(payload).not.toContain("private-token");
  expect(JSON.parse(payload)).toMatchObject({ surface: "tests", name: "TypeError", message: "TypeError: groupBy" });
});

it("uses fetch when Beacon rejects the report", () => {
  const fetch = vi.fn().mockResolvedValue(new Response());
  vi.stubGlobal("navigator", { userAgent: "WebView QA", sendBeacon: () => { throw new DOMException("Blocked", "SecurityError"); } });
  vi.stubGlobal("fetch", fetch);
  expect(() => reportBrowserError(new Error("temporary"), "global")).not.toThrow();
  expect(fetch).toHaveBeenCalledOnce();
});
