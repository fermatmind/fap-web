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
  vi.unstubAllEnvs();
  mocks.mode = "enabled";
});

describe("entertainment manual AdSense slot", () => {
  it.each(["en", "zh", "zh-TW"])("reserves a stable below-content slot with no initial script in %s", async locale => {
    vi.stubEnv("ADSENSE_ENTERTAINMENT_MANUAL_SLOT", "1234567890");
    const html = await request(locale, "gta-6-character-quiz");
    expect(html).toMatch(/Quiz entry<\/h1><div data-entertainment-ad-slot/);
    expect(html).toContain("width:300px;max-width:100%;height:250px");
    expect(html).not.toContain("adsbygoogle");
  });

  it("omits ads for unconfigured and ordinary take pages", async () => {
    vi.stubEnv("ADSENSE_ENTERTAINMENT_MANUAL_SLOT", "invalid");
    expect(await request("zh", "mental-age")).not.toContain("data-entertainment-ad-slot");
    vi.stubEnv("ADSENSE_ENTERTAINMENT_MANUAL_SLOT", "1234567890");
    const take = await request("zh", "gta-6-character-quiz", ["take"]);
    expect(take).not.toMatch(/data-ad-script|data-entertainment-ad-slot/);
  });

  it("retains observation pages and consent preview", async () => {
    vi.stubEnv("ADSENSE_ENTERTAINMENT_MANUAL_SLOT", "1234567890");
    expect(await request("en", "tsundere-dere-type")).toContain("adsbygoogle");
    expect(await request("zh-TW", "global-history-quiz")).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request("en", "gta-6-character-quiz")).toContain("adsbygoogle");
  });
});
