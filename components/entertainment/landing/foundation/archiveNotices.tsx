import { archiveText } from "./archiveText";
import type { Questionnaire } from "@/lib/questionnaires/types";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { QuestionnaireCbiAttribution } from "@/components/questionnaires/QuestionnaireCbiAttribution";
import { QuestionnaireCtl41Attribution } from "@/components/questionnaires/QuestionnaireCtl41Attribution";
import { QuestionnaireFds32Attribution } from "@/components/questionnaires/QuestionnaireFds32Attribution";
import { QuestionnaireMfq2Attribution } from "@/components/questionnaires/QuestionnaireMfq2Attribution";
import { QuestionnaireSapsAttribution } from "@/components/questionnaires/QuestionnaireSapsAttribution";
import { QuestionnaireSd4Attribution } from "@/components/questionnaires/QuestionnaireSd4Attribution";
import { Tipi10Attribution } from "@/components/questionnaires/Tipi10Attribution";

export async function archiveNotice(q: Questionnaire, lang: DisplayLocale) {
  const traditional = lang === "zh-TW";
  const locale = lang === "en" ? "en" : "zh";
  const translate = traditional
    ? await loadTraditionalAssessmentText()
    : (s: string) => s;
  const copy = (s: string) => archiveText(q.slug, lang, translate(s));
  const props = { locale, traditional, copy } as const;
  if (q.kind === "cbi") return <QuestionnaireCbiAttribution {...props} />;
  if (q.kind === "ctl41") return <QuestionnaireCtl41Attribution {...props} />;
  if (q.kind === "fds32") return <QuestionnaireFds32Attribution {...props} />;
  if (q.kind === "tipi10") return <Tipi10Attribution {...props} />;
  if (q.slug === "morality-6")
    return <QuestionnaireMfq2Attribution {...props} />;
  if (q.slug === "dark-tetrad-sd4")
    return <QuestionnaireSd4Attribution {...props} />;
  if (q.kind === "saps")
    return traditional ? (
      <p>
        八題英文陳述與計分方式出自 Rice、Richardson 與 Tueller（2014）的
        SAPS，依作者實驗室說明使用與翻譯。中文工作譯稿尚未獨立驗證，並未獲原作者背書。
      </p>
    ) : (
      <QuestionnaireSapsAttribution locale={locale} />
    );
  const info: unknown = Reflect.get(q, q.kind);
  if (
    !info ||
    typeof info !== "object" ||
    !("attribution" in info) ||
    !("editionNotice" in info)
  )
    return null;
  const parts = [info.attribution, info.editionNotice].map((item) =>
    item && typeof item === "object" ? Reflect.get(item, locale) : null,
  );
  return (
    <>
      {parts.map((v, i) =>
        typeof v === "string" ? <p key={i}>{copy(v)}</p> : null,
      )}
    </>
  );
}
