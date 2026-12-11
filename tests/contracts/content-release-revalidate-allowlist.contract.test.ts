import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildEnneagramPublicContentPath,
  ENNEAGRAM_PUBLIC_ROUTE_ENTRIES,
} from "@/lib/personality/enneagramPublicRoutes";

const mocks = vi.hoisted(() => ({
  authenticate: vi.fn(async (): Promise<
    | { ok: true; nonceHash: string }
    | { ok: false; status: 401 | 429 | 503; errorCode: string; message: string }
  > => ({ ok: true, nonceHash: "test-nonce-hash" })),
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}));

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
  revalidateTag: mocks.revalidateTag,
}));

vi.mock("@/lib/security/contentReleaseRevalidationAuth", () => ({
  authenticateContentReleaseRevalidation: mocks.authenticate,
}));

import { collectPathDecisions, POST } from "@/lib/contentRelease/revalidateRoute";

it("allows only the prepared Traditional CMS detail cache without folding its locale", () => {
  const decisions = collectPathDecisions({ content: { type: "public_content_53", locale: "zh-TW" }, cache_signal: {
    paths: ["/zh-TW/about", "/zh-TW/brand", "/zh-TW/charter", "/zh-TW/careers", "/zh-TW/privacy", "/zh-TW/terms", "/zh-TW/method-boundaries", "/zh-TW/science", "/zh-TW/support/contact", "/zh-TW/foundation", "/zh-TW/policies", "/zh-TW/support/faq", "/zh-TW/support/about", "/zh-TW/support/team", "/zh-TW/support/used-and-mentioned", "/zh-TW/support/for-business-and-research", "/zh-TW/common-misconceptions", "/zh-TW/data-privacy", "/zh-TW/support/data-deletion", "/zh-TW/support/payment-refund", "/zh-TW/support/privacy-data", "/zh-TW/support/result-recovery", "/zh-TW/support/unlock-failure", "/zh-TW/item-design-notes", "/zh-TW/reliability-validity", "/zh-TW/personality/big-five/methodology", "/zh-TW/personality/big-five/source-review-policy", "/zh-TW/personality/big-five/methodology/private", "/zh-TW/support/faq/private", "/zh-TW/support/payment-refund/private", "/zh-TW/result/private", "/zh-TW/account"],
  } });
  expect(decisions.accepted).toEqual(["/zh-TW/about", "/zh-TW/brand", "/zh-TW/charter", "/zh-TW/careers", "/zh-TW/privacy", "/zh-TW/terms", "/zh-TW/method-boundaries", "/zh-TW/science", "/zh-TW/support/contact", "/zh-TW/foundation", "/zh-TW/policies", "/zh-TW/support/faq", "/zh-TW/support/about", "/zh-TW/support/team", "/zh-TW/support/used-and-mentioned", "/zh-TW/support/for-business-and-research", "/zh-TW/common-misconceptions", "/zh-TW/data-privacy", "/zh-TW/support/data-deletion", "/zh-TW/support/payment-refund", "/zh-TW/support/privacy-data", "/zh-TW/support/result-recovery", "/zh-TW/support/unlock-failure", "/zh-TW/item-design-notes", "/zh-TW/reliability-validity", "/zh-TW/personality/big-five/methodology", "/zh-TW/personality/big-five/source-review-policy"]);
  expect(decisions.rejected).toHaveLength(5);
});

it("allows revalidation of the exact reviewed Science pages across three locales", () => {
  const paths = ["en", "zh", "zh-TW"].flatMap(locale =>
    ["science", "item-design-notes", "common-misconceptions"].map(slug => `/${locale}/${slug}`)
  );
  const decisions = collectPathDecisions({
    content: { type: "public_content_53" },
    cache_signal: { paths: [...paths, "/zh/data-privacy", "/en/science/private"] },
  });
  expect(decisions.accepted).toEqual(paths);
  expect(decisions.rejected).toHaveLength(2);
});

describe("content release revalidate allowlist", () => {
  afterEach(() => {
    mocks.revalidatePath.mockClear();
    mocks.revalidateTag.mockClear();
    mocks.authenticate.mockClear();
    delete process.env.CONTENT_RELEASE_REVALIDATE_TOKEN;
  });

  it("accepts zh/en article, topic, career, test, personality, and llms paths", () => {
    const decisions = collectPathDecisions(
      {
        content: { type: "article", locale: "zh-CN" },
        cache_signal: {
          paths: [
            "/zh",
            "/zh/articles",
            "/zh/articles/how-personality-shapes-attitude-toward-ai",
            "/zh/topics/mbti",
            "/zh/career/guides/how-to-find-right-career-direction",
            "/zh/career/jobs/software-engineer",
            "/zh/tests/mbti-personality-test-16-personality-types",
            "/zh/personality",
            "/zh/personality/infj-a",
            "/zh/personality/big-five/openness",
            "/zh/personality/big-five/openness-high",
            "/llms.txt",
            "/llms-full.txt",
            "/en",
            "/en/articles",
            "/en/articles/how-personality-shapes-attitude-toward-ai",
            "/en/topics/mbti",
            "/en/career/guides/how-to-find-right-career-direction",
            "/en/career/jobs/software-engineer",
            "/en/tests/mbti-personality-test-16-personality-types",
            "/en/personality",
            "/en/personality/infj-a",
            "/en/personality/big-five/openness",
            "/en/personality/big-five/openness-high",
          ],
        },
      },
      "https://fermatmind.com"
    );

    expect(decisions.rejected).toEqual([]);
    expect(decisions.accepted).toEqual([
      "/zh",
      "/zh/articles",
      "/zh/articles/how-personality-shapes-attitude-toward-ai",
      "/zh/topics/mbti",
      "/zh/career/guides/how-to-find-right-career-direction",
      "/zh/career/jobs/software-engineer",
      "/zh/tests/mbti-personality-test-16-personality-types",
      "/zh/personality",
      "/zh/personality/infj-a",
      "/zh/personality/big-five/openness",
      "/zh/personality/big-five/openness-high",
      "/llms.txt",
      "/llms-full.txt",
      "/en",
      "/en/articles",
      "/en/articles/how-personality-shapes-attitude-toward-ai",
      "/en/topics/mbti",
      "/en/career/guides/how-to-find-right-career-direction",
      "/en/career/jobs/software-engineer",
      "/en/tests/mbti-personality-test-16-personality-types",
      "/en/personality",
      "/en/personality/infj-a",
      "/en/personality/big-five/openness",
      "/en/personality/big-five/openness-high",
    ]);
  });

  it("accepts and revalidates the canonical sitemap root without locale rewriting", async () => {
    const body = JSON.stringify({
      content: { type: "mbti-cross-comparison", locale: "zh-CN" },
      cache_signal: { paths: ["/sitemap.xml"] },
    });
    const decisions = collectPathDecisions(JSON.parse(body), "https://fermatmind.com");

    expect(decisions).toEqual({
      accepted: ["/sitemap.xml"],
      rejected: [],
    });

    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      })
    );
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.revalidated_paths).toEqual(["/sitemap.xml"]);
    expect(payload.rejected_paths).toEqual([]);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(1);
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/sitemap.xml");
  });

  it("accepts Big Five public asset paths while rejecting deeper unpublished nested paths", () => {
    const decisions = collectPathDecisions(
      {
        content: { type: "personality_public_content_asset", locale: "zh-CN" },
        cache_signal: {
          paths: [
            "/zh/personality/big-five/openness",
            "/zh/personality/big-five/openness-high",
            "/zh/personality/big-five/neuroticism-low",
            "/zh/personality/big-five/facets/imagination",
          ],
        },
      },
      "https://fermatmind.com"
    );

    expect(decisions.accepted).toEqual([
      "/zh/personality/big-five/openness",
      "/zh/personality/big-five/openness-high",
      "/zh/personality/big-five/neuroticism-low",
    ]);
    expect(decisions.rejected).toEqual([
      { path: "/zh/personality/big-five/facets/imagination", reason: "not_allowlisted" },
    ]);
  });

  it("accepts exactly the 58 x 2 Enneagram public routes", async () => {
    const paths = ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.flatMap((entry) => [
      buildEnneagramPublicContentPath("en", entry),
      buildEnneagramPublicContentPath("zh", entry),
    ]);

    expect(paths).toHaveLength(116);
    expect(new Set(paths).size).toBe(116);

    const decisions = collectPathDecisions(
      {
        content: { type: "personality_public_content_asset", locale: "en" },
        cache_signal: { paths },
      },
      "https://fermatmind.com"
    );

    expect(decisions.accepted).toEqual(paths);
    expect(decisions.rejected).toEqual([]);

    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          content: { type: "personality_public_content_asset", locale: "en" },
          cache_signal: { paths },
        }),
      })
    );
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.revalidated_paths).toEqual(paths);
    expect(payload.rejected_paths).toEqual([]);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(116);
  });

  it("rejects nonexistent and arbitrary Enneagram paths plus private path classes", () => {
    const decisions = collectPathDecisions(
      {
        content: { type: "personality_public_content_asset", locale: "en" },
        cache_signal: {
          paths: [
            "/en/personality/enneagram/wings/1w3",
            "/zh/personality/enneagram/centers/body",
            "/en/personality/enneagram/type-10",
            "/zh/personality/enneagram/type-4/instincts/intimate",
            "/en/personality/enneagram/type-4/instincts/social/extra",
            "/en/personality/enneagram/arbitrary/deep/path",
            "/en/personality/enneagram/../orders",
            "/api/personality/enneagram",
            "/results/private-report",
            "/orders/order-1",
            "/payment/checkout",
            "/share/private-token",
            "/en/tests/enneagram-personality-test/take",
          ],
          urls: ["https://evil.example/en/personality/enneagram/type-1"],
        },
      },
      "https://fermatmind.com"
    );

    expect(decisions.accepted).toEqual([]);
    expect(decisions.rejected.map((item) => item.reason)).toEqual([
      "not_allowlisted",
      "not_allowlisted",
      "not_allowlisted",
      "not_allowlisted",
      "not_allowlisted",
      "not_allowlisted",
      "path_traversal",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "malformed_or_external_url",
    ]);
  });

  it("rejects api, private, take-flow, traversal, and external paths", () => {
    const decisions = collectPathDecisions(
      {
        content: { type: "content_page", locale: "en" },
        cache_signal: {
          paths: [
            "/api/content-release/revalidate",
            "/ops/articles",
            "/result/abc",
            "/orders/ord_1",
            "/payment/checkout",
            "/share/private-token",
            "/zharticles/how-personality-shapes-attitude-toward-ai",
            "/en/tests/mbti-personality-test-16-personality-types/take",
            "/en/articles/../orders",
          ],
          urls: ["https://evil.example/en/articles/fake"],
        },
      },
      "https://fermatmind.com"
    );

    expect(decisions.accepted).toEqual([]);
    expect(decisions.rejected.map((item) => item.reason)).toEqual([
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "private_or_api_path",
      "not_allowlisted",
      "private_or_api_path",
      "path_traversal",
      "malformed_or_external_url",
    ]);
  });

  it("reports accepted and rejected paths while only revalidating accepted paths", async () => {
    process.env.CONTENT_RELEASE_REVALIDATE_TOKEN = "release-token";

    const request = new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
      method: "POST",
      headers: {
        "x-fm-content-release-token": "release-token",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        content: { type: "article", locale: "zh-CN" },
        cache_signal: {
          paths: ["/zh/articles/how-personality-shapes-attitude-toward-ai", "/api/private"],
        },
      }),
    });

    const response = await POST(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.revalidated_paths).toEqual([
      "/zh/articles/how-personality-shapes-attitude-toward-ai",
      "/zh/articles",
      "/en/articles",
      "/llms.txt",
      "/llms-full.txt",
    ]);
    expect(payload.rejected_paths).toEqual([{ path: "/api/private", reason: "private_or_api_path" }]);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(5);
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/zh/articles/how-personality-shapes-attitude-toward-ai");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/zh/articles");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/en/articles");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/llms.txt");
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/llms-full.txt");
  });

  it("derives article list and detail paths from article release metadata", async () => {
    process.env.CONTENT_RELEASE_REVALIDATE_TOKEN = "release-token";

    const request = new NextRequest("https://www.fermatmind.com/api/content-release/revalidate", {
      method: "POST",
      headers: {
        "x-fm-content-release-token": "release-token",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        content: {
          type: "article",
          slug: "big-five-personality-test-vs-mbti",
          locale: "zh-CN",
        },
      }),
    });

    const response = await POST(request);
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.revalidated_paths).toEqual([
      "/zh/articles",
      "/en/articles",
      "/zh/articles/big-five-personality-test-vs-mbti",
      "/en/articles/big-five-personality-test-vs-mbti",
      "/llms.txt",
      "/llms-full.txt",
    ]);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(6);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(1, "/zh/articles");
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(2, "/en/articles");
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(3, "/zh/articles/big-five-personality-test-vs-mbti");
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(4, "/en/articles/big-five-personality-test-vs-mbti");
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(5, "/llms.txt");
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(6, "/llms-full.txt");
    expect(payload.invalidated_tags).toEqual([
      "article-detail:zh-CN:big-five-personality-test-vs-mbti",
      "article-seo:zh-CN:big-five-personality-test-vs-mbti",
    ]);
    expect(mocks.revalidateTag).toHaveBeenNthCalledWith(
      1,
      "article-detail:zh-CN:big-five-personality-test-vs-mbti",
      { expire: 0 }
    );
    expect(mocks.revalidateTag).toHaveBeenNthCalledWith(
      2,
      "article-seo:zh-CN:big-five-personality-test-vs-mbti",
      { expire: 0 }
    );
  });

  it("revalidates only one canonical article detail and its API-derived cache tags in exact mode", async () => {
    const slug = "career-interest-test-vs-personality-test";
    const body = JSON.stringify({
      content: {
        type: "article",
        path_scope: "article_detail_only",
        slug,
        locale: "en",
        published_revision_id: 477,
        content_sha256: "a03386aaa589020a15d07d28bae7214bb3ff7463e1421be83494f4a427d67565",
      },
      cache_signal: {
        paths: [`/en/articles/${slug}`],
      },
    });

    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      }),
    );
    const payload = await response.json();

    expect(response.status).toBe(200);
    expect(payload.revalidated_paths).toEqual([`/en/articles/${slug}`]);
    expect(payload.rejected_paths).toEqual([]);
    expect(payload.invalidated_tags).toEqual([
      `article-detail:en:${slug}`,
      `article-seo:en:${slug}`,
    ]);
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(1);
    expect(mocks.revalidatePath).toHaveBeenCalledWith(`/en/articles/${slug}`);
    expect(mocks.revalidateTag).toHaveBeenCalledTimes(2);
  });

  it("fails closed before cache mutation when exact article identity or path scope drifts", async () => {
    const slug = "career-interest-test-vs-personality-test";
    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          content: {
            type: "article",
            path_scope: "article_detail_only",
            slug,
            locale: "en",
            published_revision_id: 477,
            content_sha256: "a03386aaa589020a15d07d28bae7214bb3ff7463e1421be83494f4a427d67565",
          },
          cache_signal: {
            paths: [`/en/articles/${slug}`, "/en/articles"],
          },
        }),
      }),
    );
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload).toMatchObject({
      ok: false,
      error_code: "ARTICLE_DETAIL_ONLY_SCOPE_INVALID",
      issue: "article_detail_only_path_mismatch",
      revalidated_paths: [],
      invalidated_tags: [],
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  it("fails closed before cache mutation when exact article state locks are malformed", async () => {
    const slug = "career-interest-test-vs-personality-test";
    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          content: {
            type: "article",
            path_scope: "article_detail_only",
            slug,
            locale: "en",
            published_revision_id: 0,
            content_sha256: "not-a-sha",
          },
          cache_signal: {
            paths: [`/en/articles/${slug}`],
          },
        }),
      }),
    );
    const payload = await response.json();

    expect(response.status).toBe(400);
    expect(payload.issue).toBe("article_detail_only_state_lock_invalid");
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  it("accepts apex and www article URLs for the same public frontend surface", () => {
    const decisions = collectPathDecisions(
      {
        content: { type: "article", locale: "en" },
        cache_signal: {
          urls: [
            "https://fermatmind.com/zh/articles/big-five-personality-test-vs-mbti",
            "https://www.fermatmind.com/en/articles/big-five-personality-test-vs-mbti",
            "https://evil.example/en/articles/big-five-personality-test-vs-mbti",
          ],
        },
      },
      "https://www.fermatmind.com"
    );

    expect(decisions.accepted).toEqual([
      "/zh/articles/big-five-personality-test-vs-mbti",
      "/en/articles/big-five-personality-test-vs-mbti",
      "/zh/articles",
      "/en/articles",
      "/llms.txt",
      "/llms-full.txt",
    ]);
    expect(decisions.rejected).toEqual([{ path: "", reason: "malformed_or_external_url" }]);
  });

  const localeCases = [["en", "en"], ["zh-CN", "zh"], ["zh-TW", "zh-TW"]] as const;

  async function release(content: Record<string, unknown>, paths: string[], urls?: string[]) {
    const response = await POST(new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
      method: "POST",
      body: JSON.stringify({ content, cache_signal: { paths, urls } }),
    }));
    return { status: response.status, receipt: await response.json() };
  }

  it.each(localeCases)("matches the strict native %s article receipt, including path order", async (locale, segment) => {
    const slug = "cache-demo";
    const index = `/${segment}/articles`;
    const paths = [`/${segment}`, index, `${index}/${slug}`, "/llms.txt", "/llms-full.txt", "/sitemap.xml"];
    const additional = locale === "en" ? ["/zh/articles", "/zh/articles/cache-demo"]
      : locale === "zh-CN" ? ["/en/articles", "/en/articles/cache-demo"] : [];
    const tags = [`article-detail:${locale}:${slug}`, `article-seo:${locale}:${slug}`];
    const result = await release({ type: "article", locale, slug }, paths, paths);
    expect(result).toEqual({
      status: 200,
      receipt: { ok: true, revalidated_paths: [...paths, ...additional], rejected_paths: [], invalidated_tags: tags },
    });
    expect(mocks.revalidatePath.mock.calls).toEqual([...paths, ...additional].map(path => [path]));
    expect(mocks.revalidateTag.mock.calls).toEqual(tags.map(tag => [tag, { expire: 0 }]));
  });

  it("matches the old API path receipt during Web-first deployment, with TW tags", async () => {
    const paths = ["/zh", "/zh/articles", "/zh/articles/cache-demo", "/llms.txt", "/llms-full.txt", "/sitemap.xml"];
    const { receipt } = await release({ type: "article", locale: "zh-TW", slug: "cache-demo" }, paths, paths);
    expect(receipt).toEqual({
      ok: true,
      revalidated_paths: [...paths, "/en/articles", "/en/articles/cache-demo"],
      rejected_paths: [],
      invalidated_tags: ["article-detail:zh-TW:cache-demo", "article-seo:zh-TW:cache-demo"],
    });
    expect(mocks.revalidatePath.mock.calls).toEqual(receipt.revalidated_paths.map((path: string) => [path]));
  });

  it.each(localeCases)("revalidates only the canonical %s detail and tag pair", async (locale, segment) => {
    const path = `/${segment}/articles/cache-demo`;
    const content = {
      type: "article", locale, slug: "cache-demo", path_scope: "article_detail_only",
      published_revision_id: 23, content_sha256: "a".repeat(64),
    };
    const { status, receipt } = await release(content, [path]);
    expect(status).toBe(200);
    const tags = [`article-detail:${locale}:cache-demo`, `article-seo:${locale}:cache-demo`];
    expect(receipt).toEqual({ ok: true, revalidated_paths: [path], rejected_paths: [], invalidated_tags: tags });
    expect(mocks.revalidatePath.mock.calls).toEqual([[path]]);
    expect(mocks.revalidateTag.mock.calls).toEqual(tags.map(tag => [tag, { expire: 0 }]));
  });

  it.each([
    ["/zh/articles/cache-demo"],
    ["/zh-TW/articles/another-article"],
    ["https://fermatmind.com/zh-TW/articles/cache-demo"],
    ["/zh-TW/articles/cache-demo", "/sitemap.xml"],
    ["/zh-TW/articles/cache-demo", "/zh-TW/articles/cache-demo"],
  ])("fails closed for a TW exact request with invalid paths %j", async (...paths) => {
    const { status } = await release({
      type: "article", locale: "zh-TW", slug: "cache-demo", path_scope: "article_detail_only",
      published_revision_id: 23, content_sha256: "a".repeat(64),
    }, paths);
    expect(status).toBe(400);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  it.each(localeCases)("revalidates the %s career tag for each native event alias", async (locale, segment) => {
    for (const type of ["job", "career_job", "career_job_detail"]) {
      mocks.revalidatePath.mockClear();
      mocks.revalidateTag.mockClear();
      const path = `/${segment}/career/jobs/cache-demo`;
      const tag = `career-detail:${locale}:cache-demo`;
      const { receipt } = await release({ type, locale, slug: "cache-demo" }, [path], [path]);
      expect(receipt).toEqual({ ok: true, revalidated_paths: [path], rejected_paths: [], invalidated_tags: [tag] });
      expect(mocks.revalidatePath.mock.calls).toEqual([[path]]);
      expect(mocks.revalidateTag.mock.calls).toEqual([[tag, { expire: 0 }]]);
    }
  });

  it("admits existing public routes across the TW sections and resolves entertainment reader aliases", async () => {
    const paths = [
      "/zh-TW",
      "/zh-TW/career/compare",
      "/zh-TW/career-compare/acute-care-nurses-vs-critical-care-nurses",
      "/zh-TW/career/guides",
      "/zh-TW/personality/intp",
      "/zh-TW/personality/big-five",
      "/zh-TW/personality/enneagram",
      "/zh-TW/topics/mbti",
      "/zh-TW/learn/jung-archetypes/sage",
      "/zh-TW/learn/career-planning/career-change-risk-ladder",
      "/zh-TW/tests/eq-test-emotional-intelligence-assessment",
      "/zh-TW/tests/explore/friendship-quiz",
    ];
    const expected = [...paths.slice(0, -1), "/zh-TW/tests/play/friendship-quiz"];
    const { receipt } = await release({ locale: "zh-TW" }, paths, ["/zh-TW/tests/play/friendship-quiz"]);
    expect(receipt).toEqual({ ok: true, revalidated_paths: expected, rejected_paths: [], invalidated_tags: [] });
    expect(mocks.revalidatePath.mock.calls).toEqual(expected.map(path => [path]));
  });

  it("rejects private, unregistered, and protected expansion paths without calling Next cache", async () => {
    const paths = [
      "/zh-TW/tests/explore/unknown-entry",
      "/zh-TW/tests/play/friendship-quiz/questions",
      "/zh-TW/tests/explore/friendship-quiz/take",
      "/zh-TW/tests/explore/friendship-quiz/results/synthetic-saved-result",
      "/zh-TW/tests/explore/seven-sins-virtues-test/results/synthetic-frozen-result",
      "/zh-TW/personality/infj",
      "/zh-TW/personality/enneagram/unregistered",
      "/zh-TW/career-compare/unknown-a-vs-b",
      "/zh-TW/career-compare/electrical-engineers-vs-electricians",
      "/zh-TW/learn/jung-archetypes/not-published",
      "https://fermatmind.com/zh-TW/../zh-TW/articles/cache-demo",
      "https://different.example/zh-TW/articles/cache-demo",
      "/zh/zh-TW/articles/cache-demo",
    ];
    const { receipt } = await release({ locale: "zh-TW" }, paths);
    expect(receipt.revalidated_paths).toEqual([]);
    expect(receipt.rejected_paths).toHaveLength(paths.length);
    expect(receipt.invalidated_tags).toEqual([]);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
    expect(mocks.revalidateTag).not.toHaveBeenCalled();
  });

  it("requires valid content release authentication", async () => {
    mocks.authenticate.mockResolvedValueOnce({ ok: false, status: 401, errorCode: "UNAUTHORIZED", message: "invalid revalidation signature" });
    process.env.CONTENT_RELEASE_REVALIDATE_TOKEN = "release-token";

    const response = await POST(
      new NextRequest("https://fermatmind.com/api/content-release/revalidate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ cache_signal: { paths: ["/zh/articles"] } }),
      })
    );

    expect(response.status).toBe(401);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
