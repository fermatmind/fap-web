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
import { hasInterestDirectory, isBilingualInterestDirectoryPath, RIC_INTEREST_ARTICLE } from "@/lib/career/interestDirectoryRoutes";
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

async function readInterest(params: Props["params"]) {
  const { locale: displayLocale, code } = await params;
  if (displayLocale === "zh-TW" && isBilingualInterestDirectoryPath(`/career/interests/${code}`)) notFound();
  if (displayLocale !== "zh" && displayLocale !== "en" && displayLocale !== "zh-TW") notFound();
  const locale = displayLocale === "zh-TW" ? "zh" : displayLocale;
  if (!hasReleasedCareerInterestCode(displayLocale, code)) notFound();
  const topic = getReleasedCareerInterest(code, locale);
  if (!topic) notFound();
  const translate = displayLocale === "zh-TW" ? await loadTraditionalAssessmentText() : (value: string) => value;
  const path = `/${displayLocale}/career/interests/${code}`;
  return { locale, displayLocale, code, topic, translate, path } as const;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: language, code: slug } = await params;
  const suffix = "/career/interests/" + slug;
  if (encyclopediaEntry(language, "/" + language + suffix)) return encyclopediaMetadata(language, suffix);
  const { locale, displayLocale, code, topic, translate, path } = await readInterest(params);
  if (displayLocale === "zh-TW") return traditionalSearchMetadata(path, {
    title: translate(topic.name),
    description: translate(topic.summary),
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
  const { locale, displayLocale, code, topic, translate, path } = await readInterest(params);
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
      <Container as="article" className="max-w-4xl space-y-8 py-10 sm:py-14">
        <JsonLd id={`career-interest-${code}`} data={buildWebPageJsonLd({
          path, locale, title: translate(topic.name), description: translate(topic.summary),
        })} />
        <Breadcrumb items={[
          { label: translate(zh ? "首页" : "Home"), href: `/${displayLocale}` },
          { label: translate(zh ? "职业测试" : "Career tests"), href: `/${displayLocale}/career/tests` },
          { label: topic.code },
        ]} />
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{translate(topic.name)}</h1>
          <p className="text-lg leading-8 text-slate-700">{directory?.intro ?? translate(topic.summary)}</p>
          {directory && code === "ric" ? (
            <Link href={`/${locale}/articles/${RIC_INTEREST_ARTICLE}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {zh ? "阅读完整 RIC 代码解读" : "Read the full RIC code guide"}
            </Link>
          ) : null}
          <p className="text-sm leading-6 text-slate-700">
            {translate(zh
              ? "这里采用美国 O*NET 31.0 的职业兴趣代码。代码描述工作活动的兴趣特征，具体任务和入行要求请查看职业档案。"
              : "These U.S. O*NET 31.0 codes describe the interests associated with work activities. See each profile for its tasks and entry requirements.")}
            {" "}<a className="underline underline-offset-4" href={CAREER_INTEREST_SOURCE}>O*NET 31.0</a>
          </p>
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
        ) : occupationSections(groups, displayLocale, translate)}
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
          {translate(zh ? "做免费的霍兰德职业兴趣测评" : "Take the free Holland career interest assessment")}
        </Link>
      </Container>
    </main>
  );
}
