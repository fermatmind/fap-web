import { SinsPortraits } from "@/components/questionnaires/SinsPortraits";
import { liveArticles } from "@/lib/sevenSinsLocal/article";
import { languageLinks, peers } from "@/lib/sevenSinsLocal/alternates";
import { SevenSinsExploreLink } from "@/components/questionnaires/SevenSinsExploreLink";
import { sevenSinsLandingSeo } from "@/lib/questionnaires/sevenSinsLandingCopy";
import { SevenSinsLanding } from "@/components/questionnaires/SevenSinsLanding";
import { sevenSinsChineseGuideProfile } from "@/lib/questionnaires/sevenSinsChineseSeo";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialGuide, GuideLinks } from "@/components/questionnaires/EditorialGuide";
import { notFound } from "next/navigation";
import { traditionalSevenSins as quiz } from "@/lib/i18n/zh-TW/sevenSins";
import { sevenSinsDisplay } from "@/lib/i18n/zh-TW/sevenSinsUi";
import { SITE_URL } from "@/lib/site";
import { SevenSinsReading } from "./SevenSinsReading";
import { SevenSinsTake } from "./SevenSinsTake";

const entry = "/zh-TW/tests/explore/seven-sins-virtues-test";
export async function sevenSinsTraditionalMetadata(path: string): Promise<Metadata> {
  const profile = quiz.profiles.find(profile => path === `${entry}/results/${profile.id}`);
  const take = path === `${entry}/take`, canonical = take ? entry : path;
  const display = profile && sevenSinsChineseGuideProfile(quiz.slug, "zh", profile);
  const landing = path === entry ? sevenSinsLandingSeo["zh-TW"] : undefined;
  const title = landing?.title ?? (display ? sevenSinsDisplay(display.seo!.title.zh, "zh-TW") : quiz.seoTitle["zh-TW"]);
  const description = landing?.description ?? (display ? sevenSinsDisplay(display.seo!.description.zh, "zh-TW") : quiz.description["zh-TW"]);
  return { title: landing ? { absolute: title } : title, description, alternates: { canonical: `${SITE_URL}${canonical}`, languages: take ? undefined : peers(path.slice(6), await liveArticles()) ?? {
    "zh-TW": `${SITE_URL}${path}`, "zh-CN": `${SITE_URL}${path.replace("/zh-TW", "/zh")}`, en: `${SITE_URL}${path.replace("/zh-TW", "/en")}`, "x-default": `${SITE_URL}${path.replace("/zh-TW", "/en")}`,
  } }, robots: take ? { index: false, follow: false, noarchive: true } : undefined,
  openGraph: { title, description: landing?.ogDescription ?? description, locale: "zh_TW", type: "website", url: `${SITE_URL}${canonical}`, images: [`${SITE_URL}/images/test-covers/seven-sins-virtues-test.webp`] } };
}
function Languages({ path }: { path: string }) {
  const suffix = path.replace("/zh-TW", "");
  return <nav aria-label="測評語言" className="mb-8 flex flex-wrap gap-5 text-sm"><span aria-current="page" className="min-h-11 py-2">繁體中文</span><Link href={`/zh${suffix}`} lang="zh-CN" className="min-h-11 py-2 underline">简体中文</Link><Link href={`/en${suffix}`} lang="en" className="min-h-11 py-2 underline">English</Link></nav>;
}
export async function SevenSinsTraditionalPage({ path }: { path: string }) {
  if (path === `${entry}/take`) return <SevenSinsTake />;
  const profile = quiz.profiles.find(profile => path === `${entry}/results/${profile.id}`);
  if (profile) {
    const display = sevenSinsChineseGuideProfile(quiz.slug, "zh", profile);
    const sections = profile.sections.map(section => ({
      id: section.id, title: { ...section.title, zh: section.title["zh-TW"] },
      paragraphs: section.paragraphs.map(p => ({ ...p, zh: p["zh-TW"] })),
    }));
    return <>
      <EditorialGuide locale="zh-TW" entry={entry} quizTitle={quiz.title["zh-TW"]} guideLabel="公開閱讀指南"
        title={sevenSinsDisplay(display.title.zh, "zh-TW")} summary={sevenSinsDisplay(display.summary.zh, "zh-TW")}
        sections={sections} related={<GuideLinks heading="比較其他結果" items={quiz.profiles.filter(p => p.id !== profile.id).map(p => ({
          href: `${entry}/results/${p.id}`, title: p.title["zh-TW"],
        }))} />}>
        <SinsPortraits locale="zh-TW" profileId={profile.id} />
        <p>公開閱讀指南，不含任何人的作答或分數。</p><SevenSinsReading profile={profile} level={1} afterIntro={<SevenSinsExploreLink locale="zh-TW" />} /><SevenSinsExploreLink locale="zh-TW" /><div className="flex flex-wrap gap-5"><Link href={entry} className="min-h-11 py-2 underline">返回測試介紹</Link><Link href={`${entry}#questionnaire-results`} className="min-h-11 py-2 underline">比較全部七組</Link><Link href={`${entry}/take`} className="min-h-11 py-2 underline">開始免費測試</Link></div>
      </EditorialGuide>
      {languageLinks("zh-TW",path.slice(6), await liveArticles()) ?? <Languages path={path} />}
    </>;
  }
  if (path !== entry) notFound();
  return <><SevenSinsLanding quiz={quiz} locale="zh-TW" />{languageLinks("zh-TW",path.slice(6), await liveArticles())}</>;
}
