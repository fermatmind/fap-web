"use client";
import { Job45 } from "./job45/Job45";
import type { AiSuiteLocale } from "@/lib/ai-suite/schemas/types";
import type { SharedContentPack } from "./types";
import type { DirectoryRow } from "./JobLookup";
interface JobAssessmentProps {
  directory?: DirectoryRow[];
  onStage?: (r: boolean) => void;
  focused?: boolean;
  onFocus?: (r: boolean) => void;
  locale: AiSuiteLocale;
  children?: React.ReactNode;
  isRtl?: boolean;
  sharedPack?: SharedContentPack;
}
export function JobAssessment({
  locale,
  children,
  directory,
  onStage,
  onFocus,
}: JobAssessmentProps) {
  return (
    <Job45
      key={locale}
      locale={locale === "pseudo-xx" ? "en" : locale}
      directory={directory ?? []}
      onStage={onStage}
      onFocus={onFocus}
    >
      {children}
    </Job45>
  );
}
