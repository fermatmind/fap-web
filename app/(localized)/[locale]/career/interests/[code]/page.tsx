import { interestReader } from "@/components/encyclopedia/atlas/interestReader";
import { editionRoute } from "@/components/encyclopedia/atlas/Edition";
import { interestPaths } from "@/lib/encyclopedia/atlas";
import traditionalInterest from "@/lib/career/interestRelease.zh-TW.json";
import { siaPermutationSlugs } from "@/lib/encyclopedia/content";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareerInterestDirectory } from "@/components/career/CareerInterestDirectory";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { CAREER_INTEREST_SOURCE } from "@/lib/career/explorationPilot";
import { getInterestDirectory } from "@/lib/career/interestDirectory";
import { hasInterestDirectory, isTraditionalCombinationInterestPath, RIC_INTEREST_ARTICLE } from "@/lib/career/interestDirectoryRoutes";
import { getReleasedCareerInterest, getReleasedCareerInterestEvidence, releasedInterestReaderParams } from "@/lib/career/interestRelease";
import { hasReleasedCareerInterestCode } from "@/lib/career/interestReleaseCodes";
import { encyclopediaEntry } from "@/lib/encyclopedia/registry";
import { EncyclopediaPage, encyclopediaMetadata } from "@/components/encyclopedia/EncyclopediaPage";
import { buildWebPageJsonLd } from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return releasedInterestReaderParams();
}

type Props = { params: Promise<{ locale: string; code: string }> };

const taiwanCombinationSummary: Record<string, string> = {
  icr: "從分析問題開始，比較工作中依規格核對與動手操作的份量。目錄依美國 O*NET 興趣代碼分組。",
  scr: "協助他人之後，有些職務還得照流程記錄，或親手操作設備。以下區分美國 O*NET 同碼與異序職業。",
  cer: "先按規格處理資料，再看哪些職務需要協調人力或現場操作。以下是依美國 O*NET 興趣代碼分組的職業。",
  cir: "從整理與查核資料出發，比較哪些工作還要追查異常或動手檢驗。下方職業依美國 O*NET 興趣代碼分列。",
  cre: "比較依程序作業的職務，有些著重設備操作，有些還需協調人員和進度。目錄採美國 O*NET 興趣代碼。",
  rac: "先看製作或操作任務，再比較構想設計與按規格記錄占多少工時。目錄採美國 O*NET 興趣代碼。",
  rce: "從實作或設備操作開始，找出也要遵循檢查流程與安排進度的職務。目錄按美國 O*NET 興趣代碼整理。",
  rcs: "比較需要動手處理、按步驟記錄、並與服務對象互動的工作。下方分列美國 O*NET 同碼及異序職業。",
  cri: "從表單與查核流程開始，再看職務是否也要操作儀器或分析測量結果。目錄依美國 O*NET 興趣代碼分組。",
  eci: "從協調決策與推進工作出發，找出也需追蹤流程、分析資料的職務。下方分列美國 O*NET 同碼及異序職業。",
  sce: "先觀察服務他人的任務，再比較職務對紀錄、分工與決策的要求。目錄按美國 O*NET 興趣代碼整理。",
  ces: "從維護紀錄開始，比較需要協調安排與回應他人需求的工作。目錄分列美國 O*NET 同碼及異序職業。",
  cei: "先看登錄和查核，再比對推進流程與追查資料差異的任務。下方可分別比較美國 O*NET 同碼及異序職業。",
  sic: "先看協助他人的任務，再比較蒐集線索和追蹤紀錄的份量。目錄依美國 O*NET 興趣代碼分組。",
  iec: "從查證問題出發，比較提出建議、協調決策與留下紀錄的工作。下方是美國 O*NET 同碼及異序職業。",
  sec: "比較面對服務或教學需求時，如何安排資源、協調分工並追蹤紀錄。下方職業以美國 O*NET 代碼分組。",
  sir: "從協助他人出發，觀察哪些職務還需要分析原因或實際操作。目錄區分美國 O*NET 同碼及異序職業。",
  ecr: "先看推進計畫和協調工作，再比較流程查核與設備操作。可從美國 O*NET 興趣代碼相同或異序的職業開始。",
};

async function readInterest(params: Props["params"]) {
  const { locale: displayLocale, code } = await params;
  if (displayLocale !== "zh" && displayLocale !== "en" && displayLocale !== "zh-TW") notFound();
  const locale = displayLocale === "zh-TW" ? "zh" : displayLocale;
  if (!hasReleasedCareerInterestCode(displayLocale, code)) notFound();
  const topic = getReleasedCareerInterest(code, locale);
  if (!topic) notFound();
  const translate = displayLocale === "zh-TW" ? await loadTraditionalAssessmentText() : (value: string) => value;
  const path = `/${displayLocale}/career/interests/${code}`;
  const traditionalCombo = displayLocale === "zh-TW" && isTraditionalCombinationInterestPath(`/career/interests/${code}`);
  const axisNames = { R: "現實型", I: "研究型", A: "藝術型", S: "社會型", E: "企業型", C: "常規型" } as const;
  const ordered = traditionalCombo ? [...topic.code].map(axis => axisNames[axis as keyof typeof axisNames]).join("、") : "";
  const title = traditionalCombo ? `何倫碼 ${topic.code}（${ordered}）：職業與工作任務` : translate(topic.name);
  const description = traditionalCombo
    ? taiwanCombinationSummary[code]
    : translate(topic.summary);
  return { locale, displayLocale, code, topic, translate, path, title, description, traditionalCombo } as const;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: language, code: slug } = await params;
  const suffix = "/career/interests/" + slug;
  if (interestPaths.has(suffix) && hasReleasedCareerInterestCode(language, slug)) {
    return interestReader(
      () => editionRoute(suffix).metadata({ params }),
      () => directorygenerateMetadata({ params }),
    );
  }
  if (interestPaths.has(suffix)) return editionRoute(suffix).metadata({ params });
  return directorygenerateMetadata({ params });
}

async function directorygenerateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: language, code: slug } = await params;
  const suffix = "/career/interests/" + slug;
  if (encyclopediaEntry(language, "/" + language + suffix)) return encyclopediaMetadata(language, suffix);
  const { locale, displayLocale, code, topic, path, title, description } = await readInterest(params);
  if (displayLocale === "zh-TW") return traditionalSearchMetadata(path, {
    title, description,
    alternates: { canonical: path },
    robots: { index: false, follow: true },
  });
  return buildPageMetadata({
    locale,
    pathname: topic.path,
    title: topic.name,
    description: topic.summary,
    alternatesByLocale: {
      zh: `/zh/career/interests/${code}`,
      en: `/en/career/interests/${code}`,
      ...(isTraditionalCombinationInterestPath(suffix) ? { xDefault: `/en/career/interests/${code}` } : {}),
    },
  });
}

type Topic = NonNullable<ReturnType<typeof getReleasedCareerInterest>>;
type Job = Topic["exact"][number];

function occupationSections(
  groups: { id: string; name: string; jobs: Job[] }[],
  displayLocale: "zh" | "zh-TW" | "en",
  translate: (value: string) => string,
  enhanced = false,
) {
  const locale = displayLocale === "zh-TW" ? "zh" : displayLocale;
  const localizedCopy = (slug: string, copy: Job["copy"]["zh"]) => {
    if (displayLocale !== "zh-TW") return copy;
    return (enhanced ? (traditionalInterest as Partial<Record<string, typeof copy>>)[slug] : undefined) ??
      { name: translate(copy.name), summary: translate(copy.summary) };
  };
  return groups.filter(({ jobs }) => jobs.length > 0).map(({ id, name, jobs }) => (
    <section key={id} data-interest-group={enhanced ? id : undefined} aria-labelledby={`interest-${id}`} className="space-y-3">
      <h2 id={`interest-${id}`} className="text-xl font-semibold">{translate(name)}</h2>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
        {jobs.map(({ slug, onet, interest, copy }) => {
          const job = localizedCopy(slug, copy[locale]);
          return (
            <li key={slug} data-interest-job={enhanced ? slug : undefined} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold">
                <Link className="underline underline-offset-4" prefetch={enhanced ? false : undefined} href={`/${displayLocale}/career/jobs/${slug}`}>{job.name}</Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{job.summary}</p>
              <p className="mt-2 text-sm text-slate-700">
                {interest} · <a className="underline underline-offset-4" href={`https://www.onetonline.org/link/summary/${onet}`}>{onet}</a>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  ));
}

export default async function CareerInterestPage({ params }: Props) {
  const { locale: language, code: slug } = await params;
  const suffix = "/career/interests/" + slug;
  if (interestPaths.has(suffix) && hasReleasedCareerInterestCode(language, slug)) {
    return interestReader(
      () => editionRoute(suffix).page({ params }),
      () => directoryCareerInterestPage({ params }),
    );
  }
  if (interestPaths.has(suffix)) return editionRoute(suffix).page({ params });
  return directoryCareerInterestPage({ params });
}

async function directoryCareerInterestPage({ params }: Props) {
  const { locale: language, code: slug } = await params;
  const suffix = "/career/interests/" + slug;
  if (encyclopediaEntry(language, "/" + language + suffix) &&
    (language === "zh" || language === "zh-TW" || language === "en")) {
    const locale = language === "en" ? "en" : "zh";
    const translate = language === "zh-TW" ? await loadTraditionalAssessmentText() : (value: string) => value;
    const topic = getReleasedCareerInterest(slug, locale);
    const directory = topic ? occupationSections([
      { id: "exact", name: locale === "zh" ? `以 ${topic.code} 为首位的职业` : `Occupations with ${topic.code} first`, jobs: topic.exact },
      { id: "related", name: locale === "zh" ? "包含相同兴趣的其他职业" : "Other occupations with shared interests", jobs: topic.related },
    ], language, translate, true) : (
      <details data-interest-permutations className="rounded-2xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer font-semibold">{language === "en" ? "Occupations with the same letters in a different order" :
          language === "zh-TW" ? "同字母異序的職業檔案" : "同字母异序的职业档案"}</summary>
        <div className="mt-4 space-y-4">
          {occupationSections(Object.entries(siaPermutationSlugs).map(([code, slugs]) => ({
            id: code, name: code, jobs: slugs.flatMap(slug => {
              const evidence = getReleasedCareerInterestEvidence(slug);
              return evidence ? [{ slug, ...evidence }] : [];
            }),
          })), language, translate, true)}
        </div>
      </details>
    );
    return <EncyclopediaPage locale={language} suffix={suffix} beforeFaq={directory} />;
  }
  const { locale, displayLocale, code, topic, translate, path, title, description, traditionalCombo } = await readInterest(params);
  const zh = locale === "zh";
  const directory = displayLocale !== "zh-TW" && hasInterestDirectory(`/career/interests/${code}`)
    ? getInterestDirectory(code, locale, topic)
    : null;
  const primary = code.length === 1;
  const exactGroups = code === "si" ? [
    {
      id: "exact-education",
      name: zh ? "教育与培训" : "Education and training",
      jobs: topic.exact.filter(job => job.onet.startsWith("25-") || job.slug === "training-and-development-specialists"),
    },
    {
      id: "exact-health",
      name: zh ? "医疗与康复" : "Healthcare and rehabilitation",
      jobs: topic.exact.filter(job => job.onet.startsWith("29-")),
    },
    {
      id: "exact-support",
      name: zh ? "心理与社会支持" : "Mental health and social support",
      jobs: topic.exact.filter(job => job.onet.startsWith("21-")),
    },
  ] : [
    {
      id: "exact",
      name: primary
        ? (zh ? `以 ${topic.code} 为首位的职业` : `Occupations with ${topic.code} first`)
        : (zh ? `代码为 ${topic.code} 的职业` : `Occupations with the code ${topic.code}`),
      jobs: topic.exact,
    },
  ];
  const groups = [
    ...exactGroups,
    {
      id: "related",
      name: zh ? "包含相同兴趣的其他职业" : "Other occupations with shared interests",
      jobs: topic.related,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <Container as="article" className={traditionalCombo ? "max-w-4xl space-y-5 py-5 sm:py-12" : "max-w-4xl space-y-8 py-10 sm:py-14"}>
        <JsonLd id={`career-interest-${code}`} data={buildWebPageJsonLd({
          path, locale: traditionalCombo ? displayLocale : locale, title, description,
        })} />
        <Breadcrumb items={[
          { label: translate(zh ? "首页" : "Home"), href: `/${displayLocale}` },
          { label: translate(zh ? "职业测试" : "Career tests"), href: `/${displayLocale}/career/tests` },
          { label: topic.code },
        ]} />
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h1>
          <p data-direct-answer={traditionalCombo || undefined} className="text-lg leading-8 text-slate-700">{directory?.intro ?? description}</p>
          {directory && code === "ric" ? (
            <Link href={`/${locale}/articles/${RIC_INTEREST_ARTICLE}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {zh ? "阅读完整 RIC 代码解读" : "Read the full RIC code guide"}
            </Link>
          ) : null}
          <p className="text-sm leading-6 text-slate-700">
            {traditionalCombo ? "目錄採用美國 O*NET 31.0 資料。挑職缺時，請另外確認工作地點的資格、工時和日常職責。" : translate(zh
              ? "这里采用美国 O*NET 31.0 的职业兴趣代码。代码描述工作活动的兴趣特征，具体任务和入行要求请查看职业档案。"
              : "These U.S. O*NET 31.0 codes describe the interests associated with work activities. See each profile for its tasks and entry requirements.")}
            {" "}<a className="underline underline-offset-4" href={CAREER_INTEREST_SOURCE}>O*NET 31.0</a>
          </p>
          {traditionalCombo && (
            <a href="#interest-occupations" data-first-cta className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">查看職業目錄</a>
          )}
        </header>
        {code === "si" && (
          <section aria-labelledby="si-task-examples" className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 id="si-task-examples" className="text-xl font-semibold">
              {translate(zh ? "同样是理解需求，工作产出有什么不同？" : "Same goal, different outputs: how do these jobs understand needs?")}
            </h2>
            <p className="leading-7 text-slate-700">
              {translate(zh
                ? "SI 的首位是社会型，第二位是研究型。作业治疗师观察日常活动中的困难并评估训练需要；医疗社工评估支持需求并协调出院资源；培训与发展专员收集学习需求并检查课程效果。前两类涉及专业服务，入行要求因地区与岗位而异。"
                : "SI starts with Social, followed by Investigative. Occupational therapists observe difficulties with daily activities and assess needs. Healthcare social workers assess support needs and coordinate discharge resources. Training and development specialists identify learning needs and evaluate training. Requirements for clinical and social services vary by role and location.")}
            </p>
            <p className="leading-7 text-slate-700">
              {translate(zh
                ? "试做：以一份虚构的新人培训反馈为例，写两个澄清问题，再选一项可观察的结果检查培训是否奏效。下方先列完整代码为 SI 的职业，再列包含 S、I 但代码不同的职业。"
                : "Try this: read fictional feedback about a new-hire training session. Write two clarifying questions and choose one observable outcome to check whether the session helped. The exact SI occupations appear first, followed by occupations with S and I in a different code.")}
            </p>
          </section>
        )}
        {directory ? (
          <CareerInterestDirectory code={topic.code} locale={locale} exact={directory.exact} relatedGroups={directory.relatedGroups} />
        ) : traditionalCombo ? <div id="interest-occupations" className="space-y-6">{occupationSections([
          { id: "exact", name: `興趣代碼為 ${topic.code} 的職業`, jobs: topic.exact },
          { id: "related", name: "字母相同、順序不同的職業", jobs: topic.related },
        ], displayLocale, value => value, true)}</div> : occupationSections(groups, displayLocale, translate)}
        {directory && directory.other.length > 0 ? (
          <details className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-semibold">
              {zh ? `更多职业（${directory.other.length}）` : `More occupations (${directory.other.length})`}
            </summary>
            <p className="text-sm text-slate-700">
              {zh ? "此处保留原目录的其他职业，准备度筛选适用于上方有分级的职业。" : "These additional occupations come from the existing directory. The preparation filter applies to the occupations above."}
            </p>
            <ul className="m-0 grid list-none gap-x-4 gap-y-2 p-0 sm:grid-cols-2">
              {directory.other.map(({ slug, interest, copy }) => (
                <li key={slug} className="text-sm">
                  <Link className="underline underline-offset-4" prefetch={false} href={`/${locale}/career/jobs/${slug}`}>{copy[locale].name}</Link>{" · "}{interest}
                </li>
              ))}
            </ul>
          </details>
        ) : null}
        <Link className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
          href={`/${displayLocale}/tests/holland-career-interest-test-riasec`}>
          {traditionalCombo ? "開始何倫職業興趣測驗（60 題）" : translate(zh ? "做免费的霍兰德职业兴趣测评" : "Take the free Holland career interest assessment")}
        </Link>
      </Container>
    </main>
  );
}
