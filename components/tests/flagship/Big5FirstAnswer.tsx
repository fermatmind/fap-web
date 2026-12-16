"use client";

import { seoEntryParams, finishSeoEntry, seoStartMeta } from "@/lib/tracking/seoEntry";
import {copy,type Big5Locale} from "@/content/tests/flagship/big5/interactive";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { getOrCreateAnonId } from "@/lib/anon";
import { trackEvent } from "@/lib/analytics";
import { fetchBig5Lookup, resolveBig5RolloutState, startBig5Attempt } from "@/lib/big5/api";
import { buildPublicArticleStartMeta } from "@/lib/tracking/publicArticleStartMeta";
import { fetchScaleQuestions } from "@/lib/api/v0_3";
import { useBig5AttemptStore as store } from "@/lib/big5/attemptStore";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { FlagshipPrimaryLink } from "./FlagshipHero";

function hasProgress() {
  const state = store.getState();
  return Boolean(state.attemptId || state.currentIndex || Object.keys(state.answers).length);
}

export function Big5FirstAnswer({ locale="zh", cta, practiceClass }: {locale?: Big5Locale;  cta: FlagshipPrimaryCta; practiceClass: string }) {
const words=copy[locale];
const question = words.iTendToWorryA;
const options = [words.stronglyDisagree,words.disagree,words.neutral,words.agree,words.stronglyAgree].map((text,i) => ({ code: String(i+1), text }));

  const formLocale=locale==="en"?"en":"zh-CN";
  const original=locale==="zh-TW"?copy.zh:words;
  const router = useRouter();
  const [resume,setResume] = useState(false);
  const [waiting,setWaiting] = useState(false);
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    function refresh() {
      void Promise.resolve(store.persist?.rehydrate()).then(() => { if (active.current) setResume(hasProgress()); });
    }
    refresh();
    window.addEventListener("pageshow",refresh);
    window.addEventListener("storage",refresh);
    return () => {
      active.current = false;
      window.removeEventListener("pageshow",refresh);
      window.removeEventListener("storage",refresh);
    };
  },[]);
  async function select(code: string) {
    if (!cta.href || waiting) return;
    setWaiting(true);
    const anonId = getOrCreateAnonId();
    try {
      const slug = "big-five-personality-test-ocean-model";
      const { capabilities } = await fetchBig5Lookup({ slug, locale });
      const rollout = resolveBig5RolloutState(capabilities);
      if (!rollout.enabledInProd || rollout.paywallMode === "off") throw Error("Form unavailable");
      const pack = await fetchScaleQuestions({ scaleCode:"BIG5_OCEAN", formCode:"big5_90", locale:formLocale, anonId });
      const first = pack.questions.items.find(item => item.order === 1);
      if (!active.current) return;
      await store.persist?.rehydrate();
      if (active.current && anonId === getOrCreateAnonId() && !hasProgress() &&
        pack.scale_code === "BIG5_OCEAN" && pack.form_code === "big5_90" && pack.locale === formLocale &&
        pack.content_package_version === "v1-form-90" && pack.questions.items.length === 90 &&
        first?.question_id === "1" && first.text === original.iTendToWorryA && first.options?.length === options.length &&
        options.every((o,i) => first.options?.[i]?.code === o.code && first.options[i].text === [original.stronglyDisagree,original.disagree,original.neutral,original.agree,original.stronglyAgree][i]) &&
        options.some(o => o.code === code)) {
        store.getState().setSessionContext({ anonId, formCode:"big5_90" });
        if (!hasProgress()) {
          const params = seoEntryParams(location.pathname, new URLSearchParams(location.search));
          const source = { ...buildPublicArticleStartMeta(params,locale==="en"?"en":"zh"), ...seoStartMeta(location.pathname, params) };
          const attempt = await startBig5Attempt({
            anonId, locale:formLocale, region:"GLOBAL", formCode:"big5_90", clientVersion:"fe-big5-3",
            meta:{slug,...source},
          });
          if (attempt.attempt_id) finishSeoEntry(location.pathname);
          await store.persist?.rehydrate();
          if (!active.current || anonId !== getOrCreateAnonId()) return;
          if (hasProgress()) { setWaiting(false); setResume(true); return; }
          store.getState().setAttemptMeta({
            attemptId:attempt.attempt_id, resumeToken:attempt.resume_token,
            disclaimerHash:pack.meta?.disclaimer_hash, disclaimerVersion:pack.meta?.disclaimer_version,
          });
          store.getState().setAnswer("1",code);
          store.getState().setCurrentIndex(1);
          trackEvent("start_attempt",{...cta.eventProperties,slug});
          trackEvent("question_answer",{...cta.eventProperties,question_id:"1",question_no:1,answered_count:1});
        }
      }
    } catch {
      // The official take page loads the current form if this preview cannot be verified.
    }
    if (!active.current) return;
    trackEvent("start_click",cta.eventProperties);
    router.push(cta.href);
  }
  return <section className={practiceClass} data-big5-first data-simplified-inline aria-label={words.tryTheFirstQuestion}>
    {resume || !cta.href ? <div data-holland-resume><FlagshipPrimaryLink cta={{...cta,label:words.resumeTheTest}} /></div> :
      <div data-holland-inline-question="1" aria-busy={waiting}>
        <header data-holland-inline-progress><QuizTakeProgress progressText={words.questionOf} percent={0}/></header>
        <h3 className="my-3 text-xl" id="big5-first">{question}</h3>
        <V2LikertScale appearance="cards" positiveEnd="last" labelledBy="big5-first" questionId="1" options={options} onChange={select}/>
        <p data-holland-inline-instruction aria-live="polite">{waiting ? words.openingTheTest : words.itSNormalToStart}</p>
      </div>}
  </section>;
}
