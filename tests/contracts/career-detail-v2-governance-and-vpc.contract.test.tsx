import detailPilot from "@/lib/career/api/detailPilot.json";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CareerDisplaySurface } from "@/components/career/display/CareerDisplaySurface";
import {
  resolveCareerInternalApiOrigin,
  resolveCareerPublicApiTransport,
  sanitizeCareerTransportMessage,
} from "@/lib/career/api/careerInternalTransport";
import {
  CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION,
  fetchCareerJobBundle,
} from "@/lib/career/api/fetchCareerJobBundle";
import {
  CAREER_PAGE_LIGHTWEIGHT_CONTRACT,
  careerPageFaq,
  careerPageHasPublicBody,
  normalizeCareerPage,
} from "@/lib/career/careerPage";
import { buildCareerPageDisplaySurface, careerDisplayIdentity } from "@/lib/career/pageDisplay";
import {
  hasVerifiedReciprocalLocale,
  normalizeCareerPublicGovernance,
  normalizeVerifiedLocales,
} from "@/lib/career/publicGovernance";
import { publishedCareerPage } from "@/tests/fixtures/career-page/publishedCareerPage";

function buildLightweightV2FromV1(v1: Record<string, unknown>): Record<string, unknown> {
  const v2 = structuredClone(v1);
  v2.contract_version = CAREER_PAGE_LIGHTWEIGHT_CONTRACT;
  const content = v2.content as Record<string, unknown>;
  delete content.hero;
  delete content.seo;
  const display = v2.display as { native_items?: Array<{ id: string }> } | undefined;
  const nativeIds = new Set((display?.native_items ?? []).map((n) => n.id));
  const blocks = content.blocks as Array<{
    id: string;
    items: Array<Record<string, unknown>>;
  }>;
  for (const block of blocks) {
    const compacted: Array<Record<string, unknown>> = [];
    const seen = new Set<string>();
    for (const item of block.items) {
      const id = String(item.id ?? "");
      const type = String(item.type ?? "");
      const availability = String(item.availability ?? "");
      if (availability !== "available" || type === "sources" || type === "faq" || item.copy_key === "career.item.recruitment-signals" || nativeIds.has(id)) {
        compacted.push(item);
        continue;
      }
      const key = `${String(item.copy_key ?? "")}|${type}`;
      if (seen.has(key)) continue;
      seen.add(key);
      compacted.push({
        id: item.id,
        copy_key: item.copy_key,
        type: item.type,
        availability: item.availability,
        data: { _projected_in_display: true },
      });
    }
    block.items = compacted;
  }
  return v2;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

// Load the published fixture under its transport budget, separate from the render assertion.
const v1Raw = (await publishedCareerPage("zh")) as unknown as Record<string, unknown>;

describe("AN-P3: Career detail v2 lightweight projection parity", () => {
  it("renders byte-for-byte identical HTML for career.detail.page.v2 vs v1 while stripping duplicate block prose", () => {
    const v2Raw = buildLightweightV2FromV1(v1Raw);

    const v1JsonSize = Buffer.byteLength(JSON.stringify(v1Raw));
    const v2JsonSize = Buffer.byteLength(JSON.stringify(v2Raw));
    expect(v2JsonSize).toBeLessThan(v1JsonSize);

    const v1Page = normalizeCareerPage(v1Raw, "zh", "accountants-and-auditors");
    const v2Page = normalizeCareerPage(v2Raw, "zh", "accountants-and-auditors");
    expect(v1Page).not.toBeNull();
    expect(v2Page).not.toBeNull();

    expect(careerPageHasPublicBody(v2Page!)).toBe(careerPageHasPublicBody(v1Page!));
    expect(careerPageFaq(v2Page!)).toEqual(careerPageFaq(v1Page!));

    const identity = careerDisplayIdentity("accountants-and-auditors", { crosswalks: [] });
    const ctaHref = "/zh/tests/holland-career-interest-test-riasec";
    const s1 = buildCareerPageDisplaySurface(v1Page!, identity, ctaHref);
    const s2 = buildCareerPageDisplaySurface(v2Page!, identity, ctaHref);

    const html1 = renderToStaticMarkup(<CareerDisplaySurface surface={s1} />);
    const html2 = renderToStaticMarkup(<CareerDisplaySurface surface={s2} />);
    expect(html2).toBe(html1);
  });

  it("rejects projected stubs on v1 payloads (fail-closed)", () => {
    const actors = JSON.parse(
      readFileSync(`${process.cwd()}/tests/fixtures/career-page/actors.zh-CN.json`, "utf8"),
    );
    const tampered = structuredClone(actors);
    tampered.content.blocks[0].items[0].data = { _projected_in_display: true };
    expect(normalizeCareerPage(tampered, "zh", "actors")).toBeNull();
  });
});

describe("AN-P3: Three mandatory public governance fields", () => {
  const validSha = "a".repeat(64);

  it("defaults safely when fields are absent from older API responses", () => {
    const gov = normalizeCareerPublicGovernance({});
    expect(gov).toEqual({
      publishStatus: "unknown",
      aiLinkEligible: false,
      verifiedLocales: [],
      qualificationBinding: null,
    });
  });

  it("enforces strict boolean ai_link_eligible and exact fingerprint/entity/locale binding", () => {
    // String "true" MUST never be treated as boolean true
    expect(
      normalizeCareerPublicGovernance({
        publish_status: "published",
        ai_link_eligible: "true",
        qualification_binding: {
          entity_id: "actors",
          locale: "en",
          content_version: "career.detail.page.v2",
          content_fingerprint: validSha,
        },
      }).aiLinkEligible,
    ).toBe(false);

    // Valid published + boolean true + matching binding => true
    const ok = normalizeCareerPublicGovernance(
      {
        publish_status: "published",
        ai_link_eligible: true,
        verified_locales: ["zh-CN", "en", "zh-TW", "zh"],
        qualification_binding: {
          entity_id: "actors",
          locale: "zh-CN",
          content_version: "career.detail.page.v2",
          content_fingerprint: validSha,
        },
      },
      { entityId: "actors", locale: "zh", contentFingerprint: validSha, contentVersion: "career.detail.page.v2" },
    );
    expect(ok.publishStatus).toBe("published");
    expect(ok.aiLinkEligible).toBe(true);
    const previous = {
      publish_status: "published", ai_link_eligible: true,
      qualification_binding: { entity_id: "actors", locale: "zh", content_version: "v1", content_fingerprint: validSha },
    };
    expect(normalizeCareerPublicGovernance(previous).aiLinkEligible).toBe(false);
    expect(normalizeCareerPublicGovernance(previous, {
      entityId: "actors", locale: "zh", contentFingerprint: validSha, contentVersion: "v2",
    }).aiLinkEligible).toBe(false);
    expect(ok.verifiedLocales).toEqual(["en", "zh", "zh-TW"]);

    // Fingerprint drift forces aiLinkEligible to false
    const drifted = normalizeCareerPublicGovernance(
      {
        publish_status: "published",
        ai_link_eligible: true,
        qualification_binding: {
          entity_id: "actors",
          locale: "zh-CN",
          content_version: "career.detail.page.v2",
          content_fingerprint: validSha,
        },
      },
      { entityId: "actors", locale: "zh", contentFingerprint: "b".repeat(64) },
    );
    expect(drifted.aiLinkEligible).toBe(false);

    // Withdrawn or unknown publish_status forces aiLinkEligible to false
    expect(
      normalizeCareerPublicGovernance({
        publish_status: "withdrawn",
        ai_link_eligible: true,
        qualification_binding: {
          entity_id: "actors",
          locale: "en",
          content_version: "career.detail.page.v2",
          content_fingerprint: validSha,
        },
      }).aiLinkEligible,
    ).toBe(false);
  });

  it("normalizes and deduplicates API vs URL locale codes and verifies reciprocal locales", () => {
    expect(normalizeVerifiedLocales(["zh-TW", "zh-CN", "zh", "en", "ja"])).toEqual([
      "en",
      "zh",
      "zh-TW",
      "ja",
    ]);
    const gov = normalizeCareerPublicGovernance({
      publish_status: "published",
      verified_locales: ["en", "zh-CN"],
    });
    expect(hasVerifiedReciprocalLocale(gov, "en", "zh", true)).toBe(true);
    expect(hasVerifiedReciprocalLocale(gov, "en", "zh-TW", true)).toBe(false);
    expect(hasVerifiedReciprocalLocale(gov, "en", "zh", false)).toBe(false);
  });
});

describe("AN-P3 / CAR-03B: Server-only VPC internal API transport adapter", () => {
  it("defaults to public API origin when internal env var is unset", () => {
    const res = resolveCareerPublicApiTransport("/v0.5/career/jobs/actors?locale=en", {
      NODE_ENV: "production",
    });
    expect(res.transportMode).toBe("public");
    expect(res.url).toContain("/api/v0.5/career/jobs/actors?locale=en");
  });

  it("accepts valid HTTPS DNS hostname on server runtime, refuses browser runtime, and rejects raw IPs or HTTP in production", () => {
    // Browser context (jsdom window defined) MUST NEVER resolve VPC internal origin
    expect(
      resolveCareerPublicApiTransport("/v0.5/career/jobs/actors", {
        NODE_ENV: "production",
        FERMAT_CAREER_INTERNAL_API_ORIGIN: "https://api-vpc.fermatmind.internal",
      }).transportMode,
    ).toBe("public");

    // Server context (window undefined)
    vi.stubGlobal("window", undefined);

    const valid = resolveCareerPublicApiTransport("/v0.5/career/jobs/actors", {
      NODE_ENV: "production",
      FERMAT_CAREER_INTERNAL_API_ORIGIN: "https://api-vpc.fermatmind.internal",
    });
    expect(valid).toEqual({
      url: "https://api-vpc.fermatmind.internal/api/v0.5/career/jobs/actors",
      transportMode: "vpc_internal",
    });

    // Rejects raw IP literal (preserves SNI & TLS cert validation)
    expect(
      resolveCareerInternalApiOrigin({
        NODE_ENV: "production",
        FERMAT_CAREER_INTERNAL_API_ORIGIN: "https://172.16.0.10",
      }),
    ).toBeNull();

    // Rejects plain HTTP in production
    expect(
      resolveCareerInternalApiOrigin({
        NODE_ENV: "production",
        FERMAT_CAREER_INTERNAL_API_ORIGIN: "http://api-vpc.fermatmind.internal",
      }),
    ).toBeNull();

    // Sanitizes internal origin from error messages
    expect(
      sanitizeCareerTransportMessage("fetch failed https://api-vpc.fermatmind.internal/api/v0.5/career/jobs/actors", {
        NODE_ENV: "production",
        FERMAT_CAREER_INTERNAL_API_ORIGIN: "https://api-vpc.fermatmind.internal",
      }),
    ).toBe("fetch failed [career-internal-api]/api/v0.5/career/jobs/actors");
  });

  it("keeps a successful detail read when timing output fails", async () => {
    vi.stubGlobal("window", undefined);
    vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-21T17:00:00+08:00"));
    const logger = vi.spyOn(console, "info").mockImplementation(() => { throw new Error("log unavailable"); });
    const payload = { bundle_kind: "career_job_detail", identity: { canonical_slug: "paperhangers" } };
    vi.stubGlobal("fetch", async () => Response.json(payload));
    try {
      expect(await fetchCareerJobBundle({ slug: "paperhangers", locale: "en", pageRequestId: "detail" })).toEqual(payload);
      expect(logger).toHaveBeenCalledWith(expect.stringContaining("career_v2_canary"));
    } finally {
      vi.restoreAllMocks();
    }
  });

  it("covers the same 1046 canonical detail slugs in each of three locales", () => {
    expect(Object.keys(detailPilot).sort()).toEqual(["en", "zh-CN", "zh-TW"]);
    for (const pages of Object.values(detailPilot)) {
      expect(pages.length).toBe(1046);
      expect(pages).toEqual(detailPilot.en);
      expect(new Set(pages).size).toBe(pages.length);
    }
  });

  it("limits v2 to canonical detail requests and respects v1 rollback", async () => {
    vi.stubEnv("FERMAT_CAREER_DETAIL_PROJECTION_CONTRACT", "");
    vi.stubGlobal("window", undefined);
    const urls: string[] = [];
    vi.stubGlobal("fetch", async (input: RequestInfo | URL) => {
      urls.push(String(input));
      return Response.json({ bundle_kind: "career_job_detail" });
    });
    const base = { slug: "paperhangers", locale: "en" };
    const detail = { ...base, pageRequestId: "server-detail" };
    const slug = detailPilot["zh-CN"][0];
    expect(slug).toBeTruthy();
    for (const locale of ["zh", "en", "unknown"]) await fetchCareerJobBundle({ ...detail, slug, locale });
    await fetchCareerJobBundle(base);
    for (const locale of ["zh", "zh-TW", "en"]) await fetchCareerJobBundle({ ...detail, locale });
    await fetchCareerJobBundle({ ...detail, slug: "medical-scientists" });
    await fetchCareerJobBundle({ ...detail, slug: "unknown-job-not-in-inventory" });
    await fetchCareerJobBundle({ ...detail, projectionContract: "career.detail.page.v1" });
    vi.stubEnv("FERMAT_CAREER_DETAIL_PROJECTION_CONTRACT", "career.detail.page.v1");
    await fetchCareerJobBundle(detail);
    expect(urls.map(url => url.includes("projection_contract=career.detail.page.v2")))
      .toEqual([true, true, false, false, true, true, true, true, false, false, false]);
  });

  it("supports opting into career.detail.page.v2 via projectionContract or server env", async () => {
    const requestedUrls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        requestedUrls.push(String(input));
        return new Response(
          JSON.stringify({
            bundle_kind: "career_job_detail",
            bundle_version: CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION,
            identity: { canonical_slug: "actors" },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }),
    );

    const res = await fetchCareerJobBundle({
      locale: "en",
      slug: "actors",
      projectionContract: CAREER_DETAIL_LIGHTWEIGHT_PROJECTION_VERSION,
    });
    expect(res?.bundle_version).toBe("career.detail.page.v2");
    expect(requestedUrls[0]).toContain("projection_contract=career.detail.page.v2");
  });
});
