import { render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EntertainmentAnswerAd } from "@/components/entertainment/EntertainmentDisplayAd";
import tools from "@/lib/entertainment/quickTools.json";
import { createEntertainmentAdPage } from "@/lib/entertainment/adPage";

const mocks = vi.hoisted(() => ({ mode: "enabled", nonce: "test-nonce" }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-nonce": mocks.nonce, "x-fermat-entertainment-ad": mocks.mode }),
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
  mocks.nonce = "test-nonce";
});

describe("entertainment AdSense rendering", () => {
  it.each(["en", "zh", "zh-TW"])("preserves the %s question list order when manual ads are excluded", async locale => {
    const faq = { en: "Common questions", zh: "常见问题", "zh-TW": "常見問題" }[locale]!;
    for (const [mode, nonce] of [["enabled", "test-nonce"], ["preview", "test-nonce"], ["enabled", ""]]) {
      mocks.mode = mode;
      mocks.nonce = nonce;
      const html = await request(locale, "would-you-rather");
      expect(html.match(/id="questions"/g)).toHaveLength(1);
      const doc = new DOMParser().parseFromString(html, "text/html");
      expect(doc.querySelectorAll("#questions ol > li")).toHaveLength(120);
      expect(html).toContain(faq);
      expect(html.indexOf(locale === "zh" ? 'id="faq"' : faq) < html.indexOf('id="questions"')).toBe(mode === "enabled" && !!nonce);
    }
  });

  it.each(["en", "zh", "zh-TW"])("renders each %s inline tool with one reserved guide unit and the shared loader", async locale => {
    for (const slug of tools) {
      mocks.mode = "enabled";
      mocks.nonce = "test-nonce";
      const html = await request(locale, slug);
      expect(html.match(/data-ad-script=/g)).toHaveLength(1);
      expect(html.match(/data-quick-guide-ad=/g)).toHaveLength(1);
      expect(html.match(/data-entertainment-ad-slot="answer"/g)).toHaveLength(1);
      expect(html).toContain("width:300px;height:250px");
      expect(html).not.toContain("<ins");
      expect(html).not.toContain("data-entertainment-answer-ad");
      expect(html).not.toContain("Quiz entry");
      mocks.mode = "preview";
      const preview = await request(locale, slug);
      expect(preview).toContain("data-ad-script");
      expect(preview).not.toContain("data-quick-guide-ad");
      mocks.mode = "enabled";
      mocks.nonce = "";
      const bare = await request(locale, slug);
      expect(bare).not.toContain("data-ad-script");
      expect(bare).not.toContain("data-quick-guide-ad");
    }
  });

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
      expect(result).toContain("adsbygoogle");
    }
  });

  it.each(["en", "zh", "zh-TW"])("reserves space on %s auto-start takes without an early ad request", async locale => {
    const html = await request(locale, "tsundere-dere-type", ["take"]);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("width:300px;height:250px");
    expect(html).not.toContain("<ins");
    expect(html).not.toContain("data-entertainment-ad-slot");
    expect(await request(locale, "seven-sins-virtues-test", ["take"])).not.toContain("<aside");
    mocks.mode = "preview";
    expect(await request(locale, "tsundere-dere-type", ["take"])).not.toContain("<aside");
  });

  it("activates the same reserved box without remounting the question", async () => {
    const stage = (value: string) => (
      <EntertainmentAnswerAd slot="6369574909" label="Advertisement" reserve>
        <section data-stage={value} />
      </EntertainmentAnswerAd>
    );
    const view = render(stage("welcome"));
    const box = view.container.querySelector("aside");
    const question = view.container.querySelector("section");
    expect(box).toHaveAttribute("aria-hidden", "true");
    expect(box?.querySelector("ins")).toBeNull();
    view.rerender(stage("answer"));
    await waitFor(() => expect(box).toHaveAttribute("data-entertainment-ad-slot", "answer"));
    expect(box).not.toHaveAttribute("aria-hidden");
    expect(view.container.querySelector("section")).toBe(question);
    view.rerender(stage("result"));
    await waitFor(() => expect(view.container.querySelector("aside")).toBeNull());
    view.unmount();
  });

  it("unmounts the answer unit on the inline result and does not refresh it when reviewing answers", async () => {
    const renderStage = (stage: string) => (
      <EntertainmentAnswerAd slot="6369574909" resultSlot="9278857003" label="Advertisement">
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
    expect(view.container.querySelector("[data-stage=result]")?.parentElement?.previousElementSibling).toHaveAttribute("data-entertainment-ad-slot", "result");
    view.rerender(renderStage("answer"));
    await waitFor(() => expect(slot()).toBeNull());
    view.rerender(renderStage("result"));
    expect(slot()).toBeNull();
    view.unmount();
  });

  it("enables Auto ads on take, public guides, and consent preview", async () => {
    const inlineTake = await request("en", "chiikawa", ["take"]);
    expect(inlineTake).toContain("data-entertainment-answer-ad");
    expect(inlineTake).toContain("adsbygoogle");
    expect(await request("en", "global-history-quiz", ["take"])).toContain("adsbygoogle");
    mocks.mode = "preview";
    expect(await request("en", "gta-6-character-quiz")).toContain("adsbygoogle");
    const resultPreview = await request("en", "global-history-quiz", ["results", "example"]);
    expect(resultPreview).not.toContain('data-entertainment-ad-slot="result"');
    expect(resultPreview).toContain("adsbygoogle");
  });
});
