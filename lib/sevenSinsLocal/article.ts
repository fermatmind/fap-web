import { isConfiguredStagingSiteUrl } from "@/lib/site";
import { createHash } from "node:crypto";
import { active, reviewedBodies, releasedRevisions } from "./registry";
import { cache } from "react";
import { buildApiUrl } from "@/lib/api-base";
import { article, origin, slug, type Lang } from "./registry";
import {
  articleDetailCacheTag,
  articleSeoCacheTag,
} from "@/lib/cms/articleCacheTags";

export function approvedVersion(
  lang: Lang,
  revision: number,
  body: string,
  seo?: { revision_id: number; body_sha256: string },
) {
  const preview =
    process.env.NODE_ENV === "development" &&
    process.env.SINS_LOCAL_PREVIEW === "1";
  return (
    Number.isSafeInteger(revision) &&
    revision > 0 &&
    (preview || releasedRevisions[lang] === revision) &&
    seo?.revision_id === revision &&
    seo.body_sha256 === reviewedBodies[lang] &&
    createHash("sha256").update(body).digest("hex") === reviewedBodies[lang]
  );
}
async function loadArticle(lang: Lang) {
  const responses = await Promise.all(
    ["", "/seo"].map((suffix, i) =>
      fetch(
        buildApiUrl(
          "/v0.5" + article + suffix + "?locale=" + lang + "&org_id=0",
        ),
        {
          signal: AbortSignal.timeout(6000),
          headers: { "X-FAP-Locale": lang },
          next: {
            tags: [
              (i ? articleSeoCacheTag : articleDetailCacheTag)(lang, slug),
            ],
            revalidate: 0,
          },
        },
      ),
    ),
  );
  if (responses.some((r) => r.status === 404)) return null;
  if (!responses.every((r) => r.ok)) throw Error("CMS unavailable");
  const [{ article: a }, { meta: m }] = await Promise.all(
    responses.map((r) => r.json()),
  );
  const url = origin + "/" + lang + article;
  if (
    !a?.published_revision_id ||
    !approvedVersion(
      lang,
      a.published_revision_id,
      a.content_md,
      m?.sins_publication,
    ) ||
    a.org_id !== 0 ||
    a.slug !== slug ||
    a.translation_group_id !== slug ||
    a.source_article_id !== (isConfiguredStagingSiteUrl() ? 293 : 298) ||
    a.locale !== lang ||
    !a.is_public ||
    !a.is_indexable ||
    !a.content_md?.trim() ||
    !a.cover_image_alt ||
    !a.cover_image_url?.startsWith("https://assets.fermatmind.com/") ||
    m?.canonical !== url ||
    !m.article_authority_v1?.published_revision_backed ||
    m.article_authority_v1?.alternate_eligibility?.alternates?.[lang] !== url ||
    /noindex|none/i.test(m.robots)
  )
    return null;
  const authority = m.article_authority_v1;
  const schema = authority.structured_data_fragments?.article;
  if (
    a.author_name !== "FermatMind Editorial" ||
    a.seo_meta?.locale !== lang ||
    a.seo_meta.seo_title !== m.title ||
    a.seo_meta.seo_description !== m.description ||
    !m.title ||
    !m.description ||
    !authority.structured_data_eligibility?.article?.enabled ||
    schema?.url !== url ||
    schema?.author?.["@type"] !== "Organization" ||
    schema.author.name !== a.author_name
  )
    return null;
  return {
    schema: { ...schema, inLanguage: lang },
    title: String(a.title),
    seo: String(m.title),
    description: String(m.description),
    body: String(a.content_md),
    image: String(a.cover_image_url),
    og: m.og?.image ?? a.cover_image_url,
    alt: String(a.cover_image_alt),
    date: String(a.published_at),
  };
}
export const readArticle = cache(async (lang: Lang) =>
  loadArticle(lang).catch(() => null),
);
export const liveArticles = cache(async () => {
  const langs = active();
  const rows = await Promise.all(langs.map(readArticle));
  return langs.filter((_, i) => !!rows[i]);
});
