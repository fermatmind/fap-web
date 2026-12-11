import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { createElement, Fragment } from "react";
import { render } from "@testing-library/react";
import ts from "typescript";
import { describe, expect, it, vi } from "vitest";
import { FlagshipLandingShell } from "@/components/tests/flagship/FlagshipLandingShell";
import { FlagshipFaqSchema } from "@/components/tests/flagship/FlagshipFaqSection";
import { hollandLandingContent } from "@/content/tests/flagship/holland";
import { career94ZhFlagship } from "@/content/tests/flagship/career94/zh";
import { career94FlagshipContent } from "@/lib/tests/career94Flagship";
import type { FlagshipBlock, FlagshipClosingCopy, FlagshipHeroCopy, StructuredChapters } from "@/content/tests/flagship/schema";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const closesWithFourBlocks: FlagshipClosingCopy = career94ZhFlagship.closing;

function typeBoundary() {
  // @ts-expect-error A closing card must have a subtitle.
  const missingSubtitle: FlagshipClosingCopy = { title: "Title", trustBadges: ["A", "B", "C"] };
  // @ts-expect-error The closing card cannot append another link or fourth badge.
  const extraLink: FlagshipClosingCopy = { ...closesWithFourBlocks, extraLink: "/zh/sample" };
  // @ts-expect-error Four step cards cannot be assigned to a three-column band.
  const orphan: FlagshipBlock = { type: "cards", variant: "steps", columns: 3, items: Array(4) as [{ title: "1" }, { title: "2" }, { title: "3" }, { title: "4" }] };
  // @ts-expect-error The final slot is reserved for FAQ and the fixed closing card.
  const illegalFaq: StructuredChapters[12] = { ...career94ZhFlagship.chapters[12], blocks: [{ type: "links", items: [] }] };
  // @ts-expect-error New hero copies default to exactly three trust badges.
  const missingHeroBadge: FlagshipHeroCopy = { ...career94ZhFlagship.hero, trustBadges: ["A", "B"] };
  return [missingSubtitle, extraLink, orphan, illegalFaq, missingHeroBadge];
}

function renderContract(root: HTMLElement, slug: string, locale: string, closedFrom: number) {
  const headings = [...root.querySelectorAll("[data-assessment-slot] h2")];
  expect(root.querySelectorAll("h1")).toHaveLength(1);
  expect(root.querySelectorAll("h2")).toHaveLength(13);
  expect(headings).toHaveLength(13);
  const hrefs = [...root.querySelectorAll("[data-assessment-slot-nav] a")].map(a => a.getAttribute("href"));
  expect(hrefs).toEqual(headings.map(heading => `#${heading.closest("section")?.id}`));
  for (const href of hrefs) expect(root.querySelectorAll(href!)).toHaveLength(1);

  const internal = [...root.querySelectorAll<HTMLAnchorElement>("a[href]")].map(a => a.getAttribute("href")!)
    .filter(href => href.startsWith("/") && !href.startsWith("//"));
  for (const href of internal) {
    const url = new URL(href, "https://fermatmind.com");
    expect(url.searchParams.has("entry_surface")).toBe(false);
    expect(url.pathname === "/" || url.pathname === `/${locale}` || url.pathname.startsWith(`/${locale}/`)).toBe(true);
    if (slug === "career94") expect(url.search).toBe("");
  }
  expect(new Set(internal.map(href => href.split(/[?#]/)[0])).size).toBeLessThanOrEqual(30);

  const faqSection = root.querySelector('[data-assessment-slot="13"]')!;
  const details = [...faqSection.querySelectorAll("details")];
  const faq = JSON.parse(document.getElementById(slug === "holland" ? "contract-holland-faq" : "free-assessment-faq")!.textContent!);
  expect(details.map(item => item.open)).toEqual(details.map((_, i) => i < closedFrom));
  expect(faq.mainEntity).toEqual(details.map(item => ({
    "@type": "Question",
    name: item.querySelector("summary")!.textContent,
    acceptedAnswer: { "@type": "Answer", text: item.querySelector("p")!.textContent },
  })));

  const closing = faqSection.querySelector("h3")!.parentElement!;
  expect([...closing.children].map(node => node.tagName)).toEqual(["H3", "P", "A", "UL"]);
  expect(closing.querySelector("p")?.textContent?.trim()).toBeTruthy();
  expect(closing.querySelectorAll("ul > li")).toHaveLength(3);
}

describe("flagship landing shell", () => {
  it.each(Object.values(hollandLandingContent))("renders Holland $locale through the locked shell", copy => {
    const href = `/${copy.locale}/tests/holland-career-interest-test-riasec/take?form=riasec_60`;
    const { container } = render(createElement(Fragment, null,
      createElement(FlagshipFaqSchema, { id: "contract-holland-faq", faq: copy.faq }),
      createElement(FlagshipLandingShell, { kind: "holland", copy, start: { href } }),
    ));
    const root = container.querySelector<HTMLElement>("[data-holland-flagship]")!;
    renderContract(root, "holland", copy.locale, 3);
    expect([...root.querySelectorAll('[role="region"][aria-describedby]')]).toHaveLength(8);
  });

  it.each(Object.values(career94FlagshipContent))("renders registered Career94 $locale through the locked shell", copy => {
    const { container } = render(createElement(FlagshipLandingShell, { kind: "career94", copy }));
    const root = container.querySelector<HTMLElement>("[data-career94-landing]")!;
    renderContract(root, "career94", copy.locale, copy.faq.length);
    expect(root.querySelectorAll('[data-variant="steps"] > li')).toHaveLength(4);
    expect(root.querySelectorAll("[data-career-scroll]")).toHaveLength(1);
  });

  it("keeps copy assets free of JSX and routes the two migrated assessments to the shell", () => {
    expect(typeBoundary()).toHaveLength(5);
    const assetDir = join(process.cwd(), "content/tests/flagship");
    const assets = readdirSync(assetDir, { recursive: true, encoding: "utf8" }).filter(file => file.endsWith(".ts") || file.endsWith(".tsx"));
    expect(assets).toContain("career94/zh.ts");
    for (const filename of assets) {
      expect(filename).not.toMatch(/\.tsx$/);
      const source = ts.createSourceFile(filename, readFileSync(join(assetDir, filename), "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
      const inspect = (node: ts.Node) => {
        expect(ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) || ts.isJsxFragment(node)).toBe(false);
        if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
          expect(node.moduleSpecifier.text).not.toMatch(/^(?:react|next\/|@\/components\/)/);
        }
        ts.forEachChild(node, inspect);
      };
      inspect(source);
    }
    expect(readFileSync("app/(localized)/[locale]/tests/[slug]/page.tsx", "utf8")).toContain('<FlagshipLandingShell kind="holland"');
    expect(readFileSync("components/tests/FreeAssessmentLanding.tsx", "utf8")).toContain('<FlagshipLandingShell kind="career94"');
  });
});
