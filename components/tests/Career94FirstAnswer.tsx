"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { handoffCareer94FirstAnswer, hasCareer94Draft } from "@/lib/career/career94Draft";
import type { Career94Answer, Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { trackEvent } from "@/lib/analytics";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import styles from "./holland-flagship.module.css";

export function Career94FirstAnswer({ question, href, progress, hint, resume }: {
  question: Career94FirstQuestion;
  href: string;
  progress: string;
  hint: string;
  resume: string;
}) {
  const router = useRouter();
  const [hasDraft, setHasDraft] = useState(false);
  useEffect(() => {
    const update = () => setHasDraft(hasCareer94Draft());
    update();
    window.addEventListener("pageshow", update);
    return () => window.removeEventListener("pageshow", update);
  }, []);

  function choose(answer: Career94Answer) {
    if (!hasCareer94Draft()) handoffCareer94FirstAnswer(question.id, answer);
    trackEvent("start_click", {});
    router.push(href);
  }

  return <section className={styles.practice} data-career-first data-simplified-inline aria-label={progress}>
    {hasDraft ? <div data-holland-resume>
      <Link onClick={() => trackEvent("start_click", {})} href={href}>{resume}</Link>
    </div> : <div data-holland-inline-question="1">
      <header data-holland-inline-progress><QuizTakeProgress progressText={progress} percent={0} /></header>
      <h3 id="career-first-question" className="my-3 text-xl">{question.text}</h3>
      <V2LikertScale appearance="cards" positiveEnd="last" labelledBy="career-first-question"
        questionId={question.id} options={question.anchors.map((text, index) => ({ code: String(index + 1), text }))}
        onChange={code => choose(Number(code))} />
      <p data-holland-inline-instruction>{hint}</p>
      <button className={styles.inlineLink} type="button" onClick={() => choose(null)}>{question.skip}</button>
    </div>}
  </section>;
}
