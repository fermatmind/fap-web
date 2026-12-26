import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { editionSitemap } from "@/lib/i18n/editions";
import {
  buildPublicSitemapResponse, buildPublicSitemapXml, buildPublicSitemapXmlResponse,
  resolvePublicSitemapFamilySegment,
} from "@/lib/seo/publicSitemap";

export const dynamic = "force-dynamic";
export const revalidate = 300;

type SitemapFamilyRouteContext = {
  params: Promise<{ family: string }>;
};

export async function GET(request: Request, context: SitemapFamilyRouteContext): Promise<Response> {
  const { family: segment } = await context.params;
  const locale = segment.endsWith(".xml") ? segment.slice(0,-4) : "";
  if (isAddedLocale(locale)) {
    const entries = editionSitemap(locale);
    if (entries.length) return buildPublicSitemapXmlResponse(buildPublicSitemapXml(entries),
      { "Cache-Control": "public, max-age=300, s-maxage=600" }, request);
  }
  const family = resolvePublicSitemapFamilySegment(segment);

  if (!family) {
    return new Response("Unknown sitemap family.\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=300, s-maxage=300",
      },
    });
  }

  return buildPublicSitemapResponse(family, request);
}
