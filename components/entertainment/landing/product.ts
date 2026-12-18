/** Public ownership only. An invitation or a personal result is never a publication. */
const blogTopics = [
  "site_comparison",
  "cross_test_comparison",
  "single_meme",
  "game_origin",
] as const;
export const policies = {
  inline_atlas: {
    tier: "mode_a_default",
    allResultsOwner: "landing",
    blogTopics,
  },
  consolidated_atlas: {
    tier: "mode_b_with_atlas",
    allResultsOwner: "atlas",
    blogTopics,
  },
} as const;
export type ResultSeoMode = keyof typeof policies;
export type ResultSeo<L extends string = string> =
  | {
      readonly resultSeoMode: "inline_atlas";
      readonly atlasCanonicalUrls?: never;
      readonly seoClusterPolicy: typeof policies.inline_atlas;
    }
  | {
      readonly resultSeoMode: "consolidated_atlas";
      readonly atlasCanonicalUrls: Readonly<Record<L, string>>;
      readonly seoClusterPolicy: typeof policies.consolidated_atlas;
    };
export const inline = {
  resultSeoMode: "inline_atlas",
  seoClusterPolicy: policies.inline_atlas,
} as const;
export const mentalGuide = "results/understanding-your-playful-age";
export function consolidated<L extends string>(
  slug: string,
  langs: readonly L[],
): ResultSeo<L> {
  const path = slug === "mental-age" ? mentalGuide : "atlas";
  return {
    resultSeoMode: "consolidated_atlas",
    seoClusterPolicy: policies.consolidated_atlas,
    atlasCanonicalUrls: Object.fromEntries(
      langs.map((l) => [l, mainUrl(l, slug) + "/" + path]),
    ) as Record<L, string>,
  };
}
export function mainUrl(lang: string, slug: string) {
  if (
    !/^[a-z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/.test(lang) ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
  )
    throw Error("Invalid route segment");
  return "https://fermatmind.com/" + lang + "/tests/explore/" + slug;
}
export const privateSeo = {
  robots: "noindex, nofollow",
  sitemap: false,
} as const;
export function shareUrl(lang: string, slug: string) {
  return mainUrl(lang, slug);
}
export type Status = { ready: boolean; indexable: boolean };
type States = Readonly<Record<string, Status | undefined>>;
export function eligible(
  url: string,
  states: States,
  blocked: ReadonlySet<string>,
) {
  return (
    states[url]?.ready === true &&
    states[url]?.indexable === true &&
    !blocked.has(url)
  );
}
export function plan(
  slug: string,
  config: ResultSeo & { locales: readonly string[] },
  urls: Record<string, string>,
  tags: Record<string, { tag: string }>,
  states: States,
  blocked: ReadonlySet<string>,
) {
  const mode = config.resultSeoMode;
  if (mode !== "inline_atlas" && mode !== "consolidated_atlas")
    throw Error("Unsupported resultSeoMode");
  const policy = policies[mode];
  if (
    config.seoClusterPolicy?.tier !== policy.tier ||
    config.seoClusterPolicy.allResultsOwner !== policy.allResultsOwner ||
    JSON.stringify(config.seoClusterPolicy.blogTopics) !==
      JSON.stringify(blogTopics)
  )
    throw Error("SEO ownership mismatch");
  const languages = config.locales;
  const atlas = config.atlasCanonicalUrls;
  if (
    !languages.length ||
    new Set(languages).size !== languages.length ||
    (mode === "inline_atlas" && atlas !== undefined) ||
    (mode === "consolidated_atlas" &&
      (!atlas || Object.keys(atlas).length !== languages.length))
  )
    throw Error("Invalid atlas coverage");
  const publicPages: Record<
    string,
    {
      lang: string;
      role: "landing" | "atlas";
      alternates: Record<string, string>;
    }
  > = Object.create(null);
  const expected = consolidated(slug, languages).atlasCanonicalUrls!;
  for (const lang of languages) {
    const url = urls[lang];
    if (
      url !== mainUrl(lang, slug) ||
      !tags[lang]?.tag ||
      (atlas && atlas[lang] !== expected[lang])
    )
      throw Error("Unapproved canonical " + lang);
    if (!eligible(url, states, blocked)) continue;
    publicPages[url] = { role: "landing", lang, alternates: {} };
    if (atlas && eligible(atlas[lang], states, blocked))
      publicPages[atlas[lang]] = { role: "atlas", lang, alternates: {} };
  }
  for (const page of Object.values(publicPages)) {
    for (const [href, sister] of Object.entries(publicPages))
      if (page.role === sister.role) {
        const tag = tags[sister.lang].tag;
        if (page.alternates[tag]) throw Error("Duplicate language");
        page.alternates[tag] = href;
        if (sister.lang === "en") page.alternates["x-default"] = href;
      }
  }
  return publicPages;
}
export type AtlasRow = {
  id: string;
  name: string;
  detail: string;
  guide?: never;
};
export function anchor(id: string) {
  if (!/^[a-z0-9-]+$/.test(id)) throw Error("Invalid result ID");
  return "result-" + id;
}
export function itemList(rows: readonly AtlasRow[]) {
  if (!rows.length || new Set(rows.map((x) => x.id)).size !== rows.length)
    throw Error("Expected nonempty, unique result IDs");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: rows.length,
    itemListElement: rows.map(({ id, name, detail, guide }, i) => {
      if (guide !== undefined || !name.trim() || !detail.trim())
        throw Error("Invalid result row");
      return {
        "@type": "ListItem",
        position: i + 1,
        name,
        description: detail,
        url: "#" + anchor(id),
      };
    }),
  };
}

// Existing destinations are outbound links only. They never create routes or alternates.
export type SupportingPages = {
  readonly legacyGuide?: typeof mentalGuide;
  readonly auxiliary?: readonly ("questions" | "how-to-play" | "scores")[];
};
export function supportingPages(
  slug: string,
  lang: string,
  config: SupportingPages,
) {
  const base = mainUrl(lang, slug);
  const guide = config.legacyGuide;
  if (guide !== undefined && (slug !== "mental-age" || guide !== mentalGuide))
    throw Error("Unapproved observation guide");
  const paths = config.auxiliary ?? [];
  if (
    new Set(paths).size !== paths.length ||
    paths.some((p) => !["questions", "how-to-play", "scores"].includes(p))
  )
    throw Error("Invalid auxiliary page");
  return [
    ...(guide ? [{ kind: "legacy" as const, href: base + "/" + guide }] : []),
    ...paths.map((kind) => ({ kind, href: base + "/" + kind })),
  ];
}
export function resolvedSupport(
  slug: string,
  lang: string,
  config: SupportingPages,
  states: States,
  blocked: ReadonlySet<string>,
) {
  return supportingPages(slug, lang, config).filter(({ href }) =>
    eligible(href, states, blocked),
  );
}
