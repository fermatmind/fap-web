import { afterEach, expect, it, vi } from "vitest";
import { clearFmToken, getFmToken, requestGuestToken } from "@/lib/auth/fmToken";
import { careerGuestHeaders } from "@/lib/commerce/guestOwnership";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  clearFmToken();
});

it("keeps an API-issued guest credential for this document when storage is denied", async () => {
  vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Storage unavailable", "SecurityError");
  });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ fm_token: "fm_webview_guest_test_123456" })));
  await expect(requestGuestToken()).resolves.toBe("fm_webview_guest_test_123456");
  expect(getFmToken()).toBe("fm_webview_guest_test_123456");
  clearFmToken();
  expect(getFmToken()).toBeNull();
});

it("uses temporary ownership only for assessment calls", () => {
  vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
    throw new DOMException("Storage unavailable", "SecurityError");
  });
  const headers = careerGuestHeaders(true, true);
  expect(headers["X-Career-Guest-Token"]).toMatch(/^[a-f0-9]{64}$/);
  expect(careerGuestHeaders(false, true)).toEqual(headers);
  expect(careerGuestHeaders()).toEqual({});
  expect(() => careerGuestHeaders(true)).toThrow("BROWSER_STORAGE_REQUIRED");
});
