import {VisualFAQ, VisualFinish, faqCaption} from "@/components/entertainment/landing/VisualSections";
import { VisualHero } from "@/components/entertainment/landing/VisualHero";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import { ResourceGuide } from "../ResourceGuide";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import bank from "@/lib/questionnaires/data/political-coordinates.json";
import copy from "@/lib/entertainment/flagship/political-coordinates.json";
import { politicalCoordinatesResultProfile } from "@/lib/questionnaires/result-content/political-coordinates";
import { CoordinatesQuiz, Illustrations } from "./Quiz";
import "./coordinates.css";

import { CANONICAL_SITE_URL as origin } from "@/lib/site";
function route(language: string, stage: string) {
  if (language !== "en" && language !== "zh" && language !== "zh-TW") notFound();
  const l = language,
    entry = "/" + l + "/tests/explore/political-coordinates";
  const profile = bank.profiles.find((p) => p.id === stage);
  if (stage && stage !== "take" && !profile) notFound();
  const suffix = profile ? "/results/" + profile.id : stage ? "/take" : "";
  const url = origin + entry + suffix;
  const title = profile?.seo.title[l] ?? bank.seoTitle[l],
    description = profile?.seo.description[l] ?? bank.description[l];
  return { l, entry, profile, url, title, description, suffix } as const;
}
export function coordinateMetadata(language: string, stage: string): Metadata {
  const { l, entry, url, title, description, suffix } = route(language, stage);
  if (stage === "take")
    return {
      title: { absolute: bank.title[l] },
      robots: { index: false, follow: false, nocache: true },
      alternates: { canonical: origin + entry },
    };
  const link = (locale: string) => origin + "/" + locale + "/tests/explore/political-coordinates" + suffix;
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: { en: link("en"), "zh-CN": link("zh"), "zh-TW": link("zh-TW"), "x-default": link("en") },
    },
    openGraph: { url, title, description },
    twitter: { title, description },
  };
}
export function coordinatePage(language: string, stage: string) {
  const { l, entry, profile, url, title, description } = route(language, stage);
  if (stage === "take") return <CoordinatesQuiz locale={l} />;
  const lang = l === "zh" ? "zh-CN" : l;
  const breadcrumbs = [
    [l === "en" ? "Home" : l === "zh" ? "首页" : "首頁", origin + "/" + l],
    [l === "en" ? "Tests" : l === "zh" ? "测试" : "測驗", origin + "/" + l + "/tests"],
    [bank.title[l], origin + entry],
  ];
  if (profile) breadcrumbs.push([profile.title[l], url]);
  const graph: unknown[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    },
    {
      "@type": profile ? "WebPage" : "WebApplication",
      url,
      name: title,
      description,
      inLanguage: lang,
      ...(!profile
        ? { applicationCategory: "EntertainmentApplication", operatingSystem: "Web", isAccessibleForFree: true }
        : {}),
    },
  ];
  if (!profile)
    graph.push({
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: bank.faq.map((row) => ({
        "@type": "Question",
        name: row.question[l],
        acceptedAnswer: { "@type": "Answer", text: row.answer[l] },
      })),
    });
  const ld = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
  if (profile) {
    const sections = politicalCoordinatesResultProfile(profile).sections;
    const positive = [profile.id.startsWith("right"), profile.id.endsWith("liberal")];
    const examples = bank.questions.slice(0, 2).map((question, j) => {
      const k = question.options.findIndex((option) => option.score === (positive[j] ? 2 : -2));
      return (
        <li key={question.id}>
          <strong>{question.prompt[l]}</strong>
          <p>
            {question.plans[k === 0 ? 0 : 1][l]} · {j ? "Y" : "X"} {positive[j] ? "+2" : "−2"}
          </p>
        </li>
      );
    });
    const examplesTitle = l === "en"
      ? "Which choices move the point this way?"
      : l === "zh" ? "哪些选择会把点推向这里？" : "哪些選擇會讓座標往這裡移動？";
    return (
      <ResourceGuide locale={l} entry={entry} name={bank.title[l]}
        title={profile.title[l] + " · " + profile.headline[l]} summary={profile.summary[l]}
        sections={[["examples", examplesTitle], ...sections.map(s => [s.id, (s.title as typeof bank.title)[l]] as const)]}
        related={bank.profiles.filter(p => p.id !== profile.id).map(p => ({
          href: entry + "/results/" + p.id, title: p.title[l],
        }))}>
        {ld}
        <p lang={lang}>
          X {profile.id.startsWith("left") ? "−" : "+"} · Y {profile.id.endsWith("liberal") ? "+" : "−"}
        </p>
        <h2 id="examples" className="scroll-mt-24">{examplesTitle}</h2>
        <ul>{examples}</ul>
        <p>
          {l === "en"
            ? "These two examples use the strongest preference. Each of the other 34 choices can reinforce or offset them."
            : l === "zh"
              ? "这两题都以完全倾向一方为例。其余 34 题可能加强或抵消这两次选择的影响。"
              : "這兩題都以完全傾向一方為例。其餘 34 題可能加強或抵銷這兩次選擇的影響。"}
        </p>
        <aside hidden className="pcReadingSlot" />
        {sections.map((s) => (
          <section id={s.id} key={s.id} className="scroll-mt-24">
            <h2>{(s.title as typeof bank.title)[l]}</h2>
            {s.paragraphs.map((p, i) => (
              <p key={i}>{(p as typeof bank.title)[l]}</p>
            ))}
          </section>
        ))}
        <a href={entry + "#map"}>
          {l === "en" ? "Compare all four quadrants" : l === "zh" ? "对照四象限坐标图" : "對照四象限座標圖"} →
        </a>
      </ResourceGuide>
    );
  }
  // Keep the localized HTML, including its original poster canvas and sticky link.
  const opening = copy[l].before;
  // The static article owns the translated anchors and examples. Split only its final chapter.
  const [article, tail] = copy[l].after.split('<section class="chapter " id="faq">');
  const heading=tail?.match(/<h2>(.*?)<\/h2>/)?.[1];
  const questions=Array.from(tail?.matchAll(/<details[^>]*><summary[^>]*>(.*?)<\/summary>([\s\S]*?)<\/details>/g)??[]);
  const endCopy=tail?.match(/<h3 id="endtitle">(.*?)<\/h3><p id="endtext">(.*?)<\/p><a [^>]*href="([^"]+)">(.*?)<\/a>/);
  const facts=Array.from(tail?.matchAll(/<li>(.*?)<\/li>/g)??[],m=>m[1]);
  if(!heading||questions.length!==bank.faq.length||!endCopy||!facts.length)throw Error("Invalid coordinates FAQ or closing copy");

  const grid = '<div class="herogrid">';
  const poster = '<div class="pcHeroPoster"';
  const [prefix, body] = opening.split(grid);
  const split = body?.indexOf(poster) ?? -1;
  const end = body?.lastIndexOf("</div></div></div>") ?? -1;
  if (!body || split < 0 || end <= split) throw Error("Unexpected political coordinates hero");
  return (
    <CollectionLayout slug="political-coordinates" lang={l} attributes={{"data-flagship-entry":"political-coordinates"}}
    schema={ld} hero={
      <div className="pcArticle">
        <div dangerouslySetInnerHTML={{ __html: prefix + "</div></div>" }} />
        <VisualHero lead={<div dangerouslySetInnerHTML={{__html:body.slice(0,split)}} />}
          deck={<div dangerouslySetInnerHTML={{__html:body.slice(split,end)}} />} />
        <div dangerouslySetInnerHTML={{__html:body.slice(end + "</div></div></div>".length)}} />
      </div>
    }
    start={
      <CoordinatesQuiz locale={l} inline />
    }
    sections={<>       <div className="pcArticle" dangerouslySetInnerHTML={{ __html: article }} />
      <Illustrations locale={l} />
    </>}
    questions={<section className="chapter" id="faq"><VisualFAQ id="pc-faq-heading" caption={faqCaption(l)} title={heading}>
      {questions.map(([,q,answer],i)=><details key={q} open={i<3}><summary>{q}</summary><div dangerouslySetInnerHTML={{__html:answer}} /></details>)}
    </VisualFAQ></section>}
    closing={<VisualFinish titleId="endtitle" introId="endtext" title={endCopy[1]} intro={endCopy[2]} action={<a href={endCopy[3]}>{endCopy[4]}</a>} facts={facts}/>}
    />
  );
}
