import type { ReactNode } from "react";
import { getConversationFocus } from "@/content/career94/conversationFocus";
import { getConversationCandidates, type ConversationRole } from "@/content/career94/conversationRoles";
import { conversationChrome, getLocalizedConversation } from "@/content/career94/localizedConversation";
import { getReportRoleTitle } from "@/content/career94/localizedRoleCopy";
import type { Career94ReportLocale } from "@/content/career94/report-copy";
import { getLocalizedRoleReadingEvidence } from "./roleReadingEvidence";
import { readingRoles, type DeepReportData } from "./model";
import { CopyButton } from "./ReportControls";
import ui from "./result.module.css";
import edition from "./reading.module.css";

function buildConversation(report: DeepReportData, locale: Career94ReportLocale, interestOnly = false) {
  const focus = getConversationFocus(locale, report.archetype.id);
  if (!focus) return undefined;
  const roles: ConversationRole[] = [];
  const primary = readingRoles(report.directions).primary;
  for (const { role: job } of getConversationCandidates(primary)) {
    if (!job) continue;
    const evidence = getLocalizedRoleReadingEvidence(locale, job);
    if (!evidence) return undefined;
    roles.push({ slug: job.slug, name: getReportRoleTitle(locale, job), ...evidence });
  }
  return getLocalizedConversation(locale, interestOnly ? null : report.track, roles, focus);
}

export function canRenderCareerConversation(report: DeepReportData, locale: Career94ReportLocale) {
  return buildConversation(report, locale) !== undefined;
}

export function ReadingActions({ report, pdfHref, pdfAction, locale = "zh", interestOnly = false }: {
  report: DeepReportData;
  pdfHref?: string;
  pdfAction?: ReactNode;
  interestOnly?: boolean;
  locale?: Career94ReportLocale;
}) {
  const prompts = buildConversation(report, locale, interestOnly);
  if (!prompts) return null;
  const chrome = conversationChrome[locale];
  return <section id="reading-action-kit" className={edition.actionKit} aria-labelledby="career-ai-title">
    <h3 id="career-ai-title">{chrome.title}</h3>
    <p className={edition.actionKitIntro}>{(pdfHref || pdfAction) ? chrome.intro : chrome.readWithoutDownload}</p>
    {pdfHref && <a className={`${ui.secondary} ${edition.promptPdf}`} href={pdfHref} download>{chrome.pdf}</a>}
    {pdfAction}
    <ol className={edition.promptList} role="list">
      {prompts.map(({ id, title, keywords, paragraphs }, index) => <li key={id} className={edition.promptCard} data-ai-conversation={id}>
          <header className={edition.promptHead}>
            <div>
              <h4>{chrome.round(index + 1, title)}</h4>
              <p>{keywords.join(" · ")}</p>
            </div>
            <CopyButton text={paragraphs.join("\n\n")} locale={locale}>{chrome.copy(index + 1)}</CopyButton>
          </header>
          <div className={edition.promptBody}>
            {paragraphs.map(text => <p key={text}>{text}</p>)}
          </div>
        </li>)}
    </ol>
  </section>;
}
