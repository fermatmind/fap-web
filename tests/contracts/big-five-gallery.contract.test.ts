import { describe, expect, it } from "vitest";
import { DISPLAY_LOCALES } from "@/lib/i18n/locales";
import {
  BIG_FIVE_PUBLIC_ROUTE_ENTRIES as routes,
  resolveBigFivePublicRouteEntry,
} from "@/lib/personality/bigFivePublicRoutes";
import {
  bigFiveReading,
  isBigFiveDetail,
} from "@/lib/personality/bigFiveReading";
import { traitDirectory, resolveDirectory } from "@/lib/personality/gallery";
describe.each(DISPLAY_LOCALES)("Big Five directory (%s)", (locale) => {
  const d = traitDirectory(locale);
  it("keeps all canonical routes, labels and related links in this language", () => {
    const paths = new Set(routes.map((r) => d.home + r.pathSuffix));
    expect(paths.size).toBe(52);
    const links = [d.home, d.index];
    for (const group of d.groups) {
      expect(group.name).toBeTruthy();
      expect(group.entries).toHaveLength(6);
      expect(group.bands).toHaveLength(3);
      links.push(group.href);
      for (const item of group.entries) {
        expect(item.prompt && item.label && item.level).toBeTruthy();
        links.push(item.href);
      }
      for (const band of group.bands) {
        expect(band.example).toBeTruthy();
        links.push(band.href);
      }
    }
    expect(links).toHaveLength(paths.size);
    expect(new Set(links)).toEqual(paths);
    for (const route of routes) {
      expect(
        resolveBigFivePublicRouteEntry(route.routeSlug.split("/")),
      ).toEqual(route);
      if (!isBigFiveDetail({ ...route, framework: "big_five" })) continue;
      const detail = bigFiveReading(route.code, locale);
      expect(detail.label).toBeTruthy();
      expect(new Set(detail.relatedLinks.map((x) => x.href)).size).toBe(4);
      for (const link of detail.relatedLinks) {
        expect(paths.has(link.href)).toBe(true);
        expect(link.href).not.toBe(d.home + route.pathSuffix);
      }
    }
  });
  it("keeps the regular CMS reader when directory links are incomplete", () => {
    const links = [...d.groups, { href: d.index }];
    expect(resolveDirectory(locale, links)).toEqual(d);
    expect(resolveDirectory(locale, links.slice(1))).toBeNull();
  });
});
