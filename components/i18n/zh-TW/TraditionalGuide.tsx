import type { ReactNode } from "react";
import { EditorialGuide, GuideLinks } from "@/components/questionnaires/EditorialGuide";
import { questionnaireGuidePath } from "@/lib/questionnaires/paths";
import type { QuestionnaireProfile } from "@/lib/questionnaires/types";
import { publicReadingFamily, usesEditorialGuide } from "@/lib/questionnaires/editorialGuides";

type Props = {
  slug: string;
  entry: string;
  quizTitle: string;
  profile: QuestionnaireProfile;
  profiles: QuestionnaireProfile[];
  languages: ReactNode;
  originalIntro: ReactNode;
  heading?: string;
  children: ReactNode;
};

export function TraditionalGuide({ slug, entry, quizTitle, profile, profiles, languages, originalIntro, heading, children }: Props) {
  if (!usesEditorialGuide("zh-TW", slug, profile.id)) {
    return <article className="mx-auto w-full max-w-3xl space-y-6 px-[var(--fm-container-gutter)] py-10">
      {languages}{originalIntro}{children}
    </article>;
  }
  return <EditorialGuide readingFamily={publicReadingFamily(slug, profile.id)} subject={profile.id} locale="zh-TW" title={profile.title.zh} summary={profile.summary.zh}
    entry={entry} quizTitle={quizTitle} guideLabel="完整公開指南" navigation={languages}
    sections={profile.sections}
    related={slug !== "bleach" && <GuideLinks heading={heading ?? "其他公開結果指南"} items={profiles.filter(item => item.id !== profile.id).map(item => ({
      href: questionnaireGuidePath("zh-TW", slug, item.id), title: item.title.zh,
    }))} />}>
    {children}
  </EditorialGuide>;
}
