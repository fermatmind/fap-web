import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import type { Metadata } from "next";
import { isConfiguredStagingSiteUrl } from "@/lib/site";
import {
  type Lang,
  match,
  test,
  article,
  origin,
  guides,
} from "@/lib/sevenSinsLocal/registry";
import { content } from "@/lib/sevenSinsLocal/content";
import {
  readArticle,
  readTakeArticle,
  liveArticles,
} from "@/lib/sevenSinsLocal/article";
import { peers } from "@/lib/sevenSinsLocal/alternates";
import { EntertainmentAutoAds } from "@/components/entertainment/EntertainmentDisplayAd";
import { Shell } from "@/components/sevenSinsLocal/Shell";
import { Landing, italianLandingTitle } from "@/components/sevenSinsLocal/Landing";
import { Guide } from "@/components/sevenSinsLocal/Guide";
import { Take } from "@/components/sevenSinsLocal/Take";
import { Article } from "@/components/sevenSinsLocal/Article";

type Props = { params: Promise<{ lang: string; parts: string[] }> };
const get = cache(async (path: string) => {
  const h = await headers();
  const route = match(path);
  if (!route || h.get("x-sins-local-path") !== path) notFound();
  const { lang, suffix } = route;
  const take = suffix === test + "/take";
  const verified = await (take ? readTakeArticle(lang) : readArticle(lang));
  if (!verified) notFound();
  const post = suffix === article ? verified : null;
  const params = h.get("x-sins-local-params") === "1";
  // Localized public documents bypass the three-language ad-placement rewrite.
  // /take is a separate document containing both the quiz and private results.
  const adNonce =
    !take && !params && process.env.NEXT_PUBLIC_SITE_URL === origin &&
    h.get("host") === new URL(origin).host
      ? h.get("x-nonce")
      : null;
  return {
    data: await content(lang),
    suffix,
    post,
    index: guides.indexOf(suffix),
    take,
    params,
    adNonce,
  };
});
async function resolve(props: Props) {
  const { lang, parts } = await props.params;
  return get("/" + lang + "/" + parts.join("/"));
}
// Keep the quiz document and Open Graph titles on the original copy.
const landingTitles: Partial<Record<Lang, string>> = {
  it: italianLandingTitle,
  ru: "Тест на 7 смертных грехов и 7 добродетелей бесплатно",
  pt: "Teste dos 7 pecados capitais e das 7 virtudes | Grátis",
  ja: "七つの大罪診断｜七つの美徳もわかる無料28問・登録不要",
  pl: "Bezpłatny test 7 grzechów głównych i 7 cnót",
  fr: "Test gratuit des 7 péchés capitaux et des 7 vertus",
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const {
    data: { copy, lang },
    suffix,
    index,
    take,
    params,
    post,
  } = await resolve(props);
  const pair = copy.pairs[index];
  const canonical = origin + "/" + lang + (take ? test : suffix);
  const title =
    post?.seo ??
    (pair ? pair.sin + " · " + pair.virtue + " — " + pair.title : copy.title);
  const hidden = take || params || isConfiguredStagingSiteUrl();
  return {
    title: suffix === test ? (landingTitles[lang] ?? title) : title,
    description: post?.description ?? pair?.hook ?? copy.description,
    alternates: {
      canonical,
      languages:
        take || params ? undefined : peers(suffix, await liveArticles()),
    },
    robots: { index: !hidden, follow: !take },
    openGraph: {
      title,
      url: canonical,
      images: [
        post?.og ?? origin + "/images/test-covers/seven-sins-virtues-test.webp",
      ],
    },
  };
}
export default async function Page(props: Props) {
  const { data, suffix, index, take, post, params, adNonce } = await resolve(props);
  const path = "/" + data.lang + test;
  const hasArticle = take ? false : !!(post ?? (await readArticle(data.lang)));
  return (
    <Shell lang={data.lang} suffix={take || params ? "" : suffix}>
      {adNonce && <EntertainmentAutoAds nonce={adNonce} />}
      {take ? (
        <Take
          {...data}
          articleAvailable={readTakeArticle(data.lang).then(Boolean)}
        />
      ) : post ? (
        <Article
          editor={data.copy.report.editor}
          post={post}
          lang={data.lang}
          u={data.u}
        />
      ) : index >= 0 ? (
        <Guide hasArticle={hasArticle} {...data} index={index} />
      ) : (
        <Landing hasArticle={hasArticle} {...data} path={path} />
      )}
    </Shell>
  );
}
