import { Children, isValidElement, type ReactNode } from "react";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import { collectionEntry } from "./collection";

export function VisualQuestion({
  question,
  children,
  open,
  marker,
  extra,
}: {
  question: ReactNode;
  children: ReactNode;
  open: boolean;
  marker?: boolean | string;
  extra?: ReactNode;
}) {
  return (
    <details data-ent-faq={marker} open={open}>
      <summary>{question}</summary>
      <p data-ent-faq-answer={marker}>{children}</p>
      {extra}
    </details>
  );
}
export function VisualFAQ({
  caption,
  title,
  children,
  id,
  sectionId,
  classic = false,
}: {
  caption: ReactNode;
  title: ReactNode;
  children: ReactNode;
  id: string;
  sectionId?: string;
  classic?: boolean;
}) {
  return (
    <section
      className={classic ? "questions " + iq.page : iq.page}
      data-visual-faq=""
      id={sectionId}
      aria-labelledby={id}
    >
      <div className={iq.heading}>
        <span>{caption}</span>
        <h2 id={id}>{title}</h2>
      </div>
      <div className={iq.iqQuestions} data-faq-panel="">
        {children}
      </div>
    </section>
  );
}
export function faqCaption(lang: string) {
  return lang === "en"
    ? "Frequently asked questions"
    : lang === "zh-TW"
      ? "常見問題"
      : "常见问题";
}
export function faqTitle(lang: string, name: string) {
  return lang === "en" ? name + " FAQ" : name + faqCaption(lang);
}
// Keep the original citation components and locale-specific inline links inside each answer.
export function NativeFAQ({
  slug,
  lang,
  name,
  children,
}: {
  slug: string;
  lang: string;
  name: string;
  children: React.ReactElement<{ children: ReactNode }>;
}) {
  const family = collectionEntry(slug, lang)?.family;
  if (
    family !== "archetype" &&
    family !== "questionnaire" &&
    family !== "calculator"
  )
    return children;
  const [heading, ...items] = Children.toArray(children.props.children);
  if (!isValidElement<{ id?: string; children: ReactNode }>(heading))
    throw Error("Missing FAQ title: " + slug);
  const title = heading.props.children;
  return (
    <VisualFAQ
      id={heading.props.id ?? "questionnaire-faq"}
      caption={faqCaption(lang)}
      title={title === faqCaption(lang) ? faqTitle(lang, name) : title}
    >
      {items.map((item, i) => {
        if (!isValidElement<{ children: ReactNode }>(item))
          throw Error("Invalid FAQ: " + slug);
        const [q, a] = Children.toArray(item.props.children);
        if (
          !isValidElement<{ children: ReactNode }>(q) ||
          !isValidElement<{ children: ReactNode }>(a) ||
          q.type !== "h3" ||
          a.type !== "p"
        )
          throw Error("Invalid FAQ content: " + slug);
        return (
          <VisualQuestion key={i} question={q.props.children} open={i < 3}>
            {a.props.children}
          </VisualQuestion>
        );
      })}
    </VisualFAQ>
  );
}
type FinishProps = {
  title: ReactNode;
  intro: ReactNode;
  action: ReactNode;
  facts: readonly string[];
  classic?: boolean;
  titleId?: string;
  introId?: string;
};
export function VisualFinish({
  title,
  intro,
  action,
  facts,
  classic,
  titleId,
  introId,
}: FinishProps) {
  return (
    <section className={classic ? "closing" : undefined} data-visual-finish="">
      <h2 id={titleId}>{title}</h2>
      <p id={introId}>{intro}</p>
      {action}
      <div data-finish-facts="">
        {facts.map((x, i) => (
          <span key={i}>{x}</span>
        ))}
      </div>
    </section>
  );
}
