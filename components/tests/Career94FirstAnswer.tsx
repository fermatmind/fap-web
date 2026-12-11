"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { handoffCareer94FirstAnswer, hasCareer94Draft } from "@/lib/career/career94Draft";
import type { Career94Answer, Career94FirstQuestion } from "@/lib/career/career94FirstQuestion";
import { trackEvent } from "@/lib/analytics";
import styles from "./career94-flagship.module.css";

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

  if (hasDraft) return <div className={styles.question} data-career-first>
    <Link className={styles.primary} onClick={() => trackEvent("start_click", {})} href={href}>{resume}</Link>
  </div>;

  return <div className={styles.question} data-career-first>
    <p className={styles.questionProgress}>{progress}</p>
    <progress value={1} max={94} aria-label={progress} />
    <p id="career-first-question" className={styles.questionText}>{question.text}</p>
    <div className={styles.options} role="group" aria-labelledby="career-first-question">
      {question.anchors.map((answer, index) => <button key={answer} type="button" onClick={() => choose(index + 1)}>
        <b>{index + 1}</b>{answer}
      </button>)}
    </div>
    <div className={styles.questionFooter}>
      <p>{hint}</p>
      <button type="button" onClick={() => choose(null)}>{question.skip}</button>
    </div>
  </div>;
}
