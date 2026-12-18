import { CollectionFinish } from "@/components/entertainment/landing/CollectionFinish";
import { InlineChoice } from "@/components/entertainment/landing/InlineChoice";
import { CollectionLayout } from "@/components/entertainment/landing/CollectionLayout";
import type { Questionnaire } from "@/lib/questionnaires/types";
import type { ReactNode } from "react";
import { DiscoveryCardArt } from "./DiscoveryCardArt";
import "./tests-design.css";
import "./explore-landing.css";
import "./explore-hero.css";

/** One visual shell for native questionnaires and authored stories; engines stay independent. */
export function ExploreTestShell({
  native,
  children,
  category = "framework",
  guide = false,
  slug = "",
  preview,
}: {
  native?: { quiz: Questionnaire; lang: string };
  children: ReactNode;
  category?: string;
  guide?: boolean;
  slug?: string;
  preview?: ReactNode;
}) {
  if (native && !guide) {
    const { quiz, lang } = native;
    const key = lang === "en" ? "en" : "zh";
    return (
      <CollectionLayout
        as={lang === "zh-TW" ? "main" : "div"}
        slug={slug}
        lang={lang}
        attributes={{ className: "explore-test-shell explore-landing" }}
        hero={null}
        question={
          <InlineChoice
            quiz={quiz}
            lang={lang}
            read={(value) => value[key]}
            label={
              lang === "en"
                ? "Start test"
                : lang === "zh-TW"
                  ? "開始測驗"
                  : "开始测试"
            }
          />
        }
        start={children}
        rows={quiz.profiles.map(({ id, title, headline, summary }) => ({
          id,
          name: title[key],
          detail:
            headline[key] && headline[key] !== title[key]
              ? headline[key]
              : summary[key],
        }))}
        closing={
          <>
            {preview}
            <CollectionFinish slug={slug} lang={lang} />
          </>
        }
      />
    );
  }
  return (
    <div
      data-portfolio-layout={preview ? "" : undefined}
      className={`explore-test-shell${guide ? " explore-guide-shell" : " explore-landing"}`}
    >
      {!guide && (
        <div className="explore-art" aria-hidden="true">
          <DiscoveryCardArt slug={slug} category={category} />
        </div>
      )}
      {children}
      {preview}
    </div>
  );
}
