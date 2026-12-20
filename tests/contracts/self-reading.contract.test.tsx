import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Example } from "@/components/topics/reading/Controls";
import { TypePairPicker } from "@/components/personality/TypePairPicker";
import data from "@/components/topics/reading/guides.zh.json";
import { generateMetadata } from "@/app/(localized)/[locale]/learn/reading/[guide]/page";
import { getHeaderDropdownMenus } from "@/lib/navigation/headerDropdownMenus";
describe("self-knowledge readers", () => {
  it.each(["zh", "zh-TW", "en"] as const)(
    "eight destinations plus directory in %s",
    (locale) => {
      const menu = getHeaderDropdownMenus(locale).find(
        (m) => m.key === "personality",
      )!;
      expect(new Set(menu.items.map((item) => item.href)).size).toBe(9);
    },
  );
  it.each(Object.entries(data))(
    "keeps %s in the reading lane",
    async (guide, page) => {
      const meta = await generateMetadata({
        params: Promise.resolve({ locale: "zh", guide }),
      });
      expect(meta.robots).toEqual({ index: false, follow: true });
      expect(meta.alternates.canonical).toMatch(
        new RegExp("/zh/learn/reading/" + guide + "$"),
      );
      expect(page.sections.length).toBeGreaterThanOrEqual(4);
      expect(
        page.sections.slice(1).every((section) => section.blocks.length),
      ).toBe(true);
      expect(page.choices.length).toBeGreaterThanOrEqual(2);
      for (const [, key] of JSON.stringify(page).matchAll(
        /"href":"\/zh\/learn\/reading\/([^"]+)"/g,
      ))
        expect(Object.hasOwn(data, key)).toBe(true);
      expect(JSON.stringify(page)).not.toMatch(
        /\.html|127\.0\.0\.1|\/preview\//,
      );
    },
  );
  it("switches examples without changing a result", () => {
    render(<Example choices={data.disc.choices} />);
    fireEvent.click(screen.getAllByRole("button")[1]);
    expect(screen.getByText(data.disc.choices[1].answer)).toBeVisible();
  });
  it("resolves both pair orders from supplied destinations", () => {
    render(
      <TypePairPicker
        locale="zh"
        pairs={[
          ["INTP", "INTJ", "/first"],
          ["INFJ", "INTP", "/second"],
        ]}
      />,
    );
    expect(screen.getByRole("link")).toHaveAttribute("href", "/first");
    fireEvent.change(screen.getAllByRole("combobox")[0], {
      target: { value: "INFJ" },
    });
    expect(screen.getByRole("link")).toHaveAttribute("href", "/second");
  });
});

import {
  getRelationshipReadingLinks,
  getSelfUnderstandingResources,
} from "@/lib/navigation/selfUnderstandingResources";
import { traditionalTopicLinks } from "@/components/topics/traditionalTopicLinks";
it("resolves Traditional Chinese reading paths through the same paginated inventory", async () => {
  const resources = getSelfUnderstandingResources("zh-TW");
  const slugs = [
    ...resources.flatMap((x) => x.paths.map((p) => p.href)),
    ...getRelationshipReadingLinks("zh").map((x) => x.href),
  ]
    .filter((p) => p.startsWith("/articles/"))
    .map((p) => p.split("#")[0].slice(10));
  const page = (currentPage: number, ids: string[]) => ({
    items: ids.map((slug) => ({ slug, locale: "zh-TW" })),
    pagination: { currentPage, total: 301, lastPage: 4, perPage: 100 },
  });
  const links = await traditionalTopicLinks(
    page(
      1,
      slugs.filter((s) => !s.startsWith("disc-")),
    ),
    async (n) =>
      page(n, n === 4 ? slugs.filter((s) => s.startsWith("disc-")) : []),
  );
  for (const item of resources.filter((r) =>
    ["jung", "disc", "riasec"].includes(r.id),
  )) {
    for (const path of item.paths) {
      expect(links.unresolved(path.href)).toBe(false);
      expect(links.href(path.href)).toMatch(/^\/zh-TW\//);
      expect(path.href).not.toContain("/learn/reading/");
    }
  }
});
