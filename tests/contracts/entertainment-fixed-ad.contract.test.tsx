import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createEntertainmentAdPage } from "@/lib/entertainment/adPage";

const mocks = vi.hoisted(() => ({ mode: "enabled" }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-nonce": "test-nonce", "x-fermat-entertainment-ad": mocks.mode }),
}));
vi.mock("next/script", () => ({ default: ({ src }: { src: string }) => <i data-ad-script={src} /> }));

const quiz = { render: () => <h1>Quiz entry</h1>, metadata: () => ({}) };
const { Page } = createEntertainmentAdPage({ intro: quiz, take: quiz, result: quiz });

function request(locale: string, slug: string, stage: string[] = []) {
  return renderPage({ locale, slug, stage });
}

async function renderPage(route: { locale: string; slug: string; stage: string[] }) {
  return renderToStaticMarkup(await Page({ params: Promise.resolve(route), searchParams: Promise.resolve({}) }));
}

afterEach(() => {
  mocks.mode = "enabled";
});

describe("entertainment manual AdSense slot", () => {
  it.each(["en", "zh", "zh-TW"])("reserves a stable below-content slot with no initial script in %s", async locale => {
    const html = await request(locale, "gta-6-character-quiz");
    expect(html).toMatch(/Quiz entry<\/h1><div data-entertainment-ad-slot/);
    expect(html).toContain("width:300px;max-width:100%;height:250px");
    expect(html).not.toContain("adsbygoogle");
  });

  it("omits ads on ordinary take pages and keeps other inventories on their existing loader", async () => {
    expect(await request("zh", "mental-age")).toContain("data-entertainment-ad-slot");
    expect(await request("en", "chiikawa")).toContain("adsbygoogle");
    const take = await request("zh", "gta-6-character-quiz", ["take"]);
    expect(take).not.toMatch(/data-ad-script|data-entertainment-ad-slot/);
  });

  it.each(["en", "zh", "zh-TW"])("gives %s history entries a fixed slot and leaves takes ad-free", async locale => {
    const slug = "global-history-quiz";
    const entry = await request(locale, slug);
    expect(entry).toMatch(/Quiz entry<\/h1><div data-entertainment-ad-slot/);
    expect(entry).toContain("width:300px;max-width:100%;height:250px");
    expect(entry).not.toContain("adsbygoogle");
    expect(await request(locale, slug, ["take"])).not.toMatch(/data-ad-script|data-entertainment-ad-slot/);
    expect(await request(locale, slug, ["results", "isaac-newton"])).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request(locale, slug, ["take"])).not.toMatch(/data-ad-script|data-entertainment-ad-slot/);
  });

  it("retains observation pages and consent preview", async () => {
    expect(await request("en", "tsundere-dere-type")).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request("en", "gta-6-character-quiz")).toContain("adsbygoogle");
  });
});
