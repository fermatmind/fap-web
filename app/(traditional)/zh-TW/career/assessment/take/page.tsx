import type { Metadata } from "next";
import { CareerAssessmentForm } from "@/app/(localized)/[locale]/career/assessment/CareerAssessmentForm";

export const metadata: Metadata = {
  title: "費馬職涯測驗（94 題）",
  robots: { index: false, follow: true },
};

export default function TraditionalCareerAssessmentTakePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-[var(--fm-container-gutter)] has-[[data-testid=career-assessment-result]]:max-w-none has-[[data-testid=career-assessment-result]]:px-0">
      <CareerAssessmentForm locale="zh-TW" />
    </main>
  );
}
