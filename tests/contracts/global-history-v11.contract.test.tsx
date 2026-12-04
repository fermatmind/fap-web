import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GlobalHistoryAtlas } from "@/components/entertainment/GlobalHistoryAtlas";
import { POST } from "@/app/api/track/route";
import {
  captureHistoryReferral, classifyHistoryReferral, historyCoreTests, historyDestinationPath, historySeoConversionPayload, historySourcePath, rememberHistoryCta,
} from "@/lib/entertainment/global-history/ai-referrer";
import { historyAtlasDownloads, HISTORY_DATASET_IDENTIFIER, HISTORY_DATASET_LICENSE } from "@/lib/entertainment/global-history/config";
import { setAnalyticsConsent } from "@/lib/consent/store";
import { trackClientEvent, trackNetworkObservableFunnelEvent } from "@/lib/tracking/client";
import { trackHistoryCoreStart } from "@/lib/tracking/publicResultCta";
import { sanitizeAnalyticsTrackingUrl } from "@/lib/tracking/privacy";

vi.hoisted(() => vi.stubEnv("NEXT_PUBLIC_ANALYTICS_ENABLED", "true"));
vi.mock("@/lib/tracking/internalTraffic", () => ({
  shouldAllowBrowserAnalyticsRuntime: () => ({ allowed: true }),
}));
vi.mock("@/lib/tracking/serverRuntime", () => ({
  resolveTrackingRuntime: () => ({ origin: "https://api.fermatmind.com", token: "fixture-token" }),
}));

const originalLocation = window.location.pathname;
const source = "/zh-TW/tests/explore/global-history-quiz/results/wu-zetian";
const atlasPath = "/zh-TW/tests/explore/global-history-quiz/personality-atlas";

afterEach(() => {
  window.history.replaceState(null, "", originalLocation);
  window.sessionStorage.clear();
  window.localStorage.removeItem("fm_consent_v1");
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each([["zh", 115], ["zh-TW", 114], ["en", 130]] as const)(
  "emits two valid versioned Datasets with bounded disclosures for %s", (locale, coxLength) => {
    for (const atlas of ["personality-atlas", "cox-1926"] as const) {
      const doc = new DOMParser().parseFromString(renderToStaticMarkup(
        <GlobalHistoryAtlas locale={locale} atlas={atlas} query={{}} />,
      ), "text/html");
      const graph = JSON.parse(doc.querySelector("#history-atlas-data")!.textContent!)["@graph"];
      expect(graph.map((node: Record<string, unknown>) => node["@type"])).toEqual(["ItemList", "Dataset"]);
      const dataset = graph[1];
      expect(dataset.description.length).toBeGreaterThanOrEqual(50);
      expect(dataset.description.length).toBeLessThanOrEqual(5000);
      expect(dataset).toMatchObject({
        creator: { "@type": "Organization", name: "FermatMind" },
        identifier: HISTORY_DATASET_IDENTIFIER,
        license: HISTORY_DATASET_LICENSE,
        distribution: ["csv", "json"].map(extension => ({
          "@type": "DataDownload",
          contentUrl: expect.stringContaining(`${historyAtlasDownloads[atlas]}.${extension}`),
        })),
      });
      expect(doc.querySelector(`a[href="${HISTORY_DATASET_IDENTIFIER}"]`)?.textContent).toContain("24574554");
      expect(doc.querySelectorAll("a[download]")).toHaveLength(2);
      expect(doc.querySelector(`a[href="/${locale}/tests/explore/global-history-quiz/${atlas === "cox-1926" ? "personality-atlas" : "cox-1926"}"]`)).not.toBeNull();
      if (atlas === "cox-1926") {
        expect(dataset.description.length).toBe(coxLength);
        expect(doc.body.textContent).toMatch(/282.+19/);
        expect(doc.body.textContent).toMatch(/11 人列名但未[評评]分|Eleven additional people/);
      } else {
        expect(doc.querySelector("[data-history-europe-share]")?.textContent).toMatch(/302\/488.*61\.9%/);
        expect(doc.body.textContent).toMatch(/378.*77\.5%/);
      }
    }
  },
);

it.each([
  ["doubao.com", "doubao"], ["perplexity.ai", "perplexity"], ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"], ["gemini.google.com", "gemini"], ["deepseek.com", "deepseek"],
  ["yuanbao.tencent.com", "yuanbao"], ["zenodo.org", "zenodo"], ["github.com", "github"],
  ["kaggle.com", "kaggle"], ["huggingface.co", "huggingface"], ["tianchi.aliyun.com", "tianchi"],
  ["explore.openaire.eu", "openaire"], ["chatgpt.com.example.org", "other_external"],
])("maps %s to a bounded referral group", (host, group) => {
  expect(classifyHistoryReferral(`https://${host}/private?q=person%40example.com`, window.location.origin)).toBe(group);
});

it("classifies absent, internal and malformed referrers, and retains arrival group for internal navigation", () => {
  const origin = window.location.origin;
  expect(classifyHistoryReferral("", origin)).toBe("direct");
  expect(classifyHistoryReferral(`${origin}/another-page`, origin)).toBe("unknown");
  expect(classifyHistoryReferral("https://chatgpt.com@other.example/", origin)).toBe("unknown");
  expect(classifyHistoryReferral("file://chatgpt.com/private", origin)).toBe("unknown");
  expect(captureHistoryReferral("https://zenodo.org/records/123", origin)).toBe("zenodo");
  expect(captureHistoryReferral(origin + source, origin)).toBe("zenodo");
});

it("preserves only the public figure slug in URL sanitation", () => {
  expect(sanitizeAnalyticsTrackingUrl(source)).toBe(source);
  expect(sanitizeAnalyticsTrackingUrl(`https://fermatmind.com${source}`)).toBe(`https://fermatmind.com${source}`);
  expect(sanitizeAnalyticsTrackingUrl(source.replace("wu-zetian", "private/token"))).toContain("/redacted");
  expect(sanitizeAnalyticsTrackingUrl(`https://elsewhere.example${source}`)).toContain("/redacted");
  expect(sanitizeAnalyticsTrackingUrl("/zh-TW/results/private-data")).toBe("private_route:result");
});

it.each(historyCoreTests)("carries $key CTA provenance through a real-start event and sends it once", async ({ path, key }) => {
  const destination = `/zh-TW${path}`;
  const take = key === "career" ? "/zh/career/assessment/take" : `${destination}/take`;
  const browserFetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", browserFetch);
  window.history.replaceState(null, "", source);
  expect(historySourcePath(source)).toBe(true);
  expect(historyDestinationPath(destination)).toBe(true);
  expect(historySeoConversionPayload("article_to_test_click", source, { source_path: source, destination_path: destination, referral_source: "chatgpt" })).toBeDefined();
  rememberHistoryCta(source, destination, "chatgpt");
  grantConsent();
  await trackClientEvent({
    eventName: "article_to_test_click",
    path: source,
    anonymousId: "private-anon",
    payload: { referral_source: "chatgpt", source_path: source, destination_path: destination, attempt_id: "private-id" },
  });
  window.history.replaceState(null, "", take);
  if (key === "career") {
    trackHistoryCoreStart();
    trackHistoryCoreStart();
  } else {
    await trackNetworkObservableFunnelEvent({ eventName: "start_attempt", path: take, anonymousId: "private-anon" });
  }
  const payloads = browserFetch.mock.calls.map(([, init]) => JSON.parse(init.body));
  expect(payloads).toHaveLength(2);
  for (const item of payloads) {
    expect(item.payload).toMatchObject({ source_path: source, destination_path: destination, referral_source: "chatgpt", locale: "zh-TW" });
    expect(JSON.stringify(item)).not.toMatch(/private-anon|private-id|session_id|attempt_id/);
  }
  expect(payloads.map(({ eventName }) => eventName)).toEqual(["article_to_test_click", "start_test"]);
  expect(window.sessionStorage.getItem("fm_history_assessment_cta_v1")).toBeNull();
});

function grantConsent() {
  setAnalyticsConsent("granted");
}

it("does not send denied-consent starts or misattribute a different take route", async () => {
  const browserFetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", browserFetch);
  setAnalyticsConsent("denied");
  rememberHistoryCta(source, `/zh-TW${historyCoreTests[0].path}`, "zenodo");
  const path = `/zh-TW${historyCoreTests[1].path}/take`;
  window.history.replaceState(null, "", path);
  await trackNetworkObservableFunnelEvent({ eventName: "start_attempt", path, anonymousId: "" });
  expect(browserFetch).not.toHaveBeenCalled();
  grantConsent();
  await trackNetworkObservableFunnelEvent({ eventName: "start_attempt", path, anonymousId: "" });
  expect(browserFetch.mock.calls.map(([, init]) => JSON.parse(init.body).payload))
    .not.toContainEqual(expect.objectContaining({ referral_source: "zenodo" }));
});

it("forwards validated paths only to the native SEO endpoint without raw identifiers", async () => {
  const forward = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", forward);
  const destination = `/zh-TW${historyCoreTests[1].path}`;
  const response = await POST(new NextRequest("https://fermatmind.com/api/track", {
    method: "POST",
    headers: { referer: "https://chatgpt.com/?private=person@example.com", "x-forwarded-for": "192.0.2.1" },
    body: JSON.stringify({
      eventName: "article_to_test_click", path: atlasPath, anonymousId: "private-anon",
      payload: { source_path: atlasPath, destination_path: destination, referral_source: "chatgpt", session_id: "private-session" },
    }),
  }));
  expect(response.status).toBe(200);
  expect(forward).toHaveBeenCalledTimes(1);
  const [url, init] = forward.mock.calls[0];
  expect(url).toBe("https://api.fermatmind.com/api/v0.5/seo/attribution/events");
  expect(init.headers).not.toHaveProperty("X-FermatMind-IP-Day-Hash");
  expect(JSON.parse(init.body)).toMatchObject({ anonymousId: "", payload: {
    source_path: atlasPath, destination_path: destination, referral_source: "chatgpt", lang: "zh-TW",
  } });
  expect(init.body).not.toMatch(/private-session|private-anon|192\.0\.2\.1|person@example.com/);
});


it("collects the bounded Taiwan referral from pageview to completing the history quiz", async () => {
  const browserFetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", browserFetch);
  grantConsent();
  window.history.replaceState(null, "", source);
  const referrer = vi.spyOn(document, "referrer", "get").mockReturnValue("https://chat.openai.com/search?q=private");
  await trackClientEvent({ eventName: "landing_pv", path: source, anonymousId: "private" });

  const landing = "/zh-TW/tests/explore/global-history-quiz";
  const path = `${landing}/take`;
  window.history.replaceState(null, "", path);
  referrer.mockReturnValue(window.location.origin + landing);
  for (const eventName of ["start_test", "complete_test"]) {
    await trackClientEvent({ eventName, path, anonymousId: "private", payload: { answers: [0, 2] } });
  }

  const payloads = browserFetch.mock.calls.map(([, init]) => JSON.parse(init.body));
  expect(payloads.map(({ eventName }) => eventName)).toEqual(["landing_pv", "start_test", "complete_test"]);
  expect(payloads.map(({ payload }) => payload.source_path)).toEqual([source, landing, landing]);
  for (const item of payloads) {
    expect(item.payload).toMatchObject({ lang: "zh-TW", referral_source: "chatgpt" });
    expect(JSON.stringify(item)).not.toMatch(/private|answers|chat.openai.com/);
  }
});

it("rejects a supplied referral extension that points at a private or noncanonical destination", async () => {
  const forward = vi.fn();
  vi.stubGlobal("fetch", forward);
  const response = await POST(new NextRequest("https://fermatmind.com/api/track", {
    method: "POST",
    body: JSON.stringify({
      eventName: "article_to_test_click", path: source,
      payload: { source_path: source, destination_path: "/zh-TW/results/private", referral_source: "chatgpt" },
    }),
  }));
  expect(response.status).toBe(400);
  expect(forward).not.toHaveBeenCalled();
});


it("retains the existing organic search engine dimension without forwarding a search referrer", async () => {
  const browserFetch = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", browserFetch);
  grantConsent();
  window.history.replaceState(null, "", source);
  vi.spyOn(document, "referrer", "get").mockReturnValue("https://www.google.com/search?q=private");
  await trackClientEvent({ eventName: "landing_pv", path: source, anonymousId: "private" });
  const body = browserFetch.mock.calls[0][1].body;
  expect(JSON.parse(body).payload).toMatchObject({ source_engine: "google", referral_source: "other_external" });
  expect(body).not.toMatch(/https:\/\/www.google.com|private/);
});
