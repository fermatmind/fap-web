import type { DisplayLocale } from "@/lib/i18n/locales";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { HollandInlineStart } from "../HollandFlagshipInteraction";
import { Career94FirstAnswer } from "../Career94FirstAnswer";

export type FlagshipFirstQuestion =
  | { kind: "riasec"; locale: DisplayLocale; href: string; name: string }
  | { kind: "career94"; question: Career94FirstQuestion; href: string; progress: string; hint: string; resume: string };

export function FlagshipFirstQuestionCard({ handoff }: { handoff: FlagshipFirstQuestion }) {
  if (handoff.kind === "riasec") {
    return <HollandInlineStart locale={handoff.locale} href={handoff.href} name={handoff.name} />;
  }
  return <Career94FirstAnswer question={handoff.question} href={handoff.href} progress={handoff.progress} hint={handoff.hint} resume={handoff.resume} />;
}
