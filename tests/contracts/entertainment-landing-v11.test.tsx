import { it, expect, describe, vi } from "vitest";
import {
  pilots,
  resolveGuide,
} from "@/components/entertainment/landing/registry";
import { handoff } from "@/components/entertainment/landing/handoff";
import { isCookieBannerPath } from "@/lib/consent/bannerPaths";
import { entertainmentAdPlacement } from "@/lib/entertainment/adPlacement";
describe("public entertainment preview", () => {
  it("keeps language boundaries and exact prune decisions", () => {
    const href = "https://fermatmind.com/zh/tests/explore/flower/results/rose";
    const ok = new Set([href]);
    expect(resolveGuide("en", href, ok, new Set())).toBeUndefined();
    expect(resolveGuide("zh", href, ok, new Set([href]))).toBeUndefined();
    expect(resolveGuide("zh", href, new Set(), new Set())).toBeUndefined();
    expect(resolveGuide("zh", href, ok, new Set())).toBe(href);
  });
  it("keeps staged, expired and invalid drafts out of the address bar", () => {
    const origin = location.href;
    const valid = (a: string[]) => a.length === 1 && a[0] === "0";
    const b = handoff("quiz", "a", valid);
    b.save(["0"]);
    expect(handoff("quiz", "b", valid).consume()).toEqual([]);
    expect(handoff("quiz", "a", valid).consume()).toEqual(["0"]);
    expect(handoff("quiz", "a", valid).consume()).toEqual([]);
    b.clear();
    expect(() => b.save(["9"])).toThrow();
    const expired = handoff("quiz", "a", valid, -1);
    expired.save(["0"]);
    expect(expired.consume()).toEqual([]);
    expect(location.href).toBe(origin);
  });
  it.each([
    "calculator",
    "quiz",
    "challenge",
    "choice",
    "game",
    "custom",
  ] as const)("uses memory if storage is denied for %s", (kind) => {
    const stub = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw Error("blocked");
      });
    try {
      const b = handoff(kind, "scope", (a) => a.length === 1);
      expect(b.save(["0"])).toBe(false);
      expect(b.consume()).toEqual(["0"]);
      expect(b.consume()).toEqual([]);
    } finally {
      stub.mockRestore();
    }
  });
  it("allows only five explicit renderers and reuses the existing consent and placement gates", () => {
    expect(Object.keys(pilots).sort()).toEqual([
      "difficult-person-test",
      "flower",
      "friendship-quiz",
      "mental-age",
      "moon-phase",
    ]);
    for (const [slug, p] of Object.entries(pilots))
      for (const l of p.locales) {
        const path = "/" + l + "/tests/explore/" + slug;
        expect(isCookieBannerPath(path)).toBe(false);
        expect(isCookieBannerPath(path + "/take")).toBe(false);
        expect(
          entertainmentAdPlacement(path, new URLSearchParams()),
        ).toMatchObject({ take: false });
        if (["mental-age", "friendship-quiz"].includes(slug))
          expect(
            entertainmentAdPlacement(path + "/take", new URLSearchParams()),
          ).toBeNull();
      }
  });
});
