import { getChoiceProfile } from "./career-choice.zh-CN";
import english from "./conversation-focus.en.json";
import type { ConversationFocus } from "./conversationRoles";
import traditionalChoices from "./choice-profile-cases.zh-TW.json";
import traditionalPlan from "./report-chapters.zh-TW.json";
import { getReportChapterCopy } from "./reportChapters";
import type { Career94ReportLocale } from "./report-copy";

export function getConversationFocus(locale: Career94ReportLocale, id: string): ConversationFocus | undefined {
  if (id === "protected") return undefined;
  if (locale === "en") {
    return Object.prototype.hasOwnProperty.call(english, id) ? english[id as keyof typeof english] : undefined;
  }
  if (locale === "zh-TW") {
    if (!Object.prototype.hasOwnProperty.call(traditionalPlan.entries, id) || !Object.prototype.hasOwnProperty.call(traditionalChoices, id)) return undefined;
    const { action, artifact } = traditionalPlan.entries[id as keyof typeof traditionalPlan.entries];
    return { action, artifact, compareQuestion: traditionalChoices[id as keyof typeof traditionalChoices].question };
  }
  const { action, artifact } = getReportChapterCopy(id);
  return { action, artifact, compareQuestion: getChoiceProfile(id).question };
}
