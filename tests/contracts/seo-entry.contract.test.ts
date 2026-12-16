import { beforeEach, describe, expect, it, vi } from "vitest";
import { setAnalyticsConsent } from "@/lib/consent/store";
import { bindSeoLanding, cleanEditorialLink, finishSeoEntry, rememberSeoClick, seoEntryParams, seoStartMeta, withoutSeoContext } from "@/lib/tracking/seoEntry";

const source = "/en/articles/intro";
const path = "/en/tests/big-five-personality-test-ocean-model";
const query = new URLSearchParams({
  entry_surface: "article_detail_seo_cta", source_slug: "intro", source_page_type: "article_detail",
  target_action: "seo_cta_end_article", landing_path: source + "?email=private", content_id: "81",
  entrypoint: "seo_cta", token: "private", answer: "private",
});
function click(options: MouseEventInit = {}) {
  history.replaceState({}, "", source);
  rememberSeoClick(new MouseEvent("click", options), document.createElement("a"), path + "?" + query);
}
const read = (target = path) => seoEntryParams(target, new URLSearchParams("form=long"));

describe("SEO entry handoff", () => {
  beforeEach(() => {
    sessionStorage.clear();
    setAnalyticsConsent("granted");
    history.replaceState({}, "", path);
  });
  it("preserves function, fragment, incoming campaign and external links", () => {
    const href = path + "?entry_surface=test&form=abc&skin=iq-an&utm_source=x#faq";
    expect(withoutSeoContext(href)).toBe(path + "?form=abc&skin=iq-an&utm_source=x#faq");
    expect(withoutSeoContext("https://example.org" + href)).toBe("https://example.org" + href);
    expect(withoutSeoContext(path + "?category=play")).toBe(path + "?category=play");
  });
  it.each(["mbti-test","mbti-personality-test-16-personality-types","jung-test","jung-archetypes"])("keeps %s in a mixed page", slug => {
    const href = "/en/tests/" + slug + "?entry_surface=x";
    expect(cleanEditorialLink(source, href)).toBe(false);
    expect(withoutSeoContext(href)).toBe(href);
    expect(cleanEditorialLink(source, path)).toBe(true);
  });
  it.each(["/en/career/compare/x","/zh/tests/explore/history/results/a"])("leaves isolated %s alone", url => {
    expect(cleanEditorialLink(url, path)).toBe(false);
  });
  it("keeps safe source until success, only for this language and test", () => {
    click();
    expect(JSON.stringify(sessionStorage)).not.toContain("private");
    expect(read(path.replace("/en/", "/zh/")).has("entry_surface")).toBe(false);
    expect(read("/en/tests/another").has("entry_surface")).toBe(false);
    history.replaceState({}, "", path);
    bindSeoLanding();
    for (const target of [path, path + "/take", path + "/take"]) {
      expect(seoStartMeta(target, read(target))).toMatchObject({source_slug:"intro", content_id:"81",landing_path:source});
      expect(read(target).get("form")).toBe("long");
    }
    finishSeoEntry(path + "/take");
    expect(read().has("entry_surface")).toBe(false);
  });
  it("uses explicit legacy query ahead of saved context", () => {
    click();
    const legacy = new URLSearchParams("entry_surface=old");
    expect(seoEntryParams(path, legacy)).toBe(legacy);
    history.replaceState({}, "", path + "?" + query);
    bindSeoLanding();
    expect(read(path + "/take").get("source_slug")).toBe("intro");
  });
  it.each([{ctrlKey:true},{metaKey:true},{shiftKey:true},{button:1}])("no cross-tab promise %o", options => {
    click(options);
    expect(read().has("entry_surface")).toBe(false);
  });
  it("fails closed on expiry, denial and unavailable storage", () => {
    setAnalyticsConsent("denied");
    click();
    expect(sessionStorage.length).toBe(0);
    setAnalyticsConsent("granted");
    click();
    const now = vi.spyOn(Date,"now").mockReturnValue(Date.now()+901000);
    expect(read().has("entry_surface")).toBe(false);
    now.mockRestore();
    const get = vi.spyOn(Storage.prototype,"getItem").mockImplementation(() => { throw new Error("disabled"); });
    expect(read().get("form")).toBe("long");
    get.mockRestore();
  });
});

it("does not revive abandoned attribution after visiting another test", () => {
  setAnalyticsConsent("granted");
  click();
  history.replaceState({}, "", "/en/tests/other");
  bindSeoLanding();
  history.replaceState({}, "", path);
  expect(read().has("source_slug")).toBe(false);
});

it("limits the article click transport to public numeric content IDs", async () => {
  const { filterTrackingPayload } = await import("@/lib/tracking/events");
  const { publicContentId } = await import("@/lib/tracking/seoEntry");
  expect(publicContentId(source, "/en/tests/jung-test", 81)).toEqual({});
  expect(publicContentId("/en/career/compare/x", path, 81)).toEqual({});
  expect(filterTrackingPayload("article_to_test_click", {
    ...publicContentId(source, path, 81), cta_id: "end_article", target_test_slug: path.split("/").pop(),
  })).toEqual({ content_id: "81", cta_id: "end_article", target_test_slug: "big-five-personality-test-ocean-model" });
  expect(filterTrackingPayload("article_to_test_click", { content_id: "private" })).toEqual({});
});

it("distinguishes back/forward, an adjacent take and a new visit to the same URL", () => {
  sessionStorage.clear();
  setAnalyticsConsent("granted");
  const entries = [{ key: "article" }, { key: "landing" }, { key: "take" }, { key: "new" }];
  const nav = { currentEntry: { key: "landing", index: 1 }, entries: () => entries };
  vi.stubGlobal("navigation", nav);
  try {
    click();
    history.replaceState({}, "", path);
    bindSeoLanding();
    nav.currentEntry = { key: "new", index: 3 };
    expect(read().has("source_slug")).toBe(false);
    nav.currentEntry = { key: "landing", index: 1 };
    expect(read().get("source_slug")).toBe("intro");
    nav.currentEntry = { key: "take", index: 2 };
    expect(read(path + "/take").get("source_slug")).toBe("intro");
    finishSeoEntry(path + "/take");
    nav.currentEntry = { key: "landing", index: 1 };
    expect(read().has("source_slug")).toBe(false);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each(["en", "zh", "zh-TW"])("retains a historical %s job source only for its Holland destination", locale => {
  sessionStorage.clear();
  setAnalyticsConsent("granted");
  const slug = "holland-career-interest-test-riasec";
  const target = `/${locale}/tests/${slug}`;
  const landing = `/${locale}/career/jobs/woodworkers`;
  const legacy = new URLSearchParams({
    landing_path: landing, entry_surface: "career_job_detail", source_page_type: "career_job_detail",
    subject_key: "woodworkers", subject_kind: "job_slug", target_action: "start_riasec_test", test_slug: slug,
  });
  history.replaceState({}, "", target + "?" + legacy);
  bindSeoLanding();
  expect(read(target + "/take").get("landing_path")).toBe(landing);
  expect(read(target).has("subject_key")).toBe(false);
  expect(read(path).has("landing_path")).toBe(false);
  legacy.set("subject_key", "unrelated");
  expect(seoStartMeta(target, legacy)).toEqual({});
});
