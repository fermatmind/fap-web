// @vitest-environment node

import { createHmac } from "node:crypto";
import { appendFile, copyFile, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { refresh } from "../../scripts/ops/site-traffic-worker.mjs";
import { isPublicPageRequest, readSiteTraffic } from "./fixtures/trafficLegacy";
import * as trackingRuntime from "@/lib/tracking/serverRuntime";
import * as siteTraffic from "@/lib/tracking/siteTrafficSnapshot";
import { GET } from "@/app/api/internal/site-traffic/route";

const agent = "Mozilla/5.0 Chrome/130.0";
const now = Date.parse("2026-11-27T01:00:00+08:00");

function log(time: string, path: string, ip = "192.0.2.1", status = 200, browser?: string) {
  const browserField = browser === undefined ? "" : ` "${browser}"`;
  return `${ip} - - [26/Nov/2026:${time} +0000] "GET ${path} HTTP/2.0" ${status} 100 "-" "${agent}" "-"${browserField}\n`;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

it("counts real ingress requests and deduplicates the remote address across a Beijing-day rotation", async () => {
  const dir = await mkdtemp(join(tmpdir(), "site-traffic-test-"));
  const file = join(dir, "access.log");
  try {
    await writeFile(file, log("16:20:00", "/zh/tests/example/take", "192.0.2.1", 304)
      + log("16:30:00", "/en") + log("16:45:00", "/zh", "192.0.2.2", 503)
      + log("16:49:00", "/zh", "192.0.2.2") + log("17:30:00", "/zh", "192.0.2.3"));
    await writeFile(file + ".1", log("15:59:59", "/zh", "192.0.2.4") + log("16:10:00", "/zh"));
    await expect(readSiteTraffic(file, now)).resolves.toEqual({
      date: "2026-11-27", through: now / 1000, pageRequests: 4, uniqueIps: 2,
      uniqueBrowsers: null, identifiedPageRequests: null,
    });
    await rm(file + ".1");
    await expect(readSiteTraffic(file, now)).rejects.toThrow();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

it("deduplicates Beijing-day browser digests across logs and IP changes while keeping coverage separate", async () => {
  const dir = await mkdtemp(join(tmpdir(), "site-traffic-uv-test-"));
  const file = join(dir, "access.log");
  const first = "2026-11-27_" + "A".repeat(27);
  const second = "2026-11-27_" + "B".repeat(27);
  const previousDay = "2026-11-26_" + "C".repeat(27);
  try {
    await writeFile(file, log("16:20:00", "/zh", "192.0.2.2", 200, first)
      + log("16:25:00", "/en", "192.0.2.2", 200, second)
      + log("16:30:00", "/zh", "192.0.2.2", 200, "-")
      + log("16:35:00", "/zh", "192.0.2.2", 200, previousDay)
      + log("16:40:00", "/zh/results/private", "192.0.2.2", 200, second));
    await writeFile(file + ".1", log("15:59:59", "/zh") + log("16:10:00", "/zh", "192.0.2.1", 200, first));
    await expect(readSiteTraffic(file, now)).resolves.toMatchObject({
      uniqueBrowsers: 2, identifiedPageRequests: 3, uniqueIps: 2, pageRequests: 5,
    });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

it("excludes private routes, known automated agents, resources and Next.js prefetch requests", () => {
  expect(isPublicPageRequest("/zh-TW/tests/example/take", agent)).toBe(true);
  for (const path of ["/zh/tests/example?_rsc=abc", "/zh/results/123", "/zh/foo%2fbar", "/en/icon.png", "/healthz", "/api/foo"]) {
    expect(isPublicPageRequest(path, agent)).toBe(false);
  }
  expect(isPublicPageRequest("/zh/tests/example", agent + " HeadlessChrome")).toBe(false);
});

it("rejects unsigned, expired and unrelated signatures before touching logs", async () => {
  const endpoint = "https://fermatmind.com/api/internal/site-traffic";
  vi.stubEnv("TRACK_INGEST_TOKEN", "site-traffic-test-secret");
  const timestamp = Math.floor(Date.now() / 1000) - 900;
  const signed = createHmac("sha256", "site-traffic-test-secret")
    .update(`fermatmind.site-traffic.v1:${timestamp}`).digest("hex");
  for (const headers of [
    {},
    { "x-fm-site-traffic-time": String(timestamp), "x-fm-site-traffic-signature": signed },
    { "x-fm-site-traffic-time": String(timestamp + 900), "x-fm-site-traffic-signature": signed },
  ]) {
    const response = await GET(new Request(endpoint, { headers: Object.entries(headers).filter((entry): entry is [string, string] => typeof entry[1] === "string") }));
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  }
});

it("uses the release-bound tracking credential and returns only the day's aggregate", async () => {
  const endpoint = "https://fermatmind.com/api/internal/site-traffic";
  const token = "test-release-tracking-secret";
  const timestamp = Math.floor(Date.now() / 1000);
  const snapshot = {
    date: "2026-11-27", through: timestamp, pageRequests: 125, uniqueIps: 100,
    uniqueBrowsers: 20, identifiedPageRequests: 40,
  };
  vi.stubEnv("TRACK_INGEST_TOKEN", "old-environment-only-secret");
  vi.spyOn(trackingRuntime, "resolveTrackingRuntime").mockReturnValue({ token });
  vi.spyOn(siteTraffic, "readTodaySiteTraffic").mockResolvedValue(snapshot);
  const signed = createHmac("sha256", token).update(`fermatmind.site-traffic.v1:${timestamp}`).digest("hex");
  const response = await GET(new Request(endpoint, { headers: {
    "x-fm-site-traffic-time": String(timestamp),
    "x-fm-site-traffic-signature": signed,
  } }));
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual(snapshot);
  vi.mocked(siteTraffic.readTodaySiteTraffic).mockRejectedValueOnce(new Error("stale"));
  const stale = await GET(new Request(endpoint, { headers: {
    "x-fm-site-traffic-time": String(timestamp),
    "x-fm-site-traffic-signature": signed,
  } }));
  expect(stale.status).toBe(503);
  expect(stale.headers.get("cache-control")).toBe("private, no-store");
});

it("matches the original scanner across rotations, partial writes, checkpoint loss and replay", async () => {
  const dir = await mkdtemp(join(tmpdir(), "traffic-incremental-"));
  const file = join(dir, "access.log");
  const path = join(dir, "snapshot.json");
  const first = "2026-11-27_" + "a".repeat(27);
  async function compare() {
    const expected = await readSiteTraffic(file, now);
    const actual = refresh(file, dir, now);
    expect(actual.snapshot).toEqual(expected);
    expect(await siteTraffic.readTodaySiteTraffic(path, now / 1000)).toEqual(expected);
    return actual;
  }
  try {
    await writeFile(file, log("15:59:59", "/") + log("16:00:02", "/en", "::ffff:192.0.2.1", 200, first));
    await compare();
    expect((await compare()).scanned).toBe(0);
    await rename(file, file + ".1");
    const extra = log("16:01:02", "/zh", "192.0.2.1", 304, first);
    await writeFile(file, extra);
    expect((await compare()).scanned).toBe(extra.length);
    await appendFile(file + ".1", log("16:02:00", "/zh-TW"));
    await appendFile(file, ["/zh/results/x", "/zh?a=1&_rsc=x", "/zh/icon.png", "/en", "/zh"].map(
      (target, i) => log("16:04:00", target, "2001:db8::1", i === 3 ? 503 : 200, "-"),
    ).join("") + log("16:05:00", "/").replace(agent, "Mozilla/5.0 TestBot"));
    const previous = await compare();
    await appendFile(file, extra.slice(0, 20));
    expect(refresh(file, dir, now).snapshot).toEqual(previous.snapshot);
    await appendFile(file, extra.slice(20));
    await compare();
    await rename(file + ".1", file + ".2");
    await copyFile(file, file + ".1");
    await writeFile(file, log("16:09:00", "/zh"));
    expect((await compare()).resumed).toBe(false);
    await writeFile(join(dir, "checkpoint.json"), "{");
    expect((await compare()).resumed).toBe(false);
    await expect(siteTraffic.readTodaySiteTraffic(path, now / 1000 + 181)).rejects.toThrow();
    await writeFile(path, JSON.stringify({ ...previous.snapshot, uniqueIps: 9000 }));
    await expect(siteTraffic.readTodaySiteTraffic(path, now / 1000)).rejects.toThrow();
    await writeFile(path, " ".repeat(2048));
    await expect(siteTraffic.readTodaySiteTraffic(path, now / 1000)).rejects.toThrow();
    await rm(file + ".2");
    expect(() => refresh(file, dir, now)).toThrow();
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

it("starts a fresh Shanghai day and drains the old descriptor after reopen", async () => {
  const dir = await mkdtemp(join(tmpdir(), "traffic-midnight-"));
  const file = join(dir, "access.log");
  try {
    await writeFile(file, log("15:59:58", "/").replace("26/Nov", "25/Nov") + log("15:59:59", "/zh").repeat(5000));
    expect(refresh(file, dir, now - 3601000).snapshot.pageRequests).toBe(5000);
    await appendFile(file, log("16:00:01", "/en"));
    await rename(file, file + ".1");
    await writeFile(file, "");
    const midnight = refresh(file, dir, now);
    expect(midnight.snapshot).toEqual(await readSiteTraffic(file, now));
    expect(midnight.scanned).toBeLessThan(131072);
    await appendFile(file, log("16:00:05", "/zh"));
    expect(refresh(file, dir, now).snapshot.pageRequests).toBe(2);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
