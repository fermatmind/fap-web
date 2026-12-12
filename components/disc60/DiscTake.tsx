"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getOrCreateAnonId } from "@/lib/anon";
import { isAccountSession } from "@/lib/account/storage";
import { careerGuestHeaders } from "@/lib/commerce/guestOwnership";
import { getFmToken } from "@/lib/auth/fmToken";
import { trackEvent } from "@/lib/analytics";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import { questionnaireTrackingPayload } from "@/lib/questionnaires/tracking";
import { FlagshipFirstQuestionCard } from "@/components/tests/flagship/FlagshipFirstQuestionCard";
import { DISC_LANDING_PATH } from "@/lib/questionnaires/discRoutes";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { createDraft, key, readDraft, type Draft } from "./draft";
import items from "./questions.json";
import styles from "./DiscTake.module.css";

type Props = { locale: DisplayLocale };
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

function Item({ locale, index, value, onPick, disabled }: Props & {
  index: number; value?: string; onPick: (value: string) => void; disabled?: boolean;
}) {
  const item = items[index];
  return <fieldset className={styles.item} data-item={item.id} disabled={disabled} onKeyDown={event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.repeat || !/^[1-5]$/.test(event.key)) return;
    event.preventDefault();
    event.currentTarget.querySelector<HTMLInputElement>(`input[value="${event.key}"]`)?.focus();
    onPick(event.key);
  }}>
    <legend><span>{String(index + 1).padStart(2, "0")}</span>{item.text[locale]}</legend>
    <div className={styles.scale}>
      {labels[locale].map((label, i) => <label key={label}>
        <input type="radio" name={item.id} value={i+1} checked={value === String(i+1)} onChange={e => onPick(e.target.value)} />
        <span><b aria-hidden>{i+1}</b>{label}</span>
      </label>)}
    </div>
  </fieldset>;
}

function Session({ locale, first = false }: Props & { first?: boolean }) {
  const router = useRouter();
  const t = (zh: string, en: string, tw: string) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
  const path = `/${locale}/tests/explore/disc/take`;
  const storageKey = key(locale);
  const [draft, setDraft] = useState<Draft>();
  const [inline, setInline] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [lost, setLost] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [missing, setMissing] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [completed, setCompleted] = useState(false);
  const landing = first && !inline;
  const current = useRef<Draft | undefined>(undefined);
  const owner = useRef<string | null>(null);
  const lock = useRef(false);
  const start = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<number | null>(null);
  const focus = useCallback((index: number) => requestAnimationFrame(() => {
    const row = panel.current?.querySelector<HTMLElement>(`[data-item="${items[index].id}"]`);
    (row?.querySelector<HTMLInputElement>("input:checked") ?? row?.querySelector("input"))?.focus({ preventScroll: true });
    row?.scrollIntoView?.({ block: "center" });
  }), []);
  // A restored draft can commit after the first animation frame on navigation.
  useEffect(() => {
    if (!draft || landing || pendingFocus.current === null) return;
    const index = pendingFocus.current;
    pendingFocus.current = null;
    focus(index);
  }, [draft, landing, focus]);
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
    try { sessionStorage.removeItem(storageKey); } catch { setUnavailable(true); }
  }, [storageKey]);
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
        clear();
        setLost(true);
      }
      const next = previous ?? createDraft(locale, binding);
      const handoff = next.handoff;
      if (!first) {
        if (next.submission_state === "submitting") next.submission_state = "retryable_error";
        next.handoff = false;
        if (previous) save(next);
        pendingFocus.current = handoff ? 1 : null;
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
  }, [clear, first, locale, save, storageKey]);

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
  const group = draft?.current_group ?? 0;
  const offset = group * 6;
  const state = draft?.submission_state;
  const pending = state === "submitting";
  const review = state === "review" || state === "retryable_error" || pending;
  const remaining = items.slice(offset, offset + 6).filter(item => !draft?.answers[item.id]);
  const instruction = t("回想过去三个月的工作、学习或合作经历，选择你这样做的频率。", "Think about work, study or group activities over the past three months. How often did you act this way?", "請回想過去三個月工作、學習或與人合作的經驗，選出你這麼做的頻率。");

  function update(changes: Partial<Draft>) {
    const now = performance.now();
    const next = current.current;
    if (!next || owner.current !== identity()) return false;
    const elapsed = start.current && !landing && next.submission_state === "answering" ? Math.round(now - start.current) : 0;
    start.current = now;
    return save({ ...next, saved_at: Date.now(), active_ms: next.active_ms + elapsed, ...changes });
  }
  function pick(id: string, value: string) {
    if (!draft || lock.current || (landing && count)) return;
    if (owner.current !== identity()) { setBlocked(true); return; }
    const saved = update({ answers: { ...draft.answers, [id]: value }, handoff: landing });
    if (!count) record(locale, "start");
    if (landing) {
      if (saved) router.push(path);
      else {
        setInline(true);
        pendingFocus.current = 1;
      }
    }
  }
  function move(to: number) {
    setMissing(false);
    update({ current_group: Math.min(to, 9), submission_state: to === 10 ? "review" : "answering" });
    if (to === 10) panel.current?.scrollIntoView?.({ block: "start" });
    else pendingFocus.current = to * 6;
  }
  async function submit() {
    if (lock.current || !draft || count !== 60 || owner.current !== identity()) return;
    lock.current = true;
    update({ submission_state: "submitting" });
    const sameOwner = () => current.current?.client_ref === draft.client_ref && identity() === owner.current;
    try {
      const { saveDiscAssessment } = await import("@/lib/api/v0_3");
      const saved = await saveDiscAssessment(draft.answers, locale, draft.client_ref, { activeMs: draft.active_ms, sameOwner });
      if (!saved.attempt_id || !sameOwner()) throw new Error();
      current.current = undefined;
      clear();
      setCompleted(true);
      record(locale, "complete");
      router.push(`/${locale}/result/${encodeURIComponent(saved.attempt_id)}`);
    } catch {
      lock.current = false;
      if (sameOwner()) update({ submission_state: "retryable_error" });
      else if (current.current?.client_ref === draft.client_ref) {
        clear();
        setLost(true);
        const raw = identity();
        const signature = await fingerprint(raw).catch(() => "");
        if (identity() !== raw) return;
        owner.current = raw;
        current.current = createDraft(locale, signature);
        setDraft(current.current);
      }
    }
  }

  const restart = count > 0 && !pending && (confirm ? <div className={styles.row}>
    <button className={styles.secondary} onClick={() => setConfirm(false)}>{t("取消", "Cancel", "取消")}</button>
    <button className={styles.primary} data-testid="disc60-confirm" onClick={() => {
      if (!draft) return;
      clear();
      const next = createDraft(locale, draft.owner);
      current.current = next;
      setDraft(next);
      setConfirm(false);
      setMissing(false);
      setLost(false);
      start.current = performance.now();
    }}>{t("清空并重新开始", "Clear answers and restart", "清除並重新開始")}</button>
  </div> : <button data-testid="disc60-restart" className={styles.secondary} onClick={() => setConfirm(true)}>{t("重新开始", "Start over", "重新開始")}</button>);

  if (blocked) return <p role="alert">{t(
    "无法保持匿名身份。请允许本站使用本地存储或 Cookie 后刷新，再开始作答。",
    "To keep your results private, allow local storage or cookies for this site and reload before starting.",
    "無法維持匿名身分。請允許本站使用本機儲存空間或 Cookie，重新整理後再開始作答。"
  )}</p>;
  return <div ref={panel} className={styles.panel} data-testid={landing ? "disc60-first" : "disc60-take"} data-stage={landing ? "welcome" : "answer"}>
    {lost && <p role="alert">{t("进度已过期或不适用于当前身份，请重新作答。", "Saved progress expired or is unavailable in this session. Please start again.", "作答進度已過期或不適用於目前的帳號，請重新作答。")}</p>}
    {unavailable && <p role="alert">{t("暂时无法保存进度，刷新会丢失回答。", "Storage is unavailable. Reloading will discard your answers.", "目前無法儲存進度，重新整理會清除答案。")}</p>}
    {completed ? <p role="status">{t("已保存，正在打开结果…","Saved. Opening your results…","已儲存，正在開啟結果…")}</p> : landing ?
      <>
        <h3>{t("先答第 1 题", "Start with question 1", "先答第 1 題")}</h3>
        {count ? <div className={styles.row}>
          <button data-testid="disc60-resume" className={styles.primary} onClick={() => router.push(path)}>{t("继续作答", "Continue", "繼續作答")} · {count}/60</button>
          {restart}
        </div> : <>
          <p>{instruction}</p>
          <Item index={0} locale={locale} disabled={!draft} onPick={v => pick(items[0].id, v)} />
        </>}
      </> : !draft ? <p role="status">{t("正在准备题目…", "Loading questions…", "正在準備題目…")}</p> : <>
      <div className={styles.progress}>
        <div className={styles.row}>
          <strong>{review ? t("检查回答", "Review answers", "檢查答案") : t(`第 ${group+1} 组 / 共 10 组`, `Group ${group+1} of 10`, `第 ${group+1} 組 / 共 10 組`)}</strong>
          <span aria-live="polite">{t("已答", "Answered", "已答")} {count}/60</span>
        </div>
        <progress max={60} value={count} aria-label={t("已答", "Answered", "已答")} />
      </div>
      {review ? <>
        <p>{t("已完成全部 60 题。提交后可免费查看四维分数和基础解读，深度报告可另购。", "All 60 questions are complete. Scores and a basic reading are free. The full report is optional and sold separately.", "已完成全部 60 題。送出後可免費查看四項分數與基本解讀，深度報告可另購。")}</p>
        {state === "retryable_error" ? <p role="alert">{t("未确认保存成功。请联网后重试，回答已保留。", "We couldn't confirm your submission. Reconnect and retry with the same answers.", "尚未確認儲存成功，請連線後重試。已保留作答內容。")}</p> :
          <div className={styles.review}>{Array.from({length: 10}, (_, i) => <button key={i} className={styles.secondary} disabled={pending} onClick={() => move(i)}>{t("检查", "Review", "檢查")} {i*6+1}–{i*6+6}</button>)}</div>}
        <div className={styles.row}>
          {state === "review" && <button className={styles.secondary} data-testid="disc60-back" onClick={() => move(9)}>{t("返回", "Back", "返回")}</button>}
          <button className={styles.primary} data-testid={state === "retryable_error" ? "disc60-retry" : "disc60-submit"} disabled={pending} onClick={submit}>
            {pending ? t("正在保存…", "Saving…", "正在儲存…") : state === "retryable_error" ? t("重试", "Retry", "重試") : t("提交并查看结果", "Submit and view results", "送出並查看結果")}
          </button>
        </div>
      </> : <>
        <p>{instruction}</p>
        <p className="text-sm text-[#4d625a]">{t("用数字键 1–5 选择频率，也可以点击选项修改回答。","Press 1–5 to select a frequency, or tap an option to change your answer.","可按數字鍵 1–5 選擇頻率，也可以點選其他選項修改答案。")}</p>
        {items.slice(offset, offset+6).map((item, i) => <Item key={item.id} index={offset+i} locale={locale} value={draft.answers[item.id]} onPick={v => pick(item.id, v)} />)}
        <p role={missing && remaining.length ? "alert" : "status"}>{t(`本组还剩 ${remaining.length} 题`, `${remaining.length} left in this group`, `本組剩下 ${remaining.length} 題`)}</p>
        <div className={styles.row}>
          <button data-testid="disc60-back" className={styles.secondary} disabled={!group} onClick={() => move(group-1)}>{t("上一组", "Previous", "上一組")}</button>
          {count === 60 && group < 9 && <button className={styles.secondary} onClick={() => move(10)}>
            {t("返回交卷页","Return to review","回到送出頁面")}
          </button>}
          <button data-testid="disc60-next" className={styles.primary} onClick={() => {
            if (remaining.length) {
              setMissing(true);
              focus(items.indexOf(remaining[0]));
            } else move(group+1);
          }}>{group === 9 ? t("检查回答", "Review answers", "檢查答案") : t("下一组", "Next group", "下一組")} →</button>
        </div>
      </>}
      <div className={styles.row}>
        <small>{count && !unavailable ? t("进度已保存在当前标签页", "Progress saved in this tab", "進度已儲存在目前的分頁") : t("无需注册，基础结果免费", "No sign-up. Basic results are free.", "免註冊，基本結果免費")}</small>
        {restart}
      </div>
    </>}
  </div>;
}

export function DiscFirstQuestion({ locale }: Props) {
  return <section id="disc60-first" className={styles.first}>
    <FlagshipFirstQuestionCard interaction={Session} handoff={{locale, first: true}} />
  </section>;
}
export function DiscTake({ locale }: Props) {
  return <main className={styles.take} data-questionnaire-take>
    <div className={styles.row}>
      <h1>{locale === "en" ? "DISC Behavioral Style Assessment" : locale === "zh" ? "DISC 行为风格测试" : "DISC 行為風格測驗"}</h1>
      <a href={`/${locale}${DISC_LANDING_PATH}`}>{locale === "en" ? "Back to overview" : locale === "zh" ? "返回介绍" : "返回介紹"}</a>
    </div>
    <Session key={locale} locale={locale} />
  </main>;
}
