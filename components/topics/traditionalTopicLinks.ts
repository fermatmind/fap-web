import type { GetCmsArticlesResult } from "@/lib/cms/articles";
import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { getRelationshipReadingLinks, getSelfUnderstandingResources } from "@/lib/navigation/selfUnderstandingResources";

type Page = {
  items: Pick<GetCmsArticlesResult["items"][number], "slug" | "locale">[];
  pagination: GetCmsArticlesResult["pagination"];
};

const slugOf = (path: string) => /^\/articles\/([^/?#]+)/u.exec(path)?.[1];

// Only the index's reading links need inventory beyond the curated first page.
export async function traditionalTopicLinks(first: Page | undefined, load: (page: number) => Promise<Page>) {
  const paths = [
    ...getSelfUnderstandingResources("zh-TW").flatMap((item) => item.paths),
    ...getRelationshipReadingLinks("zh"),
  ];
  const wanted = new Set(paths.flatMap(({ href }) => slugOf(href) ?? []));
  const found = new Set<string>();
  const last = first?.pagination?.lastPage ?? 0;
  const total = first?.pagination?.total ?? 0;
  let complete = Number.isSafeInteger(last) && last > 0 && last <= 10;
  const collect = (page: Page | undefined, index: number) => {
    if (!page || page.pagination?.currentPage !== index || page.pagination.lastPage !== last || page.pagination.total !== total) {
      complete = false;
      return;
    }
    for (const item of page.items) {
      if (item.locale === "zh-TW") found.add(item.slug);
    }
  };
  collect(first, 1);
  for (let page = 2; page <= Math.min(last, 10) && [...wanted].some((slug) => !found.has(slug)); page += 2) {
    const batch = [page, page + 1].filter((index) => index <= Math.min(last, 10));
    await Promise.all(batch.map(async (index) => collect(await load(index).catch(() => undefined), index)));
  }
  complete = complete && found.size === total;

  return {
    unresolved(path: string) {
      const slug = slugOf(path);
      return Boolean(slug && !complete && !found.has(slug));
    },
    href(path: string) {
      if (path === "/learn/jung-archetypes" || path === "/learn/jung-archetypes/explorer") return "/zh-TW" + path;
      if (path === "/personality/enfp#relationships") return "/zh-TW/personality/enfp#relationships";
      const slug = slugOf(path);
      if (slug && !found.has(slug)) return displayNavigationPath(path, "zh");
      if (path === "/articles/iq-test-score-and-limits-explained#article-body-markdown-block-35") {
        return "/zh-TW/articles/iq-test-score-and-limits-explained#article-body-markdown-block-24";
      }
      return displayNavigationPath(path, "zh-TW");
    },
  };
}
