import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MbtiHubTypeGuide } from "@/components/personality/MbtiHubTypeGuide";
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { buildPersonalityHubPayload } from "@/lib/mbti/personalityHub.adapter";

const ROOT = process.cwd();

function read(relativePath: string): string {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

describe("PERSONALITY-HUB-MEDIA-RENDER-VERIFY-01", () => {
  it("keeps backend personality media on the hub adapter instead of inventing local assets", () => {
    const payload = buildPersonalityHubPayload({
      locale: "en",
      canonicalPath: "/en/personality",
      landingSurface: null,
      personalities: [
        {
          id: 1,
          variantId: 101,
          profileId: 1,
          orgId: 0,
          scaleCode: "MBTI",
          typeCode: "INTJ-A",
          baseTypeCode: "INTJ",
          runtimeTypeCode: "INTJ-A",
          variantCode: "A",
          displayType: "INTJ-A",
          publicRouteSlug: "intj-a",
          publicRouteType: "32-type",
          slug: "intj-a",
          baseSlug: "intj",
          locale: "en",
          title: "INTJ-A Architect",
          subtitle: "",
          excerpt: "Strategic and self-directed.",
          heroImageUrl: "https://assets.fermatmind.com/static/personality/type-icons/intj.png",
          status: "published",
          isPublic: true,
          isIndexable: true,
          publishedAt: null,
          updatedAt: null,
          seoMeta: null,
        },
      ],
    });

    expect(payload.typeDecisionCards).toHaveLength(1);
    expect(payload.typeDecisionCards[0]?.imageUrl).toBe(
      "https://assets.fermatmind.com/static/personality/type-icons/intj.png"
    );
  });

  it("prioritizes four decorative hero portraits and lazy-loads all 16 bundled card portraits", () => {
    const html = renderToStaticMarkup(createElement(MbtiHubTypeGuide, {
      locale: "en", mbtiTestHref: "/en/tests/mbti-personality-test-16-personality-types",
    }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const heroes = doc.querySelectorAll("#type-directory img");
    const cards = doc.querySelectorAll('img[data-testid="personality-type-image"]');
    expect(heroes).toHaveLength(4);
    expect(cards).toHaveLength(16);
    for (const image of [...heroes, ...cards]) {
      const card = image.closest("article");
      const code = image.closest("a")?.querySelector("strong,b")?.textContent?.toLowerCase();
      const src = image.getAttribute("src");
      expect(src).toBe(`/images/mbti/result-portraits/${code}.webp`);
      expect(fs.existsSync(path.join(ROOT, "public", src!))).toBe(true);
      expect(image.getAttribute("alt")).toBe("");
      expect(image.getAttribute("width")).toBe(card ? "200" : "156");
      expect(image.getAttribute("height")).toBe(card ? "230" : "200");
      if (card) expect(image.getAttribute("loading")).toBe("lazy");
      else expect(image.getAttribute("loading")).not.toBe("lazy");
    }
  });

  it("renders a bundled portrait with backend detail hero media fallback in HTML with dimensions and fallback", () => {
    const source = read("app/(localized)/[locale]/personality/[type]/page.tsx");

    expect(source).toContain('from "next/image"');
    expect(source).toContain("const heroImageUrl = portrait ?? detail.heroImageUrl");
    expect(source).toContain('data-testid="personality-detail-hero-image"');
    expect(source).toContain('data-testid="personality-detail-hero-image-fallback"');
    expect(source).toContain("alt={formatPersonalityDetailImageAlt(detail, locale)}");
    expect(source).toContain("width={192}");
    expect(source).toContain("height={portrait ? 277 : 192}");
    expect(source).toContain("priority");
  });
});
