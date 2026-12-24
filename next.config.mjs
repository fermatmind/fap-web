import { migratedPlaySlugs } from "./lib/entertainment/playRoutes.mjs";
import { llmsGeneratorFingerprint } from "./scripts/release/llms-generator-fingerprint.mjs";
import { HTML_LIMITED_BOT_UA_RE } from "next/dist/shared/lib/router/utils/html-bots.js";

/** @type {import('next').NextConfig} */
const apiOrigin = (process.env.NEXT_PUBLIC_API_URL || "https://api.fermatmind.com").replace(/\/$/, "");
const enableSameOriginV03ApiProxy = process.env.NEXT_PUBLIC_USE_SAME_ORIGIN_API_PROXY === "true";
const legacyPathMode = String(process.env.FAP_LEGACY_PATH_MODE || "redirect").trim().toLowerCase();
const enableRootQuizRedirects = legacyPathMode !== "gone";
const remotePatternHostnames = ["**.fermatmind.com"];
const careerAssessmentPreviewOrigin = process.env.CAREER_ASSESSMENT_PREVIEW_ORIGIN || apiOrigin;
const entertainmentPlaySlug = `:slug(${migratedPlaySlugs.join("|")})`;
const helpDetailSlug = ":slug(about|contact|data-deletion|faq|for-business-and-research|payment-refund|privacy-data|result-recovery|team|unlock-failure|used-and-mentioned)";
const relocatedPublicPaths = [
  ["zh", "/tests/jung-archetypes/sample", "/reports/samples/archetypes"],
  ["en|zh|zh-TW", "/tests/holland-career-interest-test-riasec/sample", "/reports/samples/holland"],
  ["en|zh|zh-TW", "/holland-test/pdf-download", "/career/interest-worksheet"],
  ["en|zh|zh-TW", "/tests/explore/career-match", "/career/match"],
];

const publicV05ApiProxySources = [
  "/api/v0.5/articles",
  "/api/v0.5/articles/:slug",
  "/api/v0.5/articles/:slug/seo",
  "/api/v0.5/career-guides",
  "/api/v0.5/career-guides/:slug",
  "/api/v0.5/career-guides/:slug/seo",
  "/api/v0.5/career-jobs",
  "/api/v0.5/career-jobs/:slug",
  "/api/v0.5/career-jobs/:slug/seo",
  "/api/v0.5/career-recommendations/mbti",
  "/api/v0.5/career-recommendations/mbti/:type",
  "/api/v0.5/content-pages/:slug",
  "/api/v0.5/foundation/giving-records",
  "/api/v0.5/foundation/giving-records/:recordCode",
  "/api/v0.5/foundation/giving-records/months",
  "/api/v0.5/foundation/giving-records/months/:yearMonth",
  "/api/v0.5/landing-surfaces/:surfaceKey",
  "/api/v0.5/personality",
  "/api/v0.5/personality/mbti/trait-explanations",
  "/api/v0.5/personality/comparisons/:slug",
  "/api/v0.5/personality/:slug",
  "/api/v0.5/personality/:slug/desktop-clone",
  "/api/v0.5/personality/:slug/result-intro",
  "/api/v0.5/personality/:slug/seo",
  "/api/v0.5/support/articles",
  "/api/v0.5/support/articles/:slug",
  "/api/v0.5/support/guides",
  "/api/v0.5/support/guides/:slug",
  "/api/v0.5/topics",
  "/api/v0.5/topics/:slug",
  "/api/v0.5/topics/:slug/seo",
  "/api/v0.5/career/datasets/occupations",
  "/api/v0.5/career/datasets/occupations/method",
  "/api/v0.5/career/directory",
  "/api/v0.5/career/family/:slug",
  "/api/v0.5/career/first-wave/discoverability-manifest",
  "/api/v0.5/career/first-wave/jobs/:slug/next-step-links",
  "/api/v0.5/career/first-wave/launch-tier",
  "/api/v0.5/career/first-wave/readiness",
  "/api/v0.5/career/first-wave/recommendations/mbti/:type/companion-links",
  "/api/v0.5/career/jobs",
  "/api/v0.5/career/jobs/:slug",
  "/api/v0.5/career/jobs/:slug/explainability",
  "/api/v0.5/career/launch-governance-closure",
  "/api/v0.5/career/recommendations/mbti",
  "/api/v0.5/career/recommendations/mbti/:type",
  "/api/v0.5/career/recommendations/mbti/:type/explainability",
  "/api/v0.5/career/resolve",
  "/api/v0.5/career/runtime-config",
  "/api/v0.5/career/search",
  "/api/v0.5/career/shortlist",
  "/api/v0.5/career/shortlist/state",
  "/api/v0.5/career/transition-preview",
];
const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
];
const privateNoindexHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nocache" },
  { key: "Cache-Control", value: "private, no-store, max-age=0, must-revalidate" },
  { key: "Referrer-Policy", value: "no-referrer" },
];
// Exact legacy URLs observed in GSC 404 samples. Keep this list narrow; remove
// entries in the same PR that introduces a real same-locale replacement page.
const gscLegacyRedirects = [
  {
    source: "/:locale(en|zh)/career/industries/design",
    destination: "/:locale/career/industries/arts-and-design",
    permanent: true,
  },
  {
    source: "/:locale(en|zh)/career/industries/technology",
    destination: "/:locale/career/industries/computer-and-information-technology",
    permanent: true,
  },
  {
    source: "/support",
    destination: "/zh/support",
    permanent: true,
  },
  {
    source: "/en/career/tests/riasec",
    destination: "/en/tests/holland-career-interest-test-riasec",
    permanent: true,
  },
  {
    source: "/zh/career/tests/riasec",
    destination: "/zh/tests/holland-career-interest-test-riasec",
    permanent: true,
  },
  ...["en", "zh", "zh-TW"].flatMap(locale => [
    ["lawyer", "lawyers"],
    ["industrial-designer", "industrial-designers"],
    ["data-scientist", "data-scientists"],
    ["sales-manager", "sales-managers"],
    ["lathe-and-turning-machine-setters-operators-and-tenders-metal-and-plastic",
      "lathe-and-turning-machine-tool-setters-operators-and-tenders-metal-and-plastic"],
  ].map(([alias, slug]) => ({
    source: `/${locale}/career/jobs/${alias}`,
    destination: `/${locale}/career/jobs/${slug}`,
    permanent: true,
  }))),
  // Only observed legacy URLs. Current occupational scope takes precedence
  // over a similar slug or a shared SOC code.
  ...[
    ["/zh/career/jobs/operations-manager", "/zh/career/jobs/general-and-operations-managers"],
    ["/en/career/jobs/ui-ux-designer", "/en/career/jobs/web-and-digital-interface-designers"],
    ["/en/career/jobs/operations-manager", "/en/career/jobs/general-and-operations-managers"],
    ["/en/career/jobs/audiovisual-equipment-technicians", "/en/career/jobs/audio-and-video-technicians"],
    ["/zh/career/jobs/grinding-lapping-polishing-and-buffing-machine-tool-operators", "/zh/career/jobs/grinding-lapping-polishing-and-buffing-machine-tool-setters-operators-and-tenders-metal-and-plastic"],
    ["/zh/career/jobs/financial-planner", "/zh/career/jobs/personal-financial-advisors"],
    ["/zh/career/jobs/claims-adjusters-examiners-and-investigators", "/zh/career/jobs/claims-adjusters-appraisers-examiners-and-investigators"],
    ["/zh/career/jobs/bindery-workers", "/zh/career/jobs/print-binding-and-finishing-workers"],
    ["/zh/career/jobs/audiovisual-equipment-technicians", "/zh/career/jobs/audio-and-video-technicians"],
    ["/en/career/jobs/investment-analyst", "/en/career/jobs/financial-and-investment-analysts"],
    ["/en/career/jobs/electro-mechanical-and-mechatronics-technologists-and-technicians", "/en/career/jobs/electro-mechanical-technicians"],
  ].map(([source, destination]) => ({ source, destination, permanent: true })),
  // The two tracks share a Web Developers page. Avoid a permanent merge
  // because front-end and back-end engineering can extend beyond web work.
  ...[
    ["/zh/career/jobs/backend-engineer", "/zh/career/jobs/web-developers"],
    ["/en/career/jobs/frontend-engineer", "/en/career/jobs/web-developers"],
  ].map(([source, destination]) => ({ source, destination, permanent: false })),
  {
    source: "/zh-TW/tests/iq-test-intelligence-quotient-test",
    destination: "/zh-TW/tests/iq-test-intelligence-quotient-assessment",
    permanent: true,
  },
  // Public documentation only. Keep language fallbacks and file availability temporary.
  ...["", "/en", "/zh", "/zh-TW"].flatMap(prefix => {
    const source = prefix + "/datasets/occupations";
    const destination = (prefix.startsWith("/zh") ? "/zh" : "/en") + "/datasets/occupations";
    return [
      ...(source === destination ? [] : ["", "/method"].map(suffix => ({
        source: source + suffix, destination: destination + suffix, permanent: prefix === "",
      }))),
      { source: source + "/license", destination: destination + "#license", permanent: prefix !== "/zh-TW" },
      { source: source + "/download", destination: destination + "#download", permanent: false },
    ];
  }),
];

// These ten routes are redirect-only aliases in both locale authorities. Use an
// explicit 301 (not Next's `permanent: true` 308) so their historical SEO
// signal converges on the backend-locked canonical target in one hop.
const bigFiveLegacyExact301Redirects = [
  ["high-openness", "openness-high"],
  ["low-openness", "openness-low"],
  ["high-conscientiousness", "conscientiousness-high"],
  ["low-conscientiousness", "conscientiousness-low"],
  ["high-extraversion", "extraversion-high"],
  ["low-extraversion", "extraversion-low"],
  ["high-agreeableness", "agreeableness-high"],
  ["low-agreeableness", "agreeableness-low"],
  ["high-neuroticism", "neuroticism-high"],
  ["emotional-stability", "neuroticism-low"],
].flatMap(([legacySlug, canonicalSlug]) =>
  ["zh", "en"].map((locale) => ({
    source: `/${locale}/personality/big-five/${legacySlug}`,
    destination: `/${locale}/personality/big-five/${canonicalSlug}`,
    statusCode: 301,
  }))
);

// Both INTJ readers cover the same design comparison in their own locale.
const intjCareerExplorationRedirects = ["zh", "en"].map((locale) => ({
  source: `/${locale}/career/recommendations/mbti/intj`,
  destination: `/${locale}/personality/intj#intj-career-exploration`,
  statusCode: 301,
}));

// Verified historical test identities. Root /tests has always selected English;
// strip only these observed suffixes and redirect straight to the public detail.
const historicalTestExact301Redirects = [
  ["/en/tests/mbti-personality-test-16-personality-types-MBTI", "mbti-personality-test-16-personality-types"],
  ["/tests/mbti-personality-test-16-personality-types-MBTI", "mbti-personality-test-16-personality-types"],
  ["/tests/big-five-personality-test-ocean-model-大五人格", "big-five-personality-test-ocean-model"],
  ["/tests/enneagram-personality-test-nine-types-九型人格", "enneagram-personality-test-nine-types"],
  ["/tests/eq-test-emotional-intelligence-assessment-情商测试", "eq-test-emotional-intelligence-assessment"],
  ["/tests/holland-career-interest-test-riasec-霍兰德职业兴趣测试", "holland-career-interest-test-riasec"],
  ["/tests/iq-test-intelligence-quotient-assessment-智商测试", "iq-test-intelligence-quotient-assessment"],
].map(([source, canonicalSlug]) => ({
  source: encodeURI(source),
  destination: `/en/tests/${canonicalSlug}`,
  statusCode: 301,
}));

const nextConfig = {
  ...(process.env.NODE_ENV === "development" ? { serverExternalPackages: ["@playwright/test", "playwright", "playwright-core"] } : {}),
  env: { FERMATMIND_LLMS_FULL_GENERATOR_VERSION: llmsGeneratorFingerprint() },
  // Keep canonical and hreflang in Google's initial head without replacing Next's bot defaults.
  htmlLimitedBots: new RegExp(`${HTML_LIMITED_BOT_UA_RE.source}|Googlebot`, HTML_LIMITED_BOT_UA_RE.flags),
  agentRules: false,
  output: "standalone",
  // Only warm the selected route modules in instrumentation.ts on standalone startup.
  experimental: { preloadEntriesOnStart: false },
  // CI typechecks test sources separately; standalone builds check the application.
  typescript: { tsconfigPath: "tsconfig.build.json" },
  outputFileTracingIncludes: {
    "/api/internal/site-traffic": ["./scripts/ops/site-traffic-worker.mjs"],
    "/**/career-compare/**/*": ["./content/career-comparisons/*/zh-CN.md", "./content/career-comparisons/*/zh-TW.md", "./content/career-comparisons/*/en.md"],
    "/*": ["./node_modules/.pnpm/@swc+helpers@*/node_modules/@swc/helpers/**/*"],
  },
  outputFileTracingExcludes: {
    // This route reads the aggregate snapshot at runtime, outside the release.
    "/api/internal/site-traffic": ["./content/**/*", "./patches/**/*"],
    "/*": [
      "./content/career-comparisons/**/*.json",
      "./content/career-comparisons/README.md",
      // Career94 preview tracing can match these statically bundled sources.
      "./content/career94/**/*.json",
      "./content/career-recommendation/**/*.json",
      "./AGENTS.md",
      "./CONTRIBUTING.md",
      "./README.md",
      "./app/**/*",
      "./components/**/*",
      // Encyclopedia sources are bundled by static imports. Keep the raw tree out of standalone.
      "./core-encyclopedia-kb/**/*",
      "./deploy/**/*",
      "./docs/**/*",
      "./ecosystem.config.cjs",
      "./eslint.config.mjs",
      "./fap-web-homepage-local.png",
      "./hooks/**/*",
      // Standalone runs the compiled .next/server hook, never its TypeScript sources.
      "./instrumentation.ts",
      "./instrumentation.node.ts",
      "./lib/**/*",
      "./next-sitemap.config.js",
      "./next.config.mjs",
      // The Hong Kong card renderer is deployed independently of the web application.
      "./ops/cards-preview/**/*",
      "./playwright.config.ts",
      "./playwright.visual.config.ts",
      "./pnpm-lock.yaml",
      "./postcss.config.mjs",
      "./proxy.ts",
      "./scripts/**/*",
      "./test-results/**/*",
      "./tests/**/*",
      "./tsconfig.build.json",
      "./tsconfig.json",
      "./tsconfig.tsbuildinfo",
      "./vitest.config.ts",
      "./vitest.setup.ts",
    ],
  },
  staticPageGenerationTimeout: 240,
  assetPrefix: undefined,
  images: {
    remotePatterns: remotePatternHostnames.map((hostname) => ({
      protocol: "https",
      hostname,
    })),
  },
  async headers() {
    const value = "noindex, nofollow, noarchive";
    return [
      {
        source: "/models/ai-suite/v/:digest([a-f0-9]{64})/:asset*",
        headers: [{key: "Cache-Control", value: "public, max-age=31536000, immutable"}],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "staging.fermatmind.com" }],
        headers: [{ key: "X-Robots-Tag", value }],
      },
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:locale(en|zh|zh-TW)/tests/explore/:tool(ai-attractiveness-test|ai-face-shape-detector|ai-color-analysis|ai-age-guesser)",
        headers: [
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Content-Security-Policy", value: "connect-src 'self' blob:; img-src 'self' blob: data:; frame-src 'none'; worker-src 'self' blob:; form-action 'none'; object-src 'none'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; font-src 'self' data:; base-uri 'self'" },
        ],
      },
      {
        source: "/result/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/:locale(en|zh|zh-TW)/email/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/result/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/result/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/orders/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/orders/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/orders/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/history/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/history/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/history/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/pay/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/pay/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/pay/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/payment/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/payment/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/payment/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/share/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/en/share/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/zh/share/:path*",
        headers: privateNoindexHeaders,
      },
      {
        source: "/tests/:slug/take",
        headers: [{ key: "X-Robots-Tag", value }],
      },
      {
        source: "/en/tests/:slug/take",
        headers: [{ key: "X-Robots-Tag", value }],
      },
      {
        source: "/zh/tests/:slug/take",
        headers: [{ key: "X-Robots-Tag", value }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.fermatmind.com" }],
        destination: "https://fermatmind.com/:path*",
        permanent: true,
      },
      // The retired experiment and today's questionnaire share a topic, not result IDs.
      {
        source: "/:locale(en|zh)/fun/sbti",
        destination: "/:locale/tests/explore/sbti-test",
        permanent: false,
      },
      ...historicalTestExact301Redirects,
      ...["iq30", "iq40"].flatMap(sample => ["", "/report.pdf"].map(suffix => ({
        source: `/:locale(en|zh|zh-TW)/reports/samples/${sample}${suffix}`,
        destination: "/:locale/reports/samples/iq52",
        permanent: true,
      }))),
      {
        source: `/:locale(en|zh|zh-TW)/tests/play/${entertainmentPlaySlug}/:path*`,
        destination: "/:locale/tests/explore/:slug/:path*",
        permanent: true,
      },
      {
        source: "/zh-TW/tests/play",
        destination: "/zh-TW/tests/explore",
        permanent: true,
      },
      {
        source: `/:locale(en|zh|zh-TW)/help/${helpDetailSlug}`,
        destination: "/:locale/support/:slug",
        permanent: true,
      },
      ...relocatedPublicPaths.map(([locales, legacy, current]) => ({
        source: `/:locale(${locales})${legacy}`,
        destination: `/:locale${current}`,
        permanent: true,
      })),
      {
        source: "/:locale(en|zh|zh-TW)/career/assessment/sample",
        destination: "/:locale/reports/samples/career94",
        permanent: true,
      },
      {
        source: "/holland-test/pdf-download",
        destination: "/zh/career/interest-worksheet",
        permanent: true,
      },
      ...[
        ["jungian-archetype", "jung-archetypes"],
      ].flatMap(([legacy, current]) => ["", "/take"].map((suffix) => ({
        source: `/:locale(en|zh)/tests/explore/${legacy}${suffix}`,
        destination: suffix ? `/:locale/tests/${current}${suffix}` : "/:locale/tests/jung-test",
        permanent: true,
      }))),
      ...["jung-archetypes"].map((slug) => ({
        source: `/:locale(en|zh|zh-TW)/tests/${slug}`,
        destination: "/:locale/tests/jung-test",
        permanent: true,
      })),
      ...intjCareerExplorationRedirects,
      {
        source: "/tests",
        destination: "/en/tests",
        permanent: true,
      },
      {
        source: "/tests/:path*",
        destination: "/en/tests/:path*",
        permanent: true,
      },
      {
        source: "/test",
        destination: "/en/tests",
        permanent: true,
      },
      {
        source: "/test/:path*",
        destination: "/en/tests/:path*",
        permanent: true,
      },
      {
        source: "/:locale(en|zh)/career/jobs",
        destination: "/:locale/career",
        permanent: true,
      },
      {
        source: "/zh/tests/enneagram-personality-test",
        destination: "/zh/tests/enneagram-personality-test-nine-types",
        permanent: true,
      },
      ...bigFiveLegacyExact301Redirects,
      // Redirect legacy /big-five/ paths (missing /personality/ prefix) to canonical /personality/big-five/
      {
        source: "/:locale(en|zh)/big-five/:path*",
        destination: "/:locale/personality/big-five/:path*",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/zh/privacy",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/zh/terms",
        permanent: true,
      },
      {
        source: "/help",
        destination: "/zh/support",
        permanent: true,
      },
      {
        source: "/en/help",
        destination: "/en/support",
        permanent: true,
      },
      {
        source: "/zh/help",
        destination: "/zh/support",
        permanent: true,
      },
      {
        source: "/help/about",
        destination: "/en/support",
        permanent: true,
      },
      {
        source: "/help/used-and-mentioned",
        destination: "/en/support",
        permanent: true,
      },
      {
        source: "/help/team",
        destination: "/en/support",
        permanent: true,
      },
      {
        source: "/en/help/method-boundaries",
        destination: "/en/method-boundaries",
        permanent: true,
      },
      {
        source: "/zh/help/method-boundaries",
        destination: "/zh/method-boundaries",
        permanent: true,
      },
      {
        source: "/en/results",
        destination: "/en/results/lookup",
        permanent: true,
      },
      {
        source: "/zh/results",
        destination: "/zh/results/lookup",
        permanent: true,
      },
      {
        source: "/en/order/lookup",
        destination: "/en/orders/lookup",
        permanent: true,
      },
      {
        source: "/zh/order/lookup",
        destination: "/zh/orders/lookup",
        permanent: true,
      },
      {
        source: "/careers",
        destination: "/zh/careers",
        permanent: true,
      },
      {
        source: "/refund",
        destination: "/en/support/payment-refund",
        permanent: true,
      },
      {
        source: "/en/refund",
        destination: "/en/support/payment-refund",
        permanent: true,
      },
      {
        source: "/zh/refund",
        destination: "/zh/support/payment-refund",
        permanent: true,
      },
      {
        source: "/:locale(en|zh|zh-TW)/career/assessment",
        destination: "/:locale/tests/career-planning-and-work-style-test",
        permanent: true,
      },
      {
        source: "/:locale(en|zh|zh-TW)/tests/explore/disc",
        destination: "/:locale/tests/disc-behavioral-style-test",
        permanent: true,
      },
      ...gscLegacyRedirects,
      ...(enableRootQuizRedirects
        ? [
            {
              source: "/quiz",
              destination: "/en/tests",
              permanent: true,
            },
            {
              source: "/quiz/:slug",
              destination: "/en/tests/:slug",
              permanent: true,
            },
          ]
        : []),
      {
        source: "/sitemap-en.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
      {
        source: "/sitemap-zh.xml",
        destination: "/sitemap.xml",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Same-origin path rewrites avoid NextURL normalizing a loopback origin.
        ...[
          "/tests/explore/seven-sins-virtues-test",
          "/tests/explore/seven-sins-virtues-test/take",
          "/tests/explore/seven-sins-virtues-test/results/:guide(recognition-reading|resources-reading|desire-boundaries-reading|comparison-reading|rewards-reading|anger-reading|starting-rest-reading)",
          "/articles/seven-deadly-sins-and-seven-virtues",
        ].map(suffix => ({
          source: `/:lang(es|pt|de|fr|it|id|tr|pl|ja|ko|th|vi|ru|ar)${suffix}`,
          destination: `/sins-local/:lang${suffix.split("(", 1)[0]}`,
          has: [{ type: "header", key: "x-sins-local-path", value: "/.+" }],
        })),
        ...["", "/take"].map(suffix => ({
          source: `/:locale(en|zh|zh-TW)/tests/explore/${entertainmentPlaySlug}${suffix}`,
          destination: `/:locale/ad-placement${suffix ? "/answer" : ""}/play/:slug${suffix}`,
          has: [{ type: "header", key: "x-fermat-entertainment-ad", value: "enabled|preview" }],
        })),
        {
          source: `/:locale(en|zh|zh-TW)/tests/explore/${entertainmentPlaySlug}/:stage*`,
          destination: "/:locale/ad-placement/play/:slug/:stage*",
          has: [{ type: "header", key: "x-fermat-entertainment-ad", value: "enabled|preview" }],
        },
        {
          source: `/:locale(en|zh|zh-TW)/tests/explore/${entertainmentPlaySlug}/:path*`,
          destination: "/:locale/tests/play/:slug/:path*",
        },
        {
          source: "/zh-TW/tests/explore",
          destination: "/zh-TW/ad-placement/directory",
          has: [{ type: "header", key: "x-fermat-entertainment-ad", value: "enabled|preview" }],
        },
        { source: "/zh-TW/tests/explore", destination: "/zh-TW/tests/play" },
        ...relocatedPublicPaths.map(([locales, legacy, current]) => ({
          source: `/:locale(${locales})${current}`,
          destination: `/:locale${legacy}`,
        })),
        // Use a relative rewrite after proxy.ts assigns the trusted placement header.
        ...["", "/take"].map(suffix => ({
          source: `/:locale(en|zh|zh-TW)/tests/:collection(play|explore)/:slug${suffix}`,
          destination: `/:locale/ad-placement${suffix ? "/answer" : ""}/:collection/:slug${suffix}`,
          has: [{ type: "header", key: "x-fermat-entertainment-ad", value: "enabled|preview" }],
        })),
        {
          source: "/:locale(en|zh|zh-TW)/tests/:collection(play|explore)/:slug/results/:profile",
          destination: "/:locale/ad-placement/:collection/:slug/results/:profile",
          has: [{ type: "header", key: "x-fermat-entertainment-ad", value: "enabled|preview" }],
        },
        ...(enableSameOriginV03ApiProxy
          ? [
              {
                source: "/api/v0.3/:path*",
                destination: `${apiOrigin}/api/v0.3/:path*`,
              },
            ]
          : []),
        ...(process.env.NODE_ENV === "development" || enableSameOriginV03ApiProxy
          ? [
              "/api/v0.5/career-assessment/questions",
              "/api/v0.5/career-assessment/score",
              "/api/v0.5/career-assessment/complimentary-report",
              "/api/v0.5/career-assessment/results/:path*",
            ].map(source => ({
              source,
              destination: `${careerAssessmentPreviewOrigin}${source}`,
            }))
          : []),
        ...publicV05ApiProxySources.map((source) => ({
          source,
          destination: `${apiOrigin}${source}`,
        })),
      ],
    };
  },
};

export default nextConfig;
