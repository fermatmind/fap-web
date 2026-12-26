"use client";

import {useRouter} from "next/navigation";
import { isAddedLocale } from "@/lib/i18n/assessmentPaths";
import { formDraftKey,formText,progressText,type FormCopy } from "@/lib/i18n/formCopy";
import type { ContentLocale } from "@/lib/i18n/locales";
import { trackHistoryCoreStart } from "@/lib/tracking/publicResultCta";
import { abortAfter, randomUuid } from "@/lib/browser/compat";
import { career94DraftKey, consumeCareer94FirstAnswer, saveCareer94Draft } from "@/lib/career/career94Draft";
import type { Career94Answer as Answer } from "@/lib/career/career94FirstQuestion";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdaptiveOptionGroup } from "@/components/quiz/immersive/AdaptiveOptionGroup";
import { ImmersiveTakeLayout } from "@/components/quiz/immersive/ImmersiveTakeLayout";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { QuizTakeHeaderV2 } from "@/components/quiz/QuizTakeHeaderV2";
import takeStyles from "@/components/quiz/AssessmentTake.module.css";
import { CareerAssessmentResult } from "./CareerAssessmentResult";
import { assembleRiasecResultViewModel } from "@/lib/riasec/resultAssembler";
import { Button } from "@/components/ui/button";
import { Career94SaveResult } from "./Career94Purchase";
import { careerAssessmentEndpoint as endpoint, hasTaiwanCareerReading, hasComplimentaryCareer94Report, requestCareer94Result, type Career94Market, Career94Offer } from "./career94-api";

const sectionNames = {
  interest: ["职业兴趣", "Career interests", "職業興趣"],
  style: ["工作方式", "Work style", "工作方式"],
  value: ["工作条件", "Work values", "工作條件"],
  context: ["当前情况", "Current circumstances", "目前狀況"],
} as const;

export type Locale = "zh" | "en";
type ItemLocale = "zh-CN" | ContentLocale;
type Localized<T> = Record<ItemLocale, T>;
type Section = keyof typeof sectionNames;
type RatedSection = Exclude<Section, "context">;
type Answers = Record<string, Answer>;
type Item = {
  id: string;
  section: Section;
  text: Localized<string>;
  options?: Record<string, Localized<string>>;
};
type Questionnaire = {
  form_version: string;
  anchors: Record<RatedSection, Localized<string[]>>;
  instructions: Record<Section, Localized<string>>;
  unknown_option: Localized<string>;
  items: Item[];
};
const sections = Object.keys(sectionNames) as Section[];

function pagesFor(form: Questionnaire) {
  return sections.flatMap(section => {
    const items = form.items.filter(item => item.section === section);
    return Array.from({ length: Math.ceil(items.length / 8) }, (_, index) => ({
      section,
      items: items.slice(index * 8, index * 8 + 8),
    }));
  });
}

function choicesFor(form: Questionnaire, item: Item, locale: ItemLocale): [Answer, string][] {
  const choices: [Answer, string][] = item.section === "context"
    ? Object.entries(item.options ?? {}).map(([key, text]) => [key, text[locale]])
    : form.anchors[item.section][locale].map((text, index) => [index + 1, text]);
  return [...choices, [null, form.unknown_option[locale]]];
}

function readDraft(form: Questionnaire, language:ItemLocale, storageKey:string): { answers: Answers; index: number } {
  const empty = { answers: {}, index: 0 };
  try {
    const draft = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    if (!draft?.answers) return empty;
    const answers: Answers = {};
    for (const item of form.items) {
      const value = draft.answers[item.id];
      if (choicesFor(form, item, language).some(([option]) => value === option)) answers[item.id] = value;
    }
    const legacyItem = Number.isInteger(draft.page) ? pagesFor(form)[draft.page]?.items[0] : undefined;
    const index = Number.isInteger(draft.index) ? draft.index : legacyItem ? form.items.indexOf(legacyItem) : 0;
    return { answers, index: Math.max(0, Math.min(index, form.items.length - 1)) };
  } catch {
    return empty;
  }
}

export type CareerCopy = FormCopy & {
  items: {id:string;section:Section;text:string;options?:Record<string,string>}[];
  instructions:Record<Section,string>; anchors:Record<RatedSection,string[]>;
  unknown_option:string; sections:Record<Section,string>;
};

export function applyCareerCopy(form:Questionnaire, language:ItemLocale, copy:CareerCopy) {
  if (copy.release.locale !== language || copy.release.object !== "career94" || copy.release.form !== form.form_version ||
      copy.items.length !== form.items.length || !copy.unknown_option?.trim()) throw new Error("INVALID_CAREER_FORM");
  form.unknown_option[language] = copy.unknown_option;
  for (const [index,item] of form.items.entries()) {
    const row = copy.items[index];
    if (row.id !== item.id || row.section !== item.section || !row.text?.trim() || !copy.instructions[item.section]?.trim() ||
        !copy.sections[item.section]?.trim()) throw new Error("INCOMPLETE_CAREER_FORM");
    item.text[language] = row.text;
    form.instructions[item.section][language] = copy.instructions[item.section];
    if (item.section === "context") {
      const codes = Object.keys(item.options ?? {});
      if (!codes.length || Object.keys(row.options ?? {}).length !== codes.length) throw new Error("INVALID_CAREER_OPTIONS");
      for (const code of codes) {
        const text = row.options?.[code];
        if (!text?.trim()) throw new Error("INVALID_CAREER_OPTIONS");
        item.options![code][language] = text;
      }
    } else {
      const labels = copy.anchors[item.section];
      if (!labels || labels.length !== form.anchors[item.section].en.length || labels.some(text=>!text.trim())) throw new Error("INVALID_CAREER_OPTIONS");
      form.anchors[item.section][language] = labels;
    }
  }
}

export function CareerAssessmentForm({ locale,copy }: { locale: ContentLocale; copy?: CareerCopy }) {
  const router=useRouter();
  const storageKey = copy ? formDraftKey(career94DraftKey, copy.release) : career94DraftKey;
  const baseLocale = locale === "en" ? "en" : "zh";
  const language = locale === "zh" ? "zh-CN" : locale;
  const t = (cn: string, en: string, tw: string) => copy ? formText(copy,cn) : locale === "zh-TW" ? tw : locale === "zh" ? cn : en;
  const [form, setForm] = useState<Questionnaire>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const [missing, setMissing] = useState(false);
  const [submitError, setSubmitError] = useState<"retry" | "rate">();
  const [busy, setBusy] = useState(false);
  const [report, setReport] = useState<Parameters<typeof assembleRiasecResultViewModel>[0]>();
  const viewModel = useMemo(() => report ? assembleRiasecResultViewModel(report, baseLocale) : undefined, [report, baseLocale]);
  const [offers, setOffers] = useState<Career94Offer[]>([]);
  const [complimentaryReport, setComplimentaryReport] = useState(false);
  const submissionIds = useRef<Partial<Record<Career94Market, string>>>({});
  const reportRegion = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const submitInFlight = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`${endpoint}/questions`, {
          cache: "no-store", credentials: "omit", signal: controller.signal,
        });
        if (!response.ok) throw new Error("Questionnaire unavailable");
        const next: Questionnaire = await response.json();
        if (next.form_version !== "career_v1" || next.items.length !== 94) throw new Error("Unexpected questionnaire");
        if (isAddedLocale(language)) {
          if (!copy) throw new Error("MISSING_CAREER_COPY");
          applyCareerCopy(next, language, copy);
          const id=sessionStorage.getItem(storageKey+":id")??randomUuid();
          sessionStorage.setItem(storageKey+":id",id);
          const pinned:unknown=await requestCareer94Result("",{draft_only:true,submission_id:id,
            form_version:next.form_version,locale:language,release:copy.release.revision},controller.signal);
          if(!pinned || typeof pinned!=="object" || !("draft_only" in pinned) || pinned.draft_only!==true ||
             !("release" in pinned) || pinned.release!==copy.release.revision)throw new Error("INVALID_DRAFT_BINDING");
        }
        if (language === "zh-TW" && (!next.unknown_option[language] || next.items.some(item => {
          if (!item.text[language] || !next.instructions[item.section][language]) return true;
          const labels = item.section === "context"
            ? Object.values(item.options ?? {}).map(option => option[language])
            : next.anchors[item.section][language];
          return !labels?.length || labels.some(label => !label?.trim());
        }))) throw new Error("Incomplete Traditional Chinese questionnaire");
        if (controller.signal.aborted) return;
        const draft = readDraft(next,language,storageKey);
        const entryAnswer = copy ? undefined : consumeCareer94FirstAnswer();
        const first = next.items[0];
        if (entryAnswer?.id === first.id && choicesFor(next, first, language).some(([value]) => value === entryAnswer.answer)) {
          draft.answers[first.id] = entryAnswer.answer;
          draft.index = 1;
          saveCareer94Draft(draft.answers, draft.index);
          if (!copy) trackHistoryCoreStart();
        }
        setAnswers(draft.answers);
        setIndex(draft.index);
        setForm(next);
      } catch {
        if (!controller.signal.aborted) setLoadFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [language, loadAttempt,copy,storageKey]);

  useEffect(() => {
    if (viewModel) reportRegion.current?.focus();
  }, [viewModel]);

  if (!form) {
    return loadFailed ? (
      <div role="alert" className="space-y-3">
        <p>{t("题目暂时无法加载。", "The questions could not be loaded.", "題目暫時無法載入。")}</p>
        <Button onClick={() => { setLoadFailed(false); setLoadAttempt(loadAttempt + 1); }}>{t("重试", "Try again", "重試")}</Button>
      </div>
    ) : <p role="status">{t("正在加载题目…", "Loading questions…", "正在載入題目…")}</p>;
  }

  const item = form.items[index];
  const completed = Object.keys(answers).length;
  const last = index === form.items.length - 1;
  const choices = choicesFor(form, item, language);
  const options = choices.filter(([value]) => value !== null).map(([value, text]) => ({ code: String(value), text }));

  function moveTo(nextIndex: number, showMissing = false) {
    setIndex(nextIndex);
    setMissing(showMissing);
    setSubmitError(undefined);
    saveCareer94Draft(answers, nextIndex,storageKey);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function selectAnswer(answer: Answer) {
    if (submitInFlight.current) return;
    if (!copy) trackHistoryCoreStart();
    submissionIds.current = {};
    const nextAnswers = { ...answers, [item.id]: answer };
    const nextIndex = last ? index : index + 1;
    setAnswers(nextAnswers);
    setMissing(false);
    setSubmitError(undefined);
    setIndex(nextIndex);
    saveCareer94Draft(nextAnswers, nextIndex,storageKey);
    if (!last) requestAnimationFrame(() => heading.current?.focus());
  }

  async function submit() {
    if (submitInFlight.current || !form) return;
    const firstMissing = form.items.findIndex(question => !Object.prototype.hasOwnProperty.call(answers, question.id));
    if (firstMissing !== -1) {
      moveTo(firstMissing, true);
      return;
    }

    submitInFlight.current = true;
    setBusy(true);
    setSubmitError(undefined);
    try {
      if (copy) {
        const market = "INTERNATIONAL";
        const draftId=sessionStorage.getItem(storageKey+":id");
        if(!draftId)throw new Error("MISSING_DRAFT_BINDING");
        submissionIds.current[market]=draftId;
        const saved = await requestCareer94Result("", {
          submission_id:submissionIds.current[market], market, form_version:form.form_version,
          answers, locale, release:copy.release.revision,
        });
        if (saved.attempt_id !== submissionIds.current[market]) throw new Error("INVALID_CAREER_RESULT");
        sessionStorage.removeItem(storageKey);
        sessionStorage.removeItem(storageKey+":id");
        router.push("/"+locale+"/career/assessment/result/"+encodeURIComponent(saved.attempt_id));
        return;
      }
      const response = await fetch(`${endpoint}/score`, {
        method: "POST", credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form_version: form.form_version, answers, include_report: true, locale }),
        signal: abortAfter(15000),
      });
      if (response.status === 429) {
        setSubmitError("rate");
        return;
      }
      if (!response.ok) throw new Error("Scoring unavailable");
      const result = await response.json() as Parameters<typeof assembleRiasecResultViewModel>[0] & { purchase_offers?: Career94Offer[] };
      setOffers(result.purchase_offers ?? []);
      if (!result.riasec_public_projection_v2) throw new Error("Report unavailable");
      setComplimentaryReport(false);
      void hasComplimentaryCareer94Report().then(setComplimentaryReport, () => {});
      setReport(result);
    } catch {
      setSubmitError("retry");
    } finally {
      submitInFlight.current = false;
      setBusy(false);
    }
  }

  if (viewModel && !isAddedLocale(locale)) {
    return <div ref={reportRegion} tabIndex={-1}>
      <CareerAssessmentResult nativeTaiwan={!!report && hasTaiwanCareerReading(report)} purchase={(offers.length > 0 || complimentaryReport) && <Career94SaveResult locale={locale} offers={offers} complimentary={complimentaryReport} onSave={async market => {
        submissionIds.current[market] ??= randomUuid();
        const saved = await requestCareer94Result("", {
          submission_id: submissionIds.current[market], market, form_version: form.form_version, answers, locale,
        });
        return saved;
      }} />} model={viewModel} locale={baseLocale} displayLocale={locale} onReview={() => {
        setReport(undefined);
        requestAnimationFrame(() => heading.current?.focus());
      }} />
    </div>;
  }

  const selected = answers[item.id];
  const questionId = "career-assessment-question";
  function chooseOption(code: string) {
    const choice = choices.find(([value]) => value !== null && String(value) === code);
    if (choice) selectAnswer(choice[0]);
  }

  return (
    <ImmersiveTakeLayout
      appearance="focused"
      backHref={`/${locale}${CAREER_ASSESSMENT_LANDING_PATH}`}
      backLabel={t("返回职业测试详情", "Back to the career test details", "返回職涯測驗介紹")}
      current={index + 1}
      total={form.items.length}
      answered={completed}
      previousLabel={t("上一题", "Previous question", "上一題")}
      previousDisabled={index === 0 || busy}
      onPrevious={() => moveTo(index - 1)}
      transitionKey={item.id}
      transitionDirection="none"
      headerSlot={<QuizTakeHeaderV2 appearance="focused" brand={t("费马职业测试（94 题）", "FermatMind Career Assessment (94 questions)", "費馬職涯測驗（94 題）")}
        showCompletedCount={false} completedPrefix="" completedSuffix=""
        estimatedTimeLabel={t("预计用时", "Estimated time", "預計時間")} minutesUnit={t("分钟", "min", "分鐘")} estimatedMinutes={15}
        progressText={copy ? progressText(copy,index+1) : t(`第 ${index + 1} 题 / 共 ${form.items.length} 题`, `Question ${index + 1} / ${form.items.length}`, `第 ${index + 1} 題 / 共 ${form.items.length} 題`)}
        current={index + 1} total={form.items.length} answered={completed} />}
      footerSlot={last ? <Button disabled={busy} onClick={() => void submit()}>
        {busy ? t("正在计分…", "Scoring…", "正在計分…") : t("提交并查看报告", "Submit and view report", "交卷並查看報告")}
      </Button> : Object.prototype.hasOwnProperty.call(answers, item.id) ? <Button variant="outline" onClick={() => moveTo(index + 1)}>
        {t("下一题", "Next question", "下一題")}
      </Button> : null}
    >
      <article className={takeStyles.question}>
        <h2 ref={heading} id={questionId} tabIndex={-1} className={takeStyles.questionTitle}>{item.text[language]}</h2>
        {missing && <p role="alert" className="text-sm text-red-700">{t("请为这一题选一个答案，或选择跳过。", "Choose an answer for this question, or skip it.", "請選擇一個答案，或選擇跳過。")}</p>}
        {item.section === "context" ? (
          <AdaptiveOptionGroup questionId={item.id} options={options} value={selected == null ? undefined : String(selected)}
            disabled={busy} onChange={chooseOption} noOptionsLabel={t("暂无选项", "No options available", "目前沒有選項")} />
        ) : (
          <V2LikertScale appearance="cards" positiveEnd="last" labelledBy={questionId} questionId={item.id}
            options={options} value={selected == null ? undefined : String(selected)} disabled={busy} onChange={chooseOption} />
        )}
        <div className={takeStyles.feedback}>
          <p className="m-0">{copy ? copy.sections[item.section] : sectionNames[item.section][locale === "zh-TW" ? 2 : locale === "en" ? 1 : 0]} · {form.instructions[item.section][language]}</p>
          <button type="button" className="rounded-full px-3 py-1 text-xs text-[var(--quiz-muted)] underline underline-offset-2 focus-visible:outline-2"
            aria-pressed={selected === null} disabled={busy} onClick={() => selectAnswer(null)}>{form.unknown_option[language]}</button>
        </div>
        {submitError && (
          <p role="alert" className="text-sm text-red-700">
            {submitError === "rate"
              ? t("提交太频繁，请稍后重试。", "Too many submissions. Please try again in a moment.", "送出次數過多，請稍後再試。")
              : t("暂时无法计分。答卷已保留，请重试。", "Scoring is temporarily unavailable. Your answers are still here. Please try again.", "暫時無法計分。已保留你的作答，請再試一次。")}
          </p>
        )}
      </article>
    </ImmersiveTakeLayout>
  );
}
