import { AiDirectory } from "@/components/ai-suite/Directory";
import {getAllTests} from "@/lib/content";
import type {HubTestCardItem} from "@/lib/marketing/testsHubContent";
import { ToolLinks } from "@/components/quickplay/ToolLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { cache } from "react";
import { Container } from "@/components/layout/Container";
import { TraditionalPilotTests } from "@/components/i18n/zh-TW/TraditionalPilotTests";
import { TestsHubExperience } from "@/components/marketing/tests/TestsHubExperience";
import { ApiError } from "@/lib/api-client";
import { globalHistoryEntryAnchor, globalHistoryPath } from "@/lib/entertainment/global-history/config";
import { traditionalPracticeSlugs } from "@/lib/i18n/traditionalPracticePaths";
import { loadTraditionalPractice } from "@/lib/i18n/zh-TW/practiceQuestionnaires";
import { traditionalUi } from "@/lib/i18n/zh-TW/chiikawa";
import { relationshipQuestionnaireSlugs } from "@/lib/i18n/relationshipQuestionnairePaths";
import { loadTraditionalRelationshipQuestionnaire } from "@/lib/i18n/zh-TW/relationshipQuestionnaire";
import { getTestsHubContent } from "@/lib/marketing/testsHubContent";
import { questionnairePath } from "@/lib/questionnaires/paths";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const loadDirectory = cache(async () => {
  try {
    return await getTestsHubContent("zh-TW");
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await loadDirectory();
  return {
    title: content?.seo.title ?? traditionalUi.hub["zh-TW"],
    description: content?.seo.description ?? traditionalUi.available["zh-TW"],
    alternates: {
      canonical: `${SITE_URL}/zh-TW/tests`,
      languages: content ? {
        en: `${SITE_URL}/en/tests`,
        "zh-CN": `${SITE_URL}/zh/tests`,
        "zh-TW": `${SITE_URL}/zh-TW/tests`,
        "x-default": `${SITE_URL}/zh/tests`,
      } : undefined,
    },
  };
}

export default async function TraditionalTestsDirectory() {
  const [content, quizzes, practices, catalog] = await Promise.all([
    loadDirectory(),
    Promise.all(relationshipQuestionnaireSlugs.map(loadTraditionalRelationshipQuestionnaire)),
    Promise.all(traditionalPracticeSlugs.map(loadTraditionalPractice)),
    getAllTests("zh").catch(()=>[]),
  ]);
  const cards:HubTestCardItem[]=[];
  for(const test of catalog){
    if(!test.is_active||!test.is_public||!["JUNG_COGNITIVE_FUNCTIONS","JUNG_ARCHETYPES"].includes(test.scale_code??""))continue;
    const eight=test.scale_code==="JUNG_COGNITIVE_FUNCTIONS";
    const key=eight?"jung-cognitive-functions-test":"jung-test";
    cards.push({key,href:"/zh-TW/tests/"+key,title:eight?"榮格八維測驗":"榮格十二原型測驗",
      description:eight?"看看你平常怎麼觀察與做決定。":"從十二種角色了解自己重視的事。",
      questionsLabel:eight?"64 題":"48 題",durationLabel:eight?"約 13 分鐘":"約 10 分鐘",
      outputLabel:eight?"八種認知功能":"十二原型分布",primaryLabel:"查看測驗",previewVariant:"bars"});
  }
  const practiceSection = <section aria-labelledby="traditional-practice-quizzes" className="mt-8 space-y-4">
    <h2 id="traditional-practice-quizzes" className="text-2xl font-bold">知識與技能練習</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      {practices.filter(item => item !== null).map(({ quiz }) => <Link key={quiz.slug} href={questionnairePath("zh-TW", quiz.slug)} className="rounded-xl border border-slate-200 p-5">
        <h3 className="text-xl font-semibold underline">{quiz.title.zh}</h3>
        <p className="mt-3 leading-7">{quiz.description.zh}</p>
      </Link>)}
    </div>
  </section>;
  if (!content) return <Container as="main" className="py-10"><TraditionalPilotTests />{cards.map(c=><Link className="block py-3 underline" key={c.key} href={c.href}>{c.title}</Link>)}<AiDirectory locale="zh-TW" /><ToolLinks locale="zh-TW" />{practiceSection}</Container>;


  return <main>
    <TestsHubExperience content={content} locale="zh-TW" additionalCoreTests={cards} />
    <Container className="space-y-8 pb-16">
      <section aria-labelledby="traditional-interactive-stories" className="space-y-4">
        <h2 id="traditional-interactive-stories" className="text-2xl font-bold">互動故事</h2>
        <Link prefetch={false} href="/zh-TW/tests/explore" className="block rounded-xl border border-slate-200 bg-white p-5 underline">
          瀏覽繁體故事測驗
        </Link>
        <Link prefetch={false} href={globalHistoryPath("zh-TW")} className="block rounded-xl border border-slate-200 bg-white p-5 underline">
          {globalHistoryEntryAnchor["zh-TW"]}
        </Link>
      </section>
      {practiceSection}
      <section aria-labelledby="relationship-quizzes" className="space-y-4">
        <h2 id="relationship-quizzes" className="text-2xl font-bold">關係與溝通</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {quizzes.filter((quiz) => quiz !== null).map((quiz) => <Link key={quiz.slug} href={questionnairePath("zh-TW", quiz.slug)} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-xl font-semibold underline">{quiz.title.zh}</h3>
            <p className="mt-3 leading-7">{quiz.description.zh}</p>
          </Link>)}
        </div>
      </section>
    </Container>
    <AiDirectory locale="zh-TW" /><ToolLinks locale="zh-TW" />
  </main>;
}
