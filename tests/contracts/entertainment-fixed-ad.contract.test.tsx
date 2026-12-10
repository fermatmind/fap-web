import Link from "next/link";
import { render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EntertainmentAnswerAd, EntertainmentIntroAds } from "@/components/entertainment/EntertainmentDisplayAd";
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
      const result = await request(locale, slug, ["results", "example"]);
      if (slug === "global-history-quiz") {
        expect(result).toContain('data-entertainment-ad-slot="result"');
      } else {
        expect(result).not.toContain("data-entertainment-ad-slot");
      }
      expect(result).not.toContain("adsbygoogle");
    }
  });

  it("unmounts the answer unit on the inline result and does not refresh it when reviewing answers", async () => {
    const renderStage = (stage: string) => (
      <EntertainmentAnswerAd nonce="test-nonce" slot="6369574909" resultSlot="9278857003" label="Advertisement">
        <section data-stage={stage} />
      </EntertainmentAnswerAd>
    );
    const view = render(renderStage("welcome"));
    const slot = () => view.container.querySelector("[data-entertainment-ad-slot]")?.getAttribute("data-entertainment-ad-slot") ?? null;
    expect(slot()).toBeNull();
    view.rerender(renderStage("answer"));
    await waitFor(() => expect(slot()).toBe("answer"));
    const answerContainer = view.container.querySelector("[data-entertainment-ad-slot]");
    view.rerender(renderStage("loading"));
    view.rerender(renderStage("answer"));
    expect(view.container.querySelector("[data-entertainment-ad-slot]")).toBe(answerContainer);
    view.rerender(renderStage("result"));
    await waitFor(() => expect(slot()).toBe("result"));
    expect(view.container.querySelector("[data-stage=result]")?.parentElement?.nextElementSibling).toHaveAttribute("data-entertainment-ad-slot", "result");
    view.rerender(renderStage("answer"));
    await waitFor(() => expect(slot()).toBeNull());
    view.rerender(renderStage("result"));
    expect(slot()).toBeNull();
    view.unmount();
  });

  it("excludes start links from link-triggered vignettes", () => {
    const view = render(<EntertainmentIntroAds nonce="test-nonce" label="Advertisement">
      <Link href="/en/tests/explore/chiikawa/take?start=1">Start</Link>
      <Link href="/en/tests/explore/chiikawa">Related</Link>
    </EntertainmentIntroAds>);
    expect(view.getByRole("link", { name: "Start" })).toHaveAttribute("data-google-vignette", "false");
    expect(view.getByRole("link", { name: "Related" })).not.toHaveAttribute("data-google-vignette");
  });

  it("isolates same-document answer ads and retains separate-document ads and consent preview", async () => {
    const inlineTake = await request("en", "chiikawa", ["take"]);
    expect(inlineTake).toContain("data-entertainment-answer-ad");
    expect(inlineTake).not.toContain("adsbygoogle");
    expect(await request("en", "global-history-quiz", ["take"])).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request("en", "gta-6-character-quiz")).toContain("adsbygoogle");
    const resultPreview = await request("en", "global-history-quiz", ["results", "example"]);
    expect(resultPreview).not.toContain('data-entertainment-ad-slot="result"');
    expect(resultPreview).not.toContain("adsbygoogle");
  });
});
