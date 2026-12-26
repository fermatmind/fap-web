"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { assignWindowLocation } from "@/lib/browser/locationNavigation";
import { getOrCreateAnonId } from "@/lib/anon";
import { isAccountSession } from "@/lib/account/storage";
import { careerGuestHeaders } from "@/lib/commerce/guestOwnership";
import { getFmToken } from "@/lib/auth/fmToken";
import { trackEvent } from "@/lib/analytics";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import { questionnaireTrackingPayload } from "@/lib/questionnaires/tracking";
import { FlagshipFirstQuestionCard } from "@/components/tests/flagship/FlagshipFirstQuestionCard";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import { formDraftKey, formText, progressText, type FormCopy } from "@/lib/i18n/formCopy";
import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import type { ContentLocale, DisplayLocale } from "@/lib/i18n/locales";
import { createDraft, key, readDraft, type Draft } from "./draft";
import items from "./questions.json";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { ImmersiveTakeLayout } from "@/components/quiz/immersive/ImmersiveTakeLayout";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { useAutoAdvanceFlow } from "@/components/quiz/immersive/useAutoAdvanceFlow";
import { discPublicEntry } from "@/lib/questionnaires/discPublicEntry";
import quiz from "@/components/quiz/AssessmentTake.module.css";
import base from "@/components/tests/holland-flagship.module.css";
import styles from "./DiscTake.module.css";

export type DiscCopy = FormCopy & {
  title:string; durationLabel:string; items:Record<string,string>; labels_by_code:Record<string,string>;
  instruction:string; review:string;
};
type Props = { locale: ContentLocale; copy?: DiscCopy };
function optionLabels(locale:ContentLocale,copy?:DiscCopy) {
  if (!isAddedLocale(locale)) return labels[locale];
  return ["1","2","3","4","5"].map(code => {
    const label = copy?.labels_by_code[code];
    if (!label?.trim()) throw new Error("MISSING_DISC_OPTION");
    return label;
  });
}
const labels = {
  zh: ["几乎从不", "很少", "有时", "经常", "几乎总是"],
  en: ["Almost never", "Rarely", "Sometimes", "Often", "Almost always"],
  "zh-TW": ["幾乎從不", "很少", "有時", "經常", "幾乎總是"],
};
const definition = { slug: "disc", code: "DISC_BEHAVIOR", kind: "likert", source: { formCode: "disc_likert_60" } } as const;
function record(locale: DisplayLocale, action: "start" | "complete") {
  const event = questionnaireTrackingPayload(definition, locale === "en" ? "en" : "zh");
  recordEntertainmentActivity("disc", "2.0.0", locale, action);
  trackEvent(action === "start" ? "start_test" : "complete_test", { ...event, locale });
}

function identity() {
  if (isAccountSession()) return getFmToken();
  const credential = careerGuestHeaders(true, true)["X-Career-Guest-Token"];
  return getOrCreateAnonId() + ":" + credential;
}

// Bind the local draft to this session without storing any usable credential.
async function fingerprint(value: string | null) {
  if (!value || !globalThis.crypto?.subtle) return "";
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("disc60:" + value));
  return Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2, "0")).join("");
}

function Choices({ locale, copy, index, value, onPick, disabled }: Props & {
  index: number; value?: string; onPick: (value: string) => void; disabled?: boolean;
}) {
  const item = items[index];
  return <V2LikertScale appearance="cards" positiveEnd="last" labelledBy={item.id}
    questionId={item.id} value={value} disabled={disabled} onChange={onPick}
    options={optionLabels(locale,copy).map((text, i) => ({ code: String(i+1), text }))}/>;
}

function Session({ locale, copy, first = false }: Props & { first?: boolean }) {
  const router = useRouter();
  const t = (zh: string, en: string, tw: string) => copy ? formText(copy,zh) : locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const path = `/${locale}/tests/explore/disc/take`;
  const storageKey = copy ? formDraftKey(key(locale),copy.release) : key(locale);
  const question = (item: typeof items[number]) => {
    if (!isAddedLocale(locale)) return item.text[locale];
    const text = copy?.items[item.id];
    if (!text?.trim()) throw new Error("MISSING_DISC_QUESTION");
    return text;
  };
  const [draft, setDraft] = useState<Draft>();
  const [inline, setInline] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [lost, setLost] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [index, setIndex] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [completed, setCompleted] = useState(false);
  const landing = first && !inline;
  const current = useRef<Draft | undefined>(undefined);
  const owner = useRef<string | null>(null);
  const lock = useRef(false);
  const start = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const save = useCallback((next: Draft) => {
    current.current = next;
    setDraft(next);
    try {
      if (!next.owner) throw new Error();
      sessionStorage.setItem(storageKey, JSON.stringify(next));
      return true;
    } catch {
      setUnavailable(true);
      return false;
    }
  }, [storageKey]);
  const clear = useCallback(() => {
    try {
      sessionStorage.removeItem(storageKey);
      if(copy){
        // A subsequent pagehide must not write the discarded draft back.
        current.current=undefined;
        start.current=0;
      }
      return true;
    } catch { setUnavailable(true); return false; }
  }, [storageKey,copy]);
  useEffect(() => {
    let generation = 0;
    const restore = async () => {
      const id = ++generation;
      const raw = identity();
      // Both the submission and the private result must resolve the same anonymous ID.
      const unstable = !raw || raw !== identity();
      setBlocked(unstable);
      if (unstable) {
        owner.current = null;
        current.current = undefined;
        setDraft(undefined);
        return;
      }
      const persistent = isAccountSession() || Boolean(careerGuestHeaders()["X-Career-Guest-Token"]);
      const binding = persistent ? await fingerprint(raw).catch(() => "") : "";
      if (!persistent) setUnavailable(true);
      if (id !== generation) return;
      owner.current = raw;
      let stored: string | null = null;
      try { stored = sessionStorage.getItem(storageKey); } catch { setUnavailable(true); }
      const previous = stored ? readDraft(stored, locale, binding) : null;
      if (stored && !previous) {
        const removed=clear();
        if(copy){
          if(!removed){setBlocked(true);return;}
          window.location.reload();
          return;
        }
        setLost(true);
      }
      const next = previous ?? createDraft(locale, binding);
      if(copy){
        try{
          const {bindDiscDraft}=await import("@/lib/api/v0_3");
          await bindDiscDraft(locale,next.client_ref,copy.release.revision);
          if(id!==generation || identity()!==raw)return;
          save(next);
        }catch{
          if(id===generation)setBlocked(true);
          return;
        }
      }
      // Older drafts can contain gaps within a six-item group.
      const unanswered = items.findIndex(item => !next.answers[item.id]);
      setIndex(Math.max(0, unanswered));
      setConfirm(false);
      if (!first) {
        if (next.submission_state === "submitting") next.submission_state = "retryable_error";
        next.handoff = false;
        if (unanswered < 0 && next.submission_state === "answering") next.submission_state = "review";
        if (previous) save(next);
      }
      current.current = next;
      setDraft(next);
      start.current = document.hidden ? 0 : performance.now();
    };
    const changed = () => {
      if (owner.current !== identity()) {
        current.current = undefined;
        lock.current = false;
        setDraft(undefined);
        setLost(true);
        void restore();
      }
    };
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) void restore();
    };
    void restore();
    window.addEventListener("fm-account-changed", changed);
    window.addEventListener("storage", changed);
    window.addEventListener("pageshow", onShow);
    return () => {
      generation++;
      window.removeEventListener("fm-account-changed", changed);
      window.removeEventListener("storage", changed);
      window.removeEventListener("pageshow", onShow);
    };
  }, [clear, first, locale, save, storageKey, copy]);

  useEffect(() => {
    function pause() {
      const next = current.current;
      if (start.current && next && !landing && next.submission_state === "answering" && Object.keys(next.answers).length) {
        save({ ...next, active_ms: next.active_ms + Math.round(performance.now() - start.current) });
      }
      start.current = 0;
    }
    function visibility() {
      if (document.hidden) pause();
      else start.current = performance.now();
    }
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", pause);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", pause);
    };
  }, [landing, save]);

  const count = Object.keys(draft?.answers ?? {}).length;
  const state = draft?.submission_state;
  const pending = state === "submitting";
  const review = state === "review" || state === "retryable_error" || pending;
  const item = items[index];
  const entry = isAddedLocale(locale) ? copy! : discPublicEntry[locale];
  const position = copy ? progressText(copy,index+1) : t(`第 ${index+1} 题，共 60 题`, `Question ${index+1} of 60`, `第 ${index+1} 題，共 60 題`);
  const reviewTitle = t("检查回答", "Review answers", "檢查答案");
  const percent = Math.round(count / items.length * 100);
  const instruction = copy?.instruction ?? t("回想过去三个月的工作、学习或合作经历，选择你这样做的频率。", "Think about work, study or group activities over the past three months. How often did you act this way?", "請回想過去三個月工作、學習或與人合作的經驗，選出你這麼做的頻率。");

  function update(changes: Partial<Draft>) {
    const now = performance.now();
    const next = current.current;
    if (!next || owner.current !== identity()) return false;
    const elapsed = start.current && !landing && next.submission_state === "answering" ? Math.round(now - start.current) : 0;
    start.current = now;
    return save({ ...next, saved_at: Date.now(), active_ms: next.active_ms + elapsed, ...changes });
  }
  function pick(id: string, value: string) {
    if (!draft || lock.current || (landing && (count || current.current?.handoff))) return;
    if (owner.current !== identity()) { setBlocked(true); return; }
    const saved = update({ answers: { ...draft.answers, [id]: value }, handoff: landing });
    if (!count && !isAddedLocale(locale)) record(locale, "start");
    if (landing) {
      // The saved draft can be resumed without waiting for pending shell hydration.
      if (saved) assignWindowLocation(path);
      else {
        setInline(true);
        setIndex(1);
      }
    }
  }
  function move(to: number) {
    setConfirm(false);
    if (to >= items.length) {
      const gap = items.findIndex(q => !current.current?.answers[q.id]);
      if (gap < 0) {
        update({ current_group: 9, submission_state: "review" });
        return;
      }
      to = gap;
    }
    setIndex(to);
    // Keep the existing storage format compatible with the grouped questionnaire.
    update({ current_group: Math.floor(to / 6), submission_state: "answering" });
  }
  const flow = useAutoAdvanceFlow({
    currentIndex: index, total: items.length, lockDuringTransition: true,
    onMove: to => move(count === items.length && to > index ? items.length : to), onLast: () => move(items.length),
  });
  const ready = Boolean(draft);
  useEffect(() => {
    if (landing || !ready || pending || completed || blocked) return;
    const heading = panel.current?.querySelector<HTMLElement>("[data-current-question]");
    heading?.focus({ preventScroll: true });
    if (heading && (heading.getBoundingClientRect().top < 0 || heading.getBoundingClientRect().top > window.innerHeight)) {
      panel.current?.scrollIntoView?.({block:"start"});
    }
  }, [index, landing, ready, review, pending, completed, blocked]);

  function answer(value: string) {
    if (!draft || confirm || flow.isTransitioning || lock.current) return;
    if (landing) pick(items[0].id, value);
    else flow.selectAndAdvance(() => pick(item.id, value));
  }

  async function submit() {
    if (lock.current || !draft || count !== 60 || owner.current !== identity()) return;
    lock.current = true;
    update({ submission_state: "submitting" });
    const sameOwner = () => current.current?.client_ref === draft.client_ref && identity() === owner.current;
    try {
      const { saveDiscAssessment } = await import("@/lib/api/v0_3");
      const saved = await saveDiscAssessment(draft.answers, locale, draft.client_ref, { activeMs: draft.active_ms, sameOwner, ...(copy ? {release:copy.release.revision} : {}) });
      if (!saved.attempt_id || !sameOwner()) throw new Error();
      current.current = undefined;
      clear();
      setCompleted(true);
      if (!isAddedLocale(locale)) record(locale, "complete");
      router.push(`/${locale}/result/${encodeURIComponent(saved.attempt_id)}`);
    } catch {
      lock.current = false;
      if (sameOwner()) update({ submission_state: "retryable_error" });
      else if (current.current?.client_ref === draft.client_ref) {
        const removed=clear();
        setLost(true);
        if(copy){
          if(!removed){setBlocked(true);return;}
          window.location.reload();
          return;
        }
        const raw = identity();
        const signature = await fingerprint(raw).catch(() => "");
        if (identity() !== raw) return;
        owner.current = raw;
        current.current = createDraft(locale, signature);
        setDraft(current.current);
      }
    }
  }

  const restart = count > 0 && !pending && !flow.isTransitioning && (confirm ? <div className={styles.row}>
    <button className={styles.secondary} onClick={() => setConfirm(false)}>{t("取消", "Cancel", "取消")}</button>
    <button className={styles.primary} data-testid="disc60-confirm" onClick={() => {
      if (!draft) return;
      const removed=clear();
      if(copy){
        if(!removed)return;
        flow.cancelPending();
        window.location.reload();
        return;
      }
      const next = createDraft(locale, draft.owner);
      current.current = next;
      setDraft(next);
      setConfirm(false);
      flow.cancelPending();
      setIndex(0);
      setLost(false);
      start.current = performance.now();
    }}>{t("清空并重新开始", "Clear answers and restart", "清除並重新開始")}</button>
  </div> : <button data-testid="disc60-restart" className={styles.secondary} onClick={() => setConfirm(true)}>{t("重新开始", "Start over", "重新開始")}</button>);

  if (blocked) return <p role="alert">{t(
    "无法保持匿名身份。请允许本站使用本地存储或 Cookie 后刷新，再开始作答。",
    "To keep your results private, allow local storage or cookies for this site and reload before starting.",
    "無法維持匿名身分。請允許本站使用本機儲存空間或 Cookie，重新整理後再開始作答。"
  )}</p>;
  const header = <header>
    <div className={quiz.headerRow}>
      <h1 className={quiz.testName}>{entry.title}</h1>
      <span className={quiz.time}>{entry.durationLabel}</span>
    </div>
    <QuizTakeProgress progressText={review ? reviewTitle : position} percent={percent}/>
  </header>;
  const scale = <Choices copy={copy} index={landing ? 0 : index} locale={locale} value={draft?.answers[item.id]}
    disabled={!draft || flow.isTransitioning || confirm} onPick={answer}/>;
  return <div ref={panel} className={landing ? base.practice : styles.session} data-simplified-inline={landing || undefined}
    data-testid={landing ? "disc60-first" : "disc60-take"} data-stage={landing ? "welcome" : "answer"}
    onKeyDown={event => {
      if (review || completed || (landing && count) || event.altKey || event.metaKey || event.ctrlKey || event.repeat || !/^[1-5]$/.test(event.key)) return;
      event.preventDefault();
      answer(event.key);
    }}>
    {lost && <p role="alert">{t("进度已过期或不适用于当前身份，请重新作答。", "Saved progress expired or is unavailable in this session. Please start again.", "作答進度已過期或不適用於目前的帳號，請重新作答。")}</p>}
    {unavailable && <p role="alert">{t("暂时无法保存进度，刷新会丢失回答。", "Storage is unavailable. Reloading will discard your answers.", "目前無法儲存進度，重新整理會清除答案。")}</p>}
    {completed ? <p role="status">{t("已保存，正在打开结果…","Saved. Opening your results…","已儲存，正在開啟結果…")}</p> : landing ?
      <div data-holland-inline-question="1" data-item={items[0].id}>
        {count ? <div data-holland-resume>
          <button data-testid="disc60-resume" className={styles.primary} onClick={() => router.push(path)}>{t("继续作答", "Continue", "繼續作答")} · {count}/60</button>
          {restart}
        </div> : <>
          <header data-holland-inline-progress><QuizTakeProgress progressText={position} percent={0}/></header>
          <h3 className="my-3 text-xl" id={items[0].id}>{question(items[0])}</h3>
          {scale}
          <p data-holland-inline-instruction>{instruction}</p>
        </>}
      </div> : !draft ? <p role="status">{t("正在准备题目…", "Loading questions…", "正在準備題目…")}</p> : review ?
      <div className={quiz.layout}>
        {header}
        <h2 data-current-question tabIndex={-1} className={styles.reviewTitle}>{reviewTitle}</h2>
        <p>{copy?.review ?? t("已完成全部 60 题。提交后可免费查看四维分数和基础解读，深度报告可另购。", "All 60 questions are complete. Scores and a basic reading are free. The full report is optional and sold separately.", "已完成全部 60 題。送出後可免費查看四項分數與基本解讀，深度報告可另購。")}</p>
        {state === "retryable_error" ? <p role="alert">{t("未确认保存成功。请联网后重试，回答已保留。", "We couldn't confirm your submission. Reconnect and retry with the same answers.", "尚未確認儲存成功，請連線後重試。已保留作答內容。")}</p> :
          <div className={styles.review}>{items.map((q,i) => <button type="button" key={q.id}
            disabled={pending} onClick={() => move(i)} aria-label={`${i+1}. ${question(q)} · ${optionLabels(locale,copy)[Number(draft.answers[q.id])-1]}`}>
            <strong>{i+1}</strong><span>{optionLabels(locale,copy)[Number(draft.answers[q.id])-1]}</span>
          </button>)}</div>}
        <div className={styles.row}>
          {state === "review" && <button className={styles.secondary} data-testid="disc60-back" onClick={() => move(59)}>{t("返回", "Back", "返回")}</button>}
          <button className={styles.primary} data-testid={state === "retryable_error" ? "disc60-retry" : "disc60-submit"} disabled={pending} onClick={submit}>
            {pending ? t("正在保存…", "Saving…", "正在儲存…") : state === "retryable_error" ? t("重试", "Retry", "重試") : t("提交并查看结果", "Submit and view results", "送出並查看結果")}
          </button>
        </div>
        {restart}
      </div> :
      <ImmersiveTakeLayout appearance="focused" current={index+1} total={items.length} answered={count}
        backHref={`/${locale}${DISC_LANDING_PATH}`} backLabel={t("返回介绍","Back to overview","返回介紹")}
        headerSlot={header} previousLabel={t("上一题","Previous","上一題")}
        previousDisabled={!index || flow.isTransitioning || confirm} onPrevious={flow.goPrevious}
        transitionKey={item.id} transitionDirection={flow.transitionDirection} isTransitioning={flow.isTransitioning}
        footerSlot={<div className={styles.actions}>
          {count === items.length && <button className={styles.primary} disabled={flow.isTransitioning || confirm} onClick={() => move(items.length)}>{reviewTitle}</button>}
          {restart}
        </div>}>
        <article className={quiz.question} data-item={item.id}>
          <h2 id={item.id} data-current-question tabIndex={-1} className={quiz.questionTitle}>{question(item)}</h2>
          {scale}
          <div className={quiz.feedback}>
            <p>{instruction}</p>
            <p>{t("选好后自动进入下一题，也可按数字键 1–5。","Choose an option or press 1–5 to advance.","選好後自動進入下一題，也可按數字鍵 1–5。")}</p>
          </div>
        </article>
      </ImmersiveTakeLayout>}
  </div>;
}

export function DiscFirstQuestion({ locale }: {locale:DisplayLocale}) {
  return <section id="disc60-first" className={styles.first}>
    <FlagshipFirstQuestionCard interaction={Session} handoff={{locale, first: true}} />
  </section>;
}
export function DiscTake({ locale,copy }: Props) {
  if (isAddedLocale(locale) && (!copy || copy.release.locale !== locale || copy.release.object !== "disc" ||
    copy.release.form !== definition.source.formCode || items.some(item => !copy.items[item.id]?.trim()))) return null;
  return <main className={styles.take} data-questionnaire-take>
    <Session key={copy ? formDraftKey(key(locale),copy.release) : locale} locale={locale} copy={copy} />
  </main>;
}
