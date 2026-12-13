import type { ReactNode } from "react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { FRIENDSHIP_PATH } from "@/lib/friendship/routes";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { questionnairePath } from "@/lib/questionnaires/paths";
import { CONTINUE_EXPLORATION_ACTION_CATEGORIES, TRACKING_EVENTS } from "@/lib/tracking/events";

export function QuizNextLink({ target, locale, children }: {
  target: string;
  locale: DisplayLocale;
  children: ReactNode;
}) {
  const href = target === "friendship-quiz" ? `/${locale}${FRIENDSHIP_PATH}` : questionnairePath(locale, target);
  return (
    <TrackedEntryCtaLink
      href={href}
      className="underline underline-offset-4"
      eventName={TRACKING_EVENTS.CONTINUE_EXPLORATION}
      eventProperties={{
        action_category: CONTINUE_EXPLORATION_ACTION_CATEGORIES.READ_RELATED_CONTENT,
        entry_surface: `quiz_next_${target}`,
      }}
    >
      {children}
    </TrackedEntryCtaLink>
  );
}
