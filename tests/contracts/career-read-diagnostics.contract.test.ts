// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { sampleCareerRead } from "@/lib/career/api/readDiagnostics";

const end = Date.parse("2026-12-20T02:09:00Z");
const ok = { attempt: 1, phase: "complete" as const, elapsedMs: 80, headersMs: 60,
  bodyMs: 15, jsonMs: 5, status: 200, timedOut: false };
const timeout = { ...ok, phase: "body" as const, elapsedMs: 12002, bodyMs: null, jsonMs: null, timedOut: true };
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(end - 120000);
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("__NEXT_PRIVATE_STANDALONE_CONFIG", "{}");
});
afterEach(() => {
  Reflect.deleteProperty(globalThis, "__fmCareerReadBudget");
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it("restricts sampling by outcome and never includes transport identifiers", () => {
  const log = vi.spyOn(console, "info").mockImplementation(() => {});
  expect(sampleCareerRead("4000")).toBeUndefined();
  const slowOnly = sampleCareerRead("3fff-private")!;
  slowOnly(ok);
  expect(log).not.toHaveBeenCalled();
  const extra = { ...timeout, serverTiming: "private", url: "private", requestId: "private" };
  slowOnly(extra);
  sampleCareerRead("0000")!(ok);
  expect(log).toHaveBeenCalledTimes(2);
  expect(JSON.stringify(log.mock.calls)).not.toContain("private");
  expect(JSON.parse(log.mock.calls[0][0])).toMatchObject({ ...timeout, group: "slow" });
  expect(JSON.parse(log.mock.calls[1][0])).toMatchObject({ ...ok, group: "normal" });
});

it("reserves separate budgets per minute and expires even during a read", () => {
  const log = vi.spyOn(console, "info").mockImplementation(() => {});
  for (let i = 0; i < 32; i++) {
    sampleCareerRead("0000")!(ok);
    sampleCareerRead("0000")!(timeout);
  }
  expect(log).toHaveBeenCalledTimes(12);
  vi.setSystemTime(end - 1);
  const pending = sampleCareerRead("0000")!;
  pending(timeout);
  expect(log).toHaveBeenCalledTimes(13);
  vi.setSystemTime(end);
  pending(timeout);
  expect(sampleCareerRead("0000")).toBeUndefined();
  expect(log).toHaveBeenCalledTimes(13);
});

it("fails open on logging failures and skips non-standalone execution", () => {
  vi.spyOn(console, "info").mockImplementation(() => { throw new Error("log unavailable"); });
  expect(() => sampleCareerRead("0000")!(timeout)).not.toThrow();
  vi.stubEnv("__NEXT_PRIVATE_STANDALONE_CONFIG", undefined);
  expect(sampleCareerRead("0000")).toBeUndefined();
});

it("keeps early resets silent and does not attribute first-attempt loop time to retries", () => {
  const log = vi.spyOn(console, "info").mockImplementation(() => {});
  const record = sampleCareerRead("0000")!;
  record({ ...ok, elapsedMs: 1000, phase: "headers", headersMs: null, status: null });
  expect(log).not.toHaveBeenCalled();
  record({ ...timeout, attempt: 2 });
  expect(JSON.parse(log.mock.calls[0][0])).toMatchObject({ attempt: 2, loopBusyPct: null });
});
