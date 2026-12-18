import { afterEach, describe, it, expect, vi } from "vitest";
import {
  saveChoice,
  stageDeniedChoice,
  watchChoiceTraversal,
  takeChoice,
  hasInlineChoice,
} from "@/components/entertainment/landing/firstChoice";
const q = { id: "one", options: [{ id: "first" }, { id: "second" }] };
afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
  history.replaceState(null, "", "/");
});
describe("public first choice to private runner", () => {
  it.each(["zh", "zh-TW", "en"])(
    "continues exactly once in %s, without a public answer parameter",
    (lang) => {
      const slug = "flower",
        path = "/" + lang + "/tests/explore/" + slug + "/take";
      history.replaceState(null, "", path.slice(0, -5));
      expect(saveChoice(path, "1", q, "second")).toBe(true);
      expect(location.search + location.hash).toBe("");
      history.replaceState(null, "", path + "#continue");
      expect(takeChoice(slug, "1", q)).toBe("second");
      expect(location.hash).toBe("");
      history.replaceState(null, "", path + "#continue");
      expect(takeChoice(slug, "1", q)).toBeUndefined();
    },
  );
  it("isolates versions and does not consume other product routes", () => {
    const path = "/en/tests/explore/moon-phase/take";
    saveChoice(path, "1", q, "first");
    history.replaceState(null, "", path + "#continue");
    expect(takeChoice("flower", "1", q)).toBeUndefined();
    expect(takeChoice("moon-phase", "2", q)).toBeUndefined();
    expect(hasInlineChoice("iq-test")).toBe(false);
  });
  it("keeps one in-memory answer when storage is refused", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const path = "/zh/tests/explore/difficult-person-test/take";
    expect(saveChoice(path, "1", q, "first")).toBe(false);
    history.replaceState(null, "", path + "#continue");
    expect(takeChoice("difficult-person-test", "1", q)).toBe("first");
  });
});

describe("collection handoff across a document reload without storage", () => {
  const slug = "aesthetic-core-test";
  const path = "/zh/tests/explore/" + slug + "/take";
  function stage() {
    history.replaceState(null, "", path.slice(0, -5));
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(saveChoice(path, "v1", q, "second")).toBe(false);
    expect(stageDeniedChoice(path, "v1", q, "second")).toBe(true);
    expect(location.pathname + location.search + location.hash).toBe(path + "#continue");
  }
  it("consumes once, preserving unrelated history fields", () => {
    stage();
    history.replaceState({ ...history.state, other: 1 }, "");
    expect(takeChoice(slug, "v1", q)).toBe("second");
    expect(history.state).toEqual({ other: 1, entReload: path });
    expect(location.hash).toBe("");
    history.replaceState(history.state, "", path + "#continue");
    expect(takeChoice(slug, "v1", q)).toBeUndefined();
  });
  it.each([
    { path: "/other" }, { version: "old" }, { question: "two" },
    { index: -1 }, { index: 2 }, { index: 0.1 }, { expires: 0 },
    { expires: Number.MAX_SAFE_INTEGER },
  ])("discards invalid state %o", (change) => {
    stage();
    history.replaceState({ entFirst: { ...history.state.entFirst, ...change } }, "");
    expect(takeChoice(slug, "v1", q)).toBeUndefined();
    expect(history.state.entFirst).toBeUndefined();
    expect(location.hash).toBe("");
  });
  it("scopes traversal to marked entries and detaches the capture handler", () => {
    history.replaceState({}, "", path);
    expect(watchChoiceTraversal(slug, true)).toBeUndefined();
    history.replaceState({ entReload: path }, "", path);
    expect(watchChoiceTraversal("flower", true)).toBeUndefined();
    const stop = watchChoiceTraversal(slug, true);
    expect(stop).toBeTypeOf("function");
    stop?.();
    history.replaceState(null, "", path.slice(0, -5));
    const detach = watchChoiceTraversal(slug, false);
    const observe = vi.fn();
    window.addEventListener("popstate", observe);
    try {
      history.replaceState({}, "", path);
      window.dispatchEvent(new PopStateEvent("popstate", { state: {} }));
      detach?.();
      window.dispatchEvent(new PopStateEvent("popstate", { state: { entReload: path } }));
      expect(observe).toHaveBeenCalledTimes(2);
    } finally {
      detach?.();
      window.removeEventListener("popstate", observe);
    }
  });
  it("does not cross products or opt earlier pilots into the fallback", () => {
    expect(stageDeniedChoice(path, "v1", q, "second")).toBe(false);
    history.replaceState(null, "", "/zh/tests/explore/flower");
    expect(stageDeniedChoice(location.pathname + "/take", "v1", q, "first")).toBe(false);
  });
});
