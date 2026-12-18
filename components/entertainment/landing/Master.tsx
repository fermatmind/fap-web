import type { ReactNode } from "react";
import { themes, type Definition } from "./registry";
import "./master.css";
type Slots = {
  schema: ReactNode;
  hero: ReactNode;
  start: ReactNode;
  contents: ReactNode;
  sections: ReactNode;
  questions: ReactNode;
  closing: ReactNode;
};
export function Master({
  as: Tag = "main",
  slots,
  definition,
  lang,
  slug,
  attributes,
}: {
  as?: "main" | "div";
  slots: Slots;
  definition: Pick<Definition, "theme">;
  lang: string;
  slug: string;
  attributes: React.HTMLAttributes<HTMLElement>;
}) {
  const [ink, sun, paper] = themes[definition.theme];
  return (
    <Tag
      {...attributes}
      data-ent-master={slug}
      lang={lang}
      data-theme={definition.theme}
      style={
        { "--ink": ink, "--sun": sun, "--paper": paper } as React.CSSProperties
      }
    >
      {slots.schema}
      {slots.hero}
      {slots.start}
      {slots.contents}
      {slots.sections}
      {slots.questions}
      {slots.closing}
    </Tag>
  );
}
