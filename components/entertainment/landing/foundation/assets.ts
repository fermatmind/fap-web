import assets from "./copy/assets.json";
import { applyContent, type ContentPack } from "./assetModel";
import type { PageModel } from "./plan";
// Only a single localized record is serialized into the page.
export function authored(page: PageModel, collectionCopy?: ContentPack) {
  const k = page.lang + "/" + page.slug;
  return applyContent(
    page,
    collectionCopy ??
      (Object.hasOwn(assets, k) ? assets[k as keyof typeof assets] : undefined),
  );
}
