import {Motives} from "./atlas/Motives";
import {ReadingHero,Chapters} from "@/components/topics/reading/Reading";
import reading from "@/components/topics/reading/reading.module.css";
import type { ReactNode } from "react";
import type { PersonalityPublicContentAsset } from "@/lib/cms/personality-public-content-assets";
import { PublicContentAssetRenderer, SectionBody } from "@/components/personality/PublicContentAssetRenderer";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { archetypeTerms, careerEvidence, readEncyclopedia, riasecTerms, sourceList } from "@/lib/encyclopedia/content";
import { seedGraph, seedMetadata, type Crumb } from "@/lib/encyclopedia/metadata";
import { isEncyclopediaLocale, publishedJungArchetypes, type EncyclopediaLocale } from "@/lib/encyclopedia/registry";
import { ENNEAGRAM_PUBLIC_ROUTE_ENTRIES, enneagramTypeLabel } from "@/lib/personality/enneagramPublicRoutes";
import type { Seed, SeedPage } from "@/core-encyclopedia-kb/schemas/entities";
import { CareerTaskVerificationCard } from "./CareerTaskVerificationCard";
import { ScenarioReflectionBox } from "./ScenarioReflectionBox";

const text = {
  zh: {
    home: "首页", career: "职业指南", jung: "十二原型", ennea: "九型人格", direct: "先看结论",
    table: "查看对照与核对步骤", sources: "来源与方法", faq: "常见问题", tests: "测评与下一步",
    holland: "霍兰德职业兴趣测试（60 题）", careerTest: "费马职业规划（94 题）",
    jungTest: "荣格十二原型测试（48 题）", enneaTest: "九型人格测试（105 题）", sibling: "相关解释",
    worksheet: "职业探索工作表", neutral: "这些线索用于反思与查证。结果不能判断招聘录用、临床诊断、职业胜任力或个人薪资。",
  },
  "zh-TW": {
    home: "首頁", career: "職涯指南", jung: "十二原型", ennea: "九型人格", direct: "先看結論",
    table: "查看對照與查核步驟", sources: "來源與方法", faq: "常見問題", tests: "測驗與下一步",
    holland: "霍蘭德職業興趣測驗（60 題）", careerTest: "費馬職業規劃（94 題）",
    jungTest: "榮格十二原型測驗（48 題）", enneaTest: "九型人格測驗（105 題）", sibling: "相關解讀",
    worksheet: "職涯探索工作表", neutral: "這些線索用於反思與查證。結果不能判斷招募錄取、臨床診斷、職業勝任能力或個人薪資。",
  },
  en: {
    home: "Home", career: "Career guides", jung: "Twelve archetypes", ennea: "Enneagram", direct: "The short answer",
    table: "See the comparison and practical checks", sources: "Sources and methods", faq: "Frequently asked questions",
    tests: "Take the assessment or explore further", holland: "Holland Code Interest Test (60 questions)",
    careerTest: "FermatMind Career Assessment (94 questions)", jungTest: "Jung Archetype Test (48 questions)",
    enneaTest: "Enneagram Test (105 questions)", sibling: "Related reading", worksheet: "Career exploration worksheet",
    neutral: "Use these ideas for reflection and verification. Scores do not support hiring, clinical diagnosis, occupational competence judgments, or personal salary forecasts.",
  },
};

const salaryMarketAnchors: Record<string, string> = { "CB-C5": "us", "CB-C6": "tw", "CB-C7": "cn" };

export function loadSeed(locale: string, suffix: string) {
  if (!isEncyclopediaLocale(locale)) notFound();
  const data = readEncyclopedia(locale, "/" + locale + suffix);
  if (!data) notFound();
  return { data, locale };
}

export function encyclopediaMetadata(locale: string, suffix: string) {
  const entry = loadSeed(locale, suffix);
  return seedMetadata(entry.data, entry.locale);
}

function Table({ table, locale, mobileColumns }: { table: SeedPage["tables"][number]; locale: EncyclopediaLocale; mobileColumns: boolean }) {
  const headingClass = mobileColumns ? "min-w-28 whitespace-nowrap" : "";
  const valueClass = mobileColumns ? "min-w-44 max-w-72" : "";
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="bg-slate-100 px-4 py-4 text-left text-base font-bold text-slate-950">{table.caption}{table.note && <span className="mt-2 block text-sm font-normal text-slate-700">{table.note}</span>}</caption>
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>{table.columns.map(column => <th key={column} scope="col" className={`px-3 py-3 align-top font-semibold ${headingClass}`}>{column}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={row[0]} className={i % 2 === 0 ? "border-b border-slate-100" : "border-b border-slate-100 bg-slate-50"}>
              <th scope="row" className={`px-3 py-3 align-top font-semibold ${mobileColumns ? "min-w-28" : ""}`}>
                {table.destinations?.[row[0]] ? <a className="underline" href={"/" + locale + table.destinations[row[0]]}>{row[0]}</a> : row[0]}
              </th>
              {row.slice(1).map((cell, cellIndex) => <td key={table.columns[cellIndex + 1]} className={`px-3 py-3 align-top ${valueClass}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RiasecQuickCards({ table, locale }: { table: SeedPage["tables"][number]; locale: EncyclopediaLocale }) {
  const [, , exampleLabel, neighborsLabel, oppositeLabel] = table.columns;
  return <>
    <h2 className="text-2xl font-bold text-slate-950">{table.caption}</h2>
    {table.note && <p className="text-sm leading-6 text-slate-700">{table.note}</p>}
    <ul className="grid gap-3 sm:grid-cols-2">
      {table.rows.map(([name, interest, example, neighbors, opposite]) => {
        const destination = table.destinations?.[name];
        const activity = ({r:"realistic",i:"investigative",a:"artistic",s:"social",e:"enterprising",c:"conventional"} as Record<string,string>)[name[0].toLowerCase()];
        return <li key={name} className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="font-bold text-sky-900">{destination
            ? <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`/${locale}${destination}`}>{name}</a>
            : name}</h3>
          <p className="text-sm leading-6">{interest}</p>
          <p className="text-sm leading-6"><strong>{exampleLabel}</strong> · {example}</p>
          <dl className="flex flex-wrap gap-x-4 text-xs text-slate-600">
            <div className="flex gap-1"><dt>{neighborsLabel}</dt><dd>{neighbors}</dd></div>
            <div className="flex gap-1"><dt>{oppositeLabel}</dt><dd>{opposite}</dd></div>
          </dl>
          {activity && <a className="inline-flex min-h-11 items-center underline" href={"/"+locale+"/learn/riasec/"+activity}>{locale==="en"?"Try the paper bridge task":locale==="zh"?"试做纸桥任务":"試做紙橋任務"}</a>}
        </li>;
      })}
    </ul>
  </>;
}

function referenceLinks(seed: Seed, locale: EncyclopediaLocale) {
  const labels = text[locale];
  const prefix = "/" + locale;
  const link = (suffix: string, label: string) => ({ href: prefix + suffix, label });
  const holland = link("/tests/holland-career-interest-test-riasec", labels.holland);
  const career = link("/tests/career-planning-and-work-style-test", labels.careerTest);
  const worksheet = link("/career/interest-worksheet", labels.worksheet);
  if (seed.id === "riasec-overview") {
    const guide = locale === "en"
      ? link("/articles/what-is-riasec-holland-code-career-interest-test", "How to read your Holland Code and close scores")
      : link("/articles/riasec-holland-career-interest-test-explained", locale === "zh-TW"
        ? "讀懂三字何倫碼與近分結果" : "读懂三字霍兰德代码与近分结果");
    return [holland, guide, link("/career/interests/sia", "SIA"), worksheet];
  }
  if (seed.family === "riasec" && /^[riaec]$/.test(seed.id)) {
    const next = { r: "I", i: "A", a: "S", e: "C", c: "R" } as const;
    const axis = next[seed.id as keyof typeof next];
    return [
      holland, worksheet,
      link("/learn/riasec", locale === "zh" ? "霍兰德六型总览" : locale === "zh-TW" ? "何倫六型總覽" : "Holland Code overview"),
      link("/career/interests/" + axis.toLowerCase(), riasecTerms[axis][locale]),
    ];
  }
  if (seed.family === "riasec") return [
    holland, career, worksheet,
    link(seed.id === "s" ? "/career/interests/sia" : "/career/interests/s",
      seed.id === "s" ? "SIA" : locale === "en" ? "Social (S)" : locale === "zh-TW" ? "社會型 S" : "社会型 S"),
  ];
  if (seed.family === "career-planning") return [
    career, holland, worksheet,
    link("/career/compare", locale === "zh-TW" ? "比較兩個職業" : locale === "zh" ? "对比两种职业" : "Compare two occupations"),
  ];
  if (seed.family === "jung-archetypes") return [
    link("/tests/jung-test", labels.jungTest),
    ...(seed.motive ? [
      link("/learn/jung-archetypes", labels.jung),
      ...publishedJungArchetypes()
        .filter(entry => entry.motive === seed.motive && entry.slug !== seed.slug)
        .map(entry => link(entry.path, archetypeTerms[entry.slug as keyof typeof archetypeTerms][locale])),
    ] : []),
  ];
  const enneagramTest = link("/tests/enneagram-personality-test-nine-types", labels.enneaTest);
  const enneaHome = link("/personality/enneagram", labels.ennea);
  if (seed.id === "enneagram-overview") return [enneagramTest];
  if (seed.id !== "type4" && seed.id !== "wing") {
    const wingBase = /^([1-9])w[1-9]$/u.exec(seed.slug)?.[1];
    const core = wingBase ?? seed.slug.slice(-1);
    const wings = ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.filter(entry =>
      entry.entityType === "wing" && entry.code.startsWith(core + "w") && entry.code !== seed.slug,
    );
    return [
      enneagramTest, enneaHome,
      ...(wingBase ? [link("/personality/enneagram/type-" + core, enneagramTypeLabel(locale, core))] : []),
      ...wings.map(({ code, pathSuffix }) => link("/personality/enneagram" + pathSuffix, code)),
    ];
  }
  return [
    enneagramTest,
    link(seed.id === "wing" ? "/personality/enneagram/type-4" : "/personality/enneagram/wings/4w5", seed.id === "wing" ? "Type 4" : "4w5"),
    link("/personality/enneagram/type-5", enneagramTypeLabel(locale, "5")),
    link("/personality/enneagram/wings/4w3", "4w3"),
  ];
}

export function EncyclopediaPage({ locale: language, suffix, beforeFaq, asset, careerLayout }: {
  locale: string;
  suffix: string;
  beforeFaq?: ReactNode;
  careerLayout?: (props: { locale: EncyclopediaLocale; page: SeedPage; navigation: ReactNode; children: ReactNode }) => ReactNode;
  asset?: PersonalityPublicContentAsset;
}) {
  const { data, locale } = loadSeed(language, suffix);
  const { seed, page } = data;
  const labels = text[locale];
  const prefix = "/" + locale;
  const crumbs: Crumb[] = [{ text: labels.home, path: locale === "zh" ? "/" : prefix }];
  if (seed.family === "riasec" || seed.family === "career-planning") {
    crumbs.push({ text: labels.career, path: prefix + "/career/guides" });
  } else if (seed.family === "jung-archetypes" && seed.id !== "overview") {
    crumbs.push({ text: labels.jung, path: prefix + "/learn/jung-archetypes" });
  } else if (seed.family === "enneagram") {
    if (seed.term === "set") {
      crumbs.push({ text: locale === "en" ? "Personality" : "人格", path: prefix + "/personality" });
    } else {
      crumbs.push({ text: labels.ennea, path: prefix + "/personality/enneagram" });
    }
  }
  crumbs.push({ text: asset?.title ?? page.title, path: prefix + suffix });
  const jobs = careerEvidence(locale, seed.jobs);
  const evidenceProps = { locale, family: seed.family, slug: seed.slug, jobs, comparison: seed.comparison };
  const citation = (id: string) => id === "jung48"
    ? { title: labels.jungTest, url: prefix + "/tests/jung-test" }
    : id === "riasec60"
    ? { title: labels.holland, url: prefix + "/tests/holland-career-interest-test-riasec" }
    : id === "enneagram105"
    ? {
        title: locale === "zh" ? "费马九型 105 题技术说明" : locale === "zh-TW" ? "費馬九型 105 題技術說明" : "FermatMind Enneagram 105-item technical note",
        url: prefix + "/tests/enneagram-personality-test-nine-types/technical-note",
      }
    : id === "career94"
    ? { title: labels.careerTest, url: prefix + "/tests/career-planning-and-work-style-test" }
    : locale === "zh-TW" && id === "nbs"
    ? { ...sourceList[id], title: "中國大陸國家統計局：國家數據" }
    : locale === "zh-TW" && id === "nbs2025UrbanWages"
    ? { ...sourceList[id], title: "中國大陸國家統計局：2025 年城鎮單位就業人員年平均工資" }
    : locale === "zh-TW" && id === "mohrssRobotMaintenance"
    ? { ...sourceList[id], title: "中國大陸人力資源和社會保障部：工業機器人系統維運職業技能標準" }
    : sourceList[id];
  const sources = seed.citations.map(citation);
  const enneagramUpgrade = seed.family === "enneagram" && seed.id !== "type4" && seed.id !== "wing";
  const mobileColumns = seed.id === "salary-methodology" || seed.id === "work-style-field-guide" || enneagramUpgrade;
  const editorialNote = locale === "zh-TW" ? "情境與練習由費馬編輯設計。" :
    locale === "zh" ? "情境与练习由费马编辑设计。" :
    "FermatMind developed these examples and exercises.";
  const faq = [...(asset?.faq.filter(item => item.question && item.answer) ?? []), ...page.faq]
    .filter((item, index, items) => items.findIndex(candidate =>
      candidate.question.trim().toLowerCase() === item.question.trim().toLowerCase()) === index);

  const navigation = (
          <nav aria-label={locale === "en" ? "Breadcrumb" : locale === "zh-TW" ? "麵包屑導覽" : "面包屑导航"} className="flex flex-wrap gap-x-2 text-xs text-slate-600">
            {crumbs.map((crumb, index) => index === crumbs.length - 1
              ? <span key={crumb.path} aria-current="page" className="min-w-0 truncate">{crumb.text}</span>
              : <span key={crumb.path} className="flex gap-2"><a className="underline underline-offset-2" href={crumb.path}>{crumb.text}</a><span aria-hidden="true">/</span></span>)}
          </nav>
  );
  const event = asset?.framework === "enneagram" && asset.entityType === "hub"
    ? asset.sections.find(section => section.key === "shared_event") : undefined;
  const remainder = asset && event ? {...asset, sections:asset.sections.filter(section => section !== event)} : asset;
  const overviewId = event ? "overview-tables" : "evidence";
  const wing = asset?.entityType === "wing" ? asset.code : undefined;
  const reverse = wing?.split("w").reverse().join("w");
  const sibling = wing && ENNEAGRAM_PUBLIC_ROUTE_ENTRIES.find(entry =>
    entry.entityType === "wing" && entry.code.startsWith(wing[0]+"w") && entry.code !== wing);
  const intro = <>
          <div data-direct-answer className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 sm:p-5">
            <p className="text-xs font-bold text-sky-800">{labels.direct}</p>
            <p className="mt-1 text-[15px] leading-[1.53] text-slate-900 sm:text-base">{page.intro}</p>
          </div>
          <ul className="flex flex-wrap gap-2 text-sm font-medium text-slate-700">
            {page.cues.map(cue => <li className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1" key={cue}>{cue}</li>)}
          </ul>
          <a data-first-cta href={"#"+(event?.key ?? overviewId)} className="flex min-h-11 items-center gap-2 self-start rounded-xl border border-sky-700 px-4 py-2 text-sm font-semibold text-sky-900 hover:bg-sky-50 sm:mt-1">
            <span aria-hidden="true">↓</span>{labels.table}
          </a>
  </>;
  const content = (
        <div className="space-y-7">
          {event && <section id={event.key}>
            <h2 className="text-xl font-bold">{event.title}</h2>
            <SectionBody section={event} locale={locale} />
          </section>}
          <section id={overviewId} className="scroll-mt-20 space-y-4">
            {page.tables.map((table, index) => seed.id === "riasec-overview" && index === 0
              ? <RiasecQuickCards key={table.caption} table={table} locale={locale} />
              : <Table key={table.caption} table={wing && index === 0 ? {...table,note:undefined} : table} locale={locale} mobileColumns={mobileColumns} />)}
          </section>
          {reverse && sibling && <p>
            {page.tables[0]?.note && <>{page.tables[0].note}<br /></>}
            {locale === "en" ? "Switch the core first" : locale === "zh" ? "先对调主型" : "先交換主型"} · <a className="underline" href={prefix+"/personality/enneagram/wings/"+reverse}>{reverse}</a>
            {" · "}{locale === "en" ? "Keep the core and compare wings" : locale === "zh" ? "固定主型，再比较两翼" : "主型不變，再比較兩翼"} · <a className="underline" href={prefix+"/personality/enneagram"+sibling.pathSuffix}>{sibling.code}</a>
          </p>}
          {page.blocks.map(block => (
            <section key={block.id} id={block.id} data-citeable-block={block.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 id={seed.id === "salary-methodology" ? salaryMarketAnchors[block.id] : undefined}
                className="scroll-mt-20 text-xl font-bold text-slate-950">{block.question}</h2>
              <p data-citeable-text className="mt-3 leading-7"><strong>{block.text}</strong></p>
              <ol className="mt-3 list-decimal space-y-2 pl-6">
                {block.steps.map(step => <li key={step}>{step}</li>)}
              </ol>
              {block.editorialExample && <p className="mt-3 text-sm text-slate-600" data-editorial-example>{editorialNote}</p>}
              {block.source && (block.supportingSources
                ? <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {[block.source, ...block.supportingSources].map(id => {
                      const source = citation(id);
                      return <a key={id} className="text-sm text-sky-800 underline" href={source.url}>{source.title}</a>;
                    })}
                  </div>
                : <a className="mt-3 inline-block text-sm text-sky-800 underline" href={citation(block.source).url}>{citation(block.source).title}</a>)}
            </section>
          ))}
          {jobs.length > 0 && <CareerTaskVerificationCard {...evidenceProps} />}
          {remainder && <PublicContentAssetRenderer asset={remainder} locale={locale} embedded localizeTypeLinks={enneagramUpgrade} />}
          {page.reflection && <ScenarioReflectionBox locale={locale} steps={page.reflection} showCareerWorksheet={seed.family !== "enneagram"} />}
          <section className="rounded-2xl bg-slate-50 p-5">
            <h2 className="text-xl font-bold">{labels.tests}</h2>
            <p className="mt-2 leading-7">{labels.neutral}</p>
            {page.testDisplayName && locale === "zh-TW" &&
              <p className="mt-2 text-sm leading-6">在費馬繁體中文測驗頁上，這個原型顯示為「{page.testDisplayName}」。</p>}
            <ul className="mt-3 grid gap-1 sm:grid-cols-2">
              {referenceLinks(seed, locale).map(link => <li key={link.href}><a className="inline-flex min-h-11 items-center underline" href={link.href}>{link.label}</a></li>)}
            </ul>
          </section>
          {beforeFaq}
          <section id={asset && enneagramUpgrade ? "faq" : undefined} aria-labelledby="seed-faq-title">
            <h2 id="seed-faq-title" className="text-2xl font-bold">{labels.faq}</h2>
            <div className="mt-3 divide-y divide-slate-200">
              {faq.map(qa => <div data-seed-faq key={qa.question} className="py-4">
                <h3 className="font-semibold">{qa.question}</h3><p className="mt-2 leading-7">{qa.answer}</p>
              </div>)}
            </div>
          </section>
          <section aria-labelledby="seed-sources-title">
            <h2 id="seed-sources-title" className="text-xl font-bold">{labels.sources}</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {sources.map(source => <li key={source.url}><a className="underline" href={source.url}>{source.title}</a></li>)}
            </ul>
          </section>
          <nav aria-label={labels.sibling} className="flex flex-wrap gap-x-6 text-sm">
            <a className="inline-flex min-h-11 items-center underline" href={data.alternates["zh-CN"]} hrefLang="zh-CN">简体中文</a>
            <a className="inline-flex min-h-11 items-center underline" href={data.alternates["zh-TW"]} hrefLang="zh-TW">繁體中文</a>
            <a className="inline-flex min-h-11 items-center underline" href={data.alternates.en} hrefLang="en">English</a>
          </nav>
        </div>
  );
  return (
    <>
      <JsonLd id="core-encyclopedia-graph" data={seedGraph(data, locale, crumbs, faq, asset)} />
      {careerLayout && seed.family === "career-planning" ? careerLayout({
        locale, page, navigation,
        children: <div data-encyclopedia={seed.id} className="space-y-6"
          data-evidence-bytes={jobs.length ? Buffer.byteLength(JSON.stringify(evidenceProps)) : 0}>
          <div className="flex flex-col gap-4">{intro}</div>
          {content}
        </div>,
      }) : (
      <main className={reading.shell} data-encyclopedia={seed.id}
        data-evidence-bytes={jobs.length ? Buffer.byteLength(JSON.stringify(evidenceProps)) : 0}>
        <header className="flex flex-col gap-4 pb-5 pt-5 sm:gap-5 sm:pb-8 sm:pt-10">
          {navigation}
          <ReadingHero family={seed.family} subject={seed.id}><h1 className="m-0 text-[30px] font-bold leading-[1.16] tracking-tight text-slate-950 sm:text-[44px]">{asset?.title ?? page.title}</h1>
          {intro}</ReadingHero>
        </header>
        <Chapters locale={locale}>
        {seed.family==="jung-archetypes" && <Motives id={seed.id} locale={locale}/>}
        {seed.id==="riasec-overview" && <a className="inline-block py-4 font-semibold underline" href={prefix+"/learn/riasec/code"}>{locale==="en"?"Try a different Holland code order":locale==="zh"?"试试三字码换序":"試試何倫碼換序"}</a>}
        {content}</Chapters>
      </main>
      )}
    </>
  );
}
