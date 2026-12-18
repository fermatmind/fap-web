import { afterEach, describe, it, expect, vi } from "vitest";
import {
  saveChoice,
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
