import { archetypeContent } from "@/content/tests/flagship/jung-test";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { wording } from "@/content/tests/flagship/enneagram-personality-test-nine-types/wording";
import { firstByLocale } from "@/lib/quiz/jungFirst";
import { defineFlagshipLanding } from "./FlagshipLandingShell";
import { FlagshipFirstQuestionCard } from "./FlagshipFirstQuestionCard";
import { FlagshipPrimaryLink } from "./FlagshipHero";
import { ArchetypeFirst } from "./ArchetypeInteraction";
import { StructuredChapter } from "./sections/StructuredChapter";
import { archetypeVisuals } from "./sections/ArchetypeVisuals";
import local from "../career94-rebuild.module.css";
import styles from "../holland-flagship.module.css";
import css from "./sections/profile-visuals.module.css";

export const ArchetypeFlagshipLanding = defineFlagshipLanding<{ locale?: DisplayLocale }>(
  ({ locale = "zh" }) => {
    const t = wording(locale);
    const { jung, answerExamples, take } = archetypeContent[locale];
    const { ArchetypeVisual, RoleHero } = archetypeVisuals(locale);
    const primaryCta = {
      href: take,
      label: t("免费开始 48 题荣格测试", "免費開始 48 題榮格測驗", "Start the free 48-item archetype test"),
      testId: "free-assessment-start-archetypes",
      unavailableLabel: t("暂时无法开始测试", "暫時無法開始測驗", "Test temporarily unavailable"),
      switchLink: {
        href: `/${locale}/tests/jung-cognitive-functions-test`,
        label: t("找的是荣格八维认知功能？去测八维 →", "想測八種認知功能？前往榮格八維測驗 →", "Looking for the eight cognitive functions? Take the test →"),
      },
      eventProperties: {
        test_slug: "jung-archetypes",
        landing_path: `/${locale}/tests/jung-test`,
        entry_surface: "test_detail",
      },
    };
    return {
      locale,
      brand: t("荣格十二原型", "榮格十二原型", "Jungian 12 Archetypes"),
      root: "div",
      className: local.landing + " " + css.guide + " " + css.roles,
      attributes: { "data-profile-landing": "archetypes" },
      hero: jung.hero,
      heroOptions: { headerAttributes: { id: "what-it-is" } },
      heroPreview: <RoleHero />,
      primaryCta,
      firstQuestion: (
        <FlagshipFirstQuestionCard
          interaction={ArchetypeFirst}
          handoff={{
            locale,
            question: firstByLocale[locale],
            cta: primaryCta,
            className: styles.practice,
            resumeLink: (
              <FlagshipPrimaryLink
                cta={{
                  ...primaryCta,
                  label: t("继续上次的荣格测试", "繼續上次的榮格測驗", "Resume the Jungian Archetypes Test"),
                  testId: "jung-resume",
                }}
              />
            ),
          }}
        />
      ),
      toc: t("本页导览", "本頁導覽", "On this page"),
      sections: t("个章节", "個章節", "chapters"),
      chapters: jung.chapters,
      faq: jung.faq,
      closing: jung.closing,
      renderChapters: (closing) =>
        Object.fromEntries(
          jung.chapters.map((chapter) => [
            chapter.id,
            <>
              {chapter.id === "choose-version" ? (
                <div className={styles.zhEditorialBody + " " + styles.zhEditorialDark + " " + css.roleFlow}>
                  <p className={styles.zhFlowIntro}>{chapter.lead}</p>
                  <ol
                    className={styles.zhFlowSteps}
                    aria-label={t(
                      "从作答到十二原型报告的三个步骤",
                      "從作答到十二原型報告的三個步驟",
                      "Three steps from your answers to your archetype report",
                    )}
                  >
                    {chapter.blocks[0].items.map((item, i) => (
                      <li key={item.title}>
                        <span className={styles.zhFlowStepNumber} aria-hidden="true">
                          {i + 1}
                        </span>
                        <h3>{item.title}</h3>
                        <p>
                          {item.text}
                          {"link" in item && !("fields" in item) && (
                            <a className={styles.zhInlineLink} href={item.link.href}>
                              {item.link.label}
                            </a>
                          )}
                        </p>
                        {"fields" in item && (
                          <div className={styles.zhFlowExample}>
                            <span>{item.fields[0].label}</span>
                            <p>
                              {item.fields[0].text}
                              {"link" in item && (
                                <a className={styles.zhInlineLink} href={item.link.href}>
                                  {item.link.label}
                                </a>
                              )}
                            </p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                  <details className={css.answerExamples}>
                    <summary>
                      {t(
                        "拿不准怎么选？看 12 个原型的作答示例",
                        "不知道怎麼選？看看 12 個原型的作答範例",
                        "Unsure how to answer? See examples for all 12 archetypes",
                      )}
                    </summary>
                    <p>
                      {t(
                        "以下是帮助回想经历的生活片段，正式题目另有表述。每个例子都可以有不同答案。",
                        "以下情境幫你回想自己的經歷，正式題目的寫法會有所不同。每個例子都可能有不同答案，無須猜哪個選項代表哪個原型。",
                        "These examples help you recall your experiences. The actual items use different wording. Each example allows different answers. There’s no need to guess which option goes with a particular role.",
                      )}
                    </p>
                    <div>
                      {answerExamples.map(([role, title, text], index) => (
                        <article key={role} data-example-role={role}>
                          <span aria-hidden="true">{index + 1}</span>
                          <h3>{role}</h3>
                          <strong>{title}</strong>
                          <p>{text}</p>
                        </article>
                      ))}
                    </div>
                  </details>
                  <small data-start-note>{chapter.blocks[1].reassurance}</small>
                  <div className={styles.zhFlowStart}>
                    <FlagshipPrimaryLink cta={{ ...primaryCta, testId: "free-assessment-start-mid" }} />
                  </div>
                </div>
              ) : (
                <StructuredChapter
                  chapter={chapter}
                  copy={jung}
                  primaryCta={primaryCta}
                  renderPlot={(plot) => <ArchetypeVisual {...plot} />}
                />
              )}
              {chapter.id === "faq" && closing}
            </>,
          ]),
        ),
    };
  },
);
