"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { handoffCareer94FirstAnswer, hasCareer94Draft } from "@/lib/career/career94Draft";
import type { Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { trackEvent } from "@/lib/analytics";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import styles from "./holland-flagship.module.css";

export function Career94FirstAnswer({ question, href, progress, hint, resume, questionLanguage }: {
  question: Career94FirstQuestion;
  href: string;
  progress: string;
  hint: string;
  resume: string;
  questionLanguage?: string;
}) {
  const router = useRouter();
  const [hasDraft, setHasDraft] = useState(false);
  useEffect(() => {
    const update = () => setHasDraft(hasCareer94Draft());
    update();
    window.addEventListener("pageshow", update);
    return () => window.removeEventListener("pageshow", update);
  }, []);

  function choose(answer: number) {
    if (!hasCareer94Draft()) handoffCareer94FirstAnswer(question.id, answer, questionLanguage === "zh-CN");
    trackEvent("start_click", {});
    router.push(href);
  }

  return <section className={styles.practice} data-career-first data-simplified-inline aria-label={progress}>
    {hasDraft ? <div data-holland-resume>
      <Link onClick={() => trackEvent("start_click", {})} href={href}>{resume}</Link>
    </div> : <div data-holland-inline-question="1">
      <header data-holland-inline-progress><QuizTakeProgress progressText={progress} percent={0} /></header>
      <h3 id="career-first-question" lang={questionLanguage} className="my-3 text-xl">{question.text}</h3>
      <V2LikertScale appearance="cards" positiveEnd="last" labelledBy="career-first-question"
        questionId={question.id} options={question.anchors.map((text, index) => ({ code: String(index + 1), text }))}
        onChange={code => choose(Number(code))} />
      <p data-holland-inline-instruction>{hint}</p>
    </div>}
  </section>;
}
