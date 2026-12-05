import { render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EntertainmentAnswerAd } from "@/components/entertainment/EntertainmentDisplayAd";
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

describe("entertainment AdSense rendering", () => {
  it.each(["en", "zh", "zh-TW"])("uses the original Auto ads loader for %s quiz introductions", async locale => {
    for (const slug of ["seven-sins-virtues-test", "mental-age", "gta-6-character-quiz", "moral-alignment", "global-history-quiz", "chiikawa"]) {
      const html = await request(locale, slug);
      expect(html).toContain("adsbygoogle");
      expect(html).not.toContain("data-entertainment-ad-slot");
      expect(await request(locale, slug, ["results", "example"])).not.toMatch(/data-ad-script|data-entertainment-ad-slot/);
    }
  });

  it("unmounts the answer unit on the inline result and does not refresh it when reviewing answers", async () => {
    const renderStage = (stage: string) => (
      <EntertainmentAnswerAd nonce="test-nonce" slot="6369574909" label="Advertisement">
        <section data-stage={stage} />
      </EntertainmentAnswerAd>
    );
    const view = render(renderStage("welcome"));
    const slot = () => view.container.querySelector("[data-entertainment-ad-slot]");
    expect(slot()).toBeNull();
    view.rerender(renderStage("answer"));
    await waitFor(() => expect(slot()).not.toBeNull());
    view.rerender(renderStage("result"));
    await waitFor(() => expect(slot()).toBeNull());
    view.rerender(renderStage("answer"));
    expect(slot()).toBeNull();
    view.unmount();
  });

  it("isolates same-document answer ads and retains separate-document ads and consent preview", async () => {
    const inlineTake = await request("en", "chiikawa", ["take"]);
    expect(inlineTake).toContain("data-entertainment-answer-ad");
    expect(inlineTake).not.toContain("adsbygoogle");
    expect(await request("en", "global-history-quiz", ["take"])).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request("en", "gta-6-character-quiz")).toContain("adsbygoogle");
    expect(await request("en", "gta-6-character-quiz", ["results", "example"])).not.toContain("adsbygoogle");
  });
});
