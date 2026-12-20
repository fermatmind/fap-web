import { NextRequest } from "next/server";
import { afterEach, expect, it, vi } from "vitest";
import { POST, toSeoAttributionIngestEnvelope } from "@/app/api/track/route";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it("omits all backend-forbidden identity fields even when already masked", () => {
  const identifiers = ["attempt_id", "attemptIdMasked", "target_attempt_id", "order_no",
    "orderNo", "orderNoMasked", "order_id", "transaction_id"];
  const envelope = toSeoAttributionIngestEnvelope({
    eventName: "complete_test", anonymousId: "", path: "/zh/tests/sample/take",
    timestamp: "2026-12-20T00:00:00Z",
    payload: { ...Object.fromEntries(identifiers.map(key => [key, "abc123...xyz9"])),
      locale: "zh", scale_code: "EQ", answered_count: 60 },
  });
  expect(envelope.payload).toEqual({ locale: "zh", scale_code: "EQ", answered_count: 60 });
});

it.each([202, 422, "transport"] as const)("sends one strict start event and respects native status %s", async status => {
  vi.stubEnv("TRACK_INGEST_TOKEN", "fixture");
  vi.stubEnv("TRACK_INGEST_API_ORIGIN", "https://api.fermatmind.com");
  for (const key of ["ANALYTICS_ENDPOINT", "MBTI_ATTRIBUTION_INGEST_ENDPOINT", "EDM_ENDPOINT"]) vi.stubEnv(key, "");
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const fetch = status === "transport"
    ? vi.fn().mockRejectedValue(new TypeError("private"))
    : vi.fn().mockResolvedValue(new Response("private", { status }));
  vi.stubGlobal("fetch", fetch);
  const result = await POST(new NextRequest("https://fermatmind.com/api/track", {
    method: "POST", body: JSON.stringify({ requestId: "fixture-event", eventName: "start_attempt",
      path: "/zh/tests/mbti-personality-test-16-personality-types/take",
      payload: { scale_code: "MBTI", form_code: "mbti_93", attemptIdMasked: "abc123...xyz9" } }),
  }));
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, request] = fetch.mock.calls[0];
  expect(url).toBe("https://api.fermatmind.com/api/v0.5/seo/attribution/events");
  expect(request.headers["X-Request-Id"]).toBe("fixture-event");
  expect(JSON.parse(request.body)).toMatchObject({ eventName: "start_test", payload: { form_code: "mbti_93" } });
  expect(request.body).not.toContain("abc123");
  expect(result.status).toBe(status === 202 ? 200 : 502);
  if (status !== 202) {
    expect(warn.mock.calls).toEqual([[JSON.stringify({ event: "track_forward_failed", target: "seo", status })]]);
  } else expect(warn).not.toHaveBeenCalled();
});
