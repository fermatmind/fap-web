import { buildPublicSitemapResponse } from "@/lib/seo/publicSitemap";

export async function GET(request: Request) {
  return buildPublicSitemapResponse("learn", request);
}
