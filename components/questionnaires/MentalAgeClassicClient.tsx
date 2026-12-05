"use client";
import { questionnaireDisplayLocale, questionnaireSourceLocale } from "@/lib/questionnaires/displayLocale";
import { useQuestionnaireDisplayCopy } from "./TraditionalQuestionnaireCopy";
import Link from "next/link";
import { recordEntertainmentActivity } from "@/lib/entertainment/activity";
import { trackEvent } from "@/lib/analytics";
import { questionnaireTrackingPayload } from "@/lib/questionnaires/tracking";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Questionnaire, QuestionnaireAnswers } from "@/lib/questionnaires/types";
import { LANGUAGE_MENU_LABELS, LANGUAGE_MENU_ORDER, type DisplayLocale, type Locale } from "@/lib/i18n/locales";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { isMentalAgeConfigurationValid, mentalAgeComparison, mentalAgeExtraScreens, mentalAgeStyle, parseActualAge, scoreMentalAgeQuestionnaire, type MentalAgeResult } from "@/lib/questionnaires/mentalAge";
import { QuestionnaireTakeOptions } from "./QuestionnaireTakeOptions";
import { UnifiedQuizResult, unifiedResultEnabled } from "./UnifiedQuizResult";
import { mentalAgeCard } from "@/lib/questionnaires/unifiedCard/adapters";
import { Wave2aHonorCard } from "./Wave2aHonorCard";
import { ResultCoreBridge } from "./ResultCoreBridge";
import { ageHonorCopy } from "@/lib/questionnaires/wave2aResult";

const subscribeReady=()=>()=>{};
const resultControls = {
  "zh": {
    language: "结果语言",
    editAge: "修改实际年龄",
    back: "返回最后一屏",
    ageLabel: "新的实际年龄（留空即保密）",
    compare: "更新对照",
    loadError: "暂时无法加载繁体中文，请重试。",
  },
  "zh-TW": {
    language: "結果語言",
    editAge: "修改實際年齡",
    back: "返回最後一頁",
    ageLabel: "新的實際年齡（留空即保密）",
    compare: "更新比較",
    loadError: "暫時無法載入繁體中文，請重試。",
  },
  "en": {
    language: "Result language",
    editAge: "Change actual age",
    back: "Back to last screen",
    ageLabel: "New actual age (empty means private)",
    compare: "Update comparison",
    loadError: "Traditional Chinese is unavailable. Please retry.",
  },
} satisfies Record<DisplayLocale, Record<"language" | "editAge" | "back" | "ageLabel" | "compare" | "loadError", string>>;
const button="min-h-11 rounded-lg border border-slate-300 px-5 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4";
export function MentalAgeClassicResult({quiz,result,answers,locale,actualAge=null,year=new Date().getUTCFullYear(),onRetake,presentation}:{quiz:Questionnaire;result:Extract<MentalAgeResult,{status:"complete"}>;answers:QuestionnaireAnswers;locale:Locale;actualAge?:number|null;year?:number;onRetake?:()=>void;presentation?:{ locale: DisplayLocale; activityLocale: DisplayLocale; translate: (value: string) => string }}) {
 const context = useQuestionnaireDisplayCopy();
 const displayText = presentation?.translate ?? context.displayText;
 const zh=locale==="zh",{sum,playfulAge,points}=result.mentalAge,style=mentalAgeStyle(playfulAge)!,comparison=mentalAgeComparison(playfulAge,actualAge,year)!;
 const resolvedLocale = presentation?.locale ?? questionnaireDisplayLocale(locale, context.traditional);
 const card = ageHonorCopy(resolvedLocale, playfulAge, comparison.gap);
 return <div className="space-y-6" data-mental-age-report>
  {unifiedResultEnabled ? <UnifiedQuizResult card={mentalAgeCard(resolvedLocale,playfulAge,displayText(style.title[locale]))} onRetake={onRetake}
    onShare={method => recordEntertainmentActivity(quiz.slug, quiz.version, questionnaireSourceLocale(presentation?.activityLocale ?? resolvedLocale), "share", "single", method)} /> : <Wave2aHonorCard slug="mental-age" locale={resolvedLocale} onRetake={onRetake} readingId={String(style.min)}
    matches={[{ id: String(style.min), name: card.name }]}
    onShare={method => recordEntertainmentActivity(quiz.slug, quiz.version, questionnaireSourceLocale(presentation?.activityLocale ?? resolvedLocale), "share", "single", method)}
    age={{ value: playfulAge, unit: card.unit, label: card.reading, contrast: card.contrast, share: card.share }} />}
  <section className="rounded-xl border p-5">
   <h3 className="text-xl font-semibold" data-mental-age-style>{displayText(style.title[locale])}</h3><p className="mt-3 leading-7">{displayText(style.reading[locale])}</p>
   <p className="mt-5 text-sm leading-7">{zh?displayText("年龄和风格仅是本游戏的偏好标签，不衡量智力、成熟度或发展水平。"):"The age and style are labels for this game’s preferences, not measures of IQ, maturity or development."}</p>
  </section>
  <section className="space-y-4 rounded-xl border p-5"><h3 className="text-xl font-semibold">{zh?displayText("与实际年龄对照"):"Compare with actual age"}</h3>
   <p data-mental-age-comparison>{actualAge===null?(zh?displayText("实际年龄已保密：不显示年龄差，结果仍完整。"):"Actual age is private: no gap is shown. Your result is still complete."):(zh?displayText(`实际年龄 ${actualAge}；游戏年龄差 ${comparison.gap!>0?"+":""}${comparison.gap}（娱乐年龄－实际年龄）。`):`Actual age ${actualAge}; game-number gap ${comparison.gap!>0?"+":""}${comparison.gap} (quiz age − actual age).`)}</p>
   {actualAge!==null&&<div className="space-y-3" aria-label={zh?displayText("同一0至125岁刻度比较"):"Comparison on the same 0–125 age scale"}>{[[zh?displayText("娱乐年龄"):"Quiz age",playfulAge],[zh?displayText("实际年龄"):"Actual age",actualAge]].map(([title,value])=><div key={title}><p className="text-sm">{title} · {value}</p><progress max={125} value={Number(value)} className="mt-1 h-3 w-full accent-emerald-800"/></div>)}</div>}
   <p className="text-sm leading-7 text-slate-600">{zh?displayText("差值是算术对照，不表示心理发展超前或落后。"):"The gap is arithmetic, not evidence of being ahead or behind in development."}</p>
   <p className="font-semibold" data-mental-age-equivalent>{zh?displayText(`娱乐年龄对应年份：${comparison.equivalentYear}（${year}－${playfulAge}）`):`Playful equivalent year: ${comparison.equivalentYear} (${year} − ${playfulAge})`}</p><p className="text-sm leading-7 text-slate-600">{zh?displayText("相当于从本年倒数这个娱乐年龄，不是你的出生年份，也没有使用生日。"):"This counts the quiz age back from this year. It is not your birth year and uses no birthday."}</p>
  </section>
  <details className="rounded-xl border p-5"><summary className="cursor-pointer text-lg font-semibold">{zh?displayText("查看完整计算和逐题点数"):"See the full calculation and every answer"}</summary><p className="my-4 font-semibold" data-mental-age-sum>{sum} / 60</p><p>{zh?displayText(`10＋${sum}＝${playfulAge}；仅30道偏好题计分，资料屏和实际年龄不加减分。`):`10 + ${sum} = ${playfulAge}. Only the thirty preference statements contribute points. Actual age and extra screens add none.`}</p><ol className="mt-5 space-y-4">{quiz.questions.map((q,i)=><li key={q.id} data-mental-age-answer={q.id}><p>{i+1}. {q.prompt[locale]}</p><p className="font-semibold">{q.options.find(o=>o.id===answers[q.id])?.label[locale]} · {points[q.id]}{zh?displayText("点"):" points"}</p></li>)}</ol></details>
  <Link href={`/${resolvedLocale}/tests/explore/mental-age/results/understanding-your-playful-age`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center underline">{zh?displayText("阅读完整公开指南（不含个人数据，新标签页）"):"Read the complete public guide (no personal data, new tab)"}</Link>
  <ResultCoreBridge locale={resolvedLocale} target="BIG5_OCEAN" />
 </div>;
}
export function MentalAgeClassicClient({quiz,sourceQuiz,locale}:{quiz:Questionnaire;sourceQuiz?:Questionnaire;locale:Locale}) {
  const { displayText, traditional } = useQuestionnaireDisplayCopy();
 const ready=useSyncExternalStore(subscribeReady,()=>true,()=>false);
 const entryLocale = questionnaireDisplayLocale(locale, traditional);
 const [resultLocale, setResultLocale] = useState<DisplayLocale>(entryLocale);
 const [traditionalCopy, setTraditionalCopy] = useState<((value: string) => string) | null>(null);
 const languageRequest = useRef(0);
 const [answers,setAnswers]=useState<QuestionnaireAnswers>({}),[extras,setExtras]=useState<Record<string,string>>({}),[step,setStep]=useState(-1),[rawAge,setRawAge]=useState(""),[actualAge,setActualAge]=useState<number|null>(null),[message,setMessage]=useState(""),[editingAge,setEditingAge]=useState(false);
 const [year]=useState(()=>new Date().getUTCFullYear());const heading=useRef<HTMLHeadingElement>(null),started=useRef(false),finished=useRef(false);
 const resultQuiz = resultLocale === "zh-TW" ? quiz : sourceQuiz ?? quiz;
 const resultSource = questionnaireSourceLocale(resultLocale);
 const renderResultText = resultLocale === "zh-TW" ? traditionalCopy ?? displayText : (value: string) => value;
 const resultCopy = resultControls[resultLocale];
 const zh=locale==="zh",total=locale==="zh"?33:30,result=scoreMentalAgeQuestionnaire(quiz,answers),complete=step===total&&result.status==="complete";
 const activeLocale = complete ? resultLocale : entryLocale;
 useEffect(()=>{try{sessionStorage.removeItem("fm_questionnaire_draft:mental-age");}catch{}const url=new URL(window.location.href);url.searchParams.delete("start");window.history.replaceState(window.history.state,"",url.pathname+url.search+url.hash);},[]);
 useEffect(()=>{heading.current?.focus();},[step,resultLocale]);
 useEffect(()=>{if(step>=0&&!started.current){started.current=true;recordEntertainmentActivity(quiz.slug,quiz.version,locale,"start");trackEvent("start_test",questionnaireTrackingPayload(quiz,locale));}if(complete&&!finished.current){finished.current=true;recordEntertainmentActivity(quiz.slug,quiz.version,locale,"complete");recordEntertainmentActivity(quiz.slug,quiz.version,locale,"result_view");trackEvent("complete_test",questionnaireTrackingPayload(quiz,locale));trackEvent("view_result",questionnaireTrackingPayload(quiz,locale));}},[step,complete,quiz,locale]);
 async function chooseResultLocale(next: DisplayLocale) {
   const request = ++languageRequest.current;
   setMessage("");
   try {
     if (next === "zh-TW" && !traditional && !traditionalCopy) {
       const convert = await loadTraditionalAssessmentText();
       if (request !== languageRequest.current) return;
       setTraditionalCopy(() => convert);
     }
     setResultLocale(next);
   } catch {
     if (request === languageRequest.current) setMessage(resultCopy.loadError);
   }
 }
 function ageValid(){const age=parseActualAge(rawAge);if(age===undefined){setMessage(zh?displayText("请输入1至125的整数，或选择保密。"):"Enter a whole number from 1 to 125, or keep it private.");return false;}setActualAge(age);setMessage("");return true;}
 function advance(){if(step<30&&!quiz.questions[step]?.options.some(o=>o.id===answers[quiz.questions[step].id])){setMessage(zh?displayText("请选择一项后继续。"):"Choose an option before continuing.");return;}setMessage("");setStep(step+1);}
 function retake(){started.current=false;finished.current=false;setAnswers({});setExtras({});setRawAge("");setActualAge(null);setStep(-1);setMessage("");setEditingAge(false);languageRequest.current++;setResultLocale(entryLocale);}
 if(!isMentalAgeConfigurationValid(quiz))return <section data-stage="answer"><h2>{zh?displayText("测试暂时不可用"):"Test unavailable"}</h2><Link href={`/${traditional ? "zh-TW" : locale}/tests/explore/mental-age`}>{zh?displayText("返回介绍"):"Back to introduction"}</Link></section>;
 const question=step>=0&&step<30?quiz.questions[step]:undefined,extra=step>=30&&step<total?mentalAgeExtraScreens[step-30]:undefined;
 return <section data-stage={complete?"result":"answer"} data-mental-age-classic lang={activeLocale === "zh" ? "zh-CN" : activeLocale} className="mx-auto w-full max-w-3xl space-y-5 px-1 py-5">
  {step===-1&&<><h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold outline-none">{zh?displayText("开始前：实际年龄可保密"):"Before you start: actual age is optional"}</h2><p className="leading-7">{zh?displayText("只用于结果中的算术对照，不改变娱乐年龄。无需生日；只留本页，不进入链接或统计。"):"Used only for an arithmetic comparison, never to adjust your quiz age. No birthday; this stays on the page and out of links and analytics."}</p><label className="block font-semibold">{zh?displayText("实际年龄（选填）"):"Actual age (optional)"}<input disabled={!ready} inputMode="numeric" autoComplete="off" className="mt-2 block min-h-12 w-full max-w-xs rounded-lg border p-3" value={rawAge} onChange={e=>setRawAge(e.target.value)}/></label><div className="flex flex-wrap gap-3"><button disabled={!ready} className={`${button} bg-emerald-900 text-white`} onClick={()=>{if(ageValid())setStep(0);}}>{zh?displayText("开始答题"):"Begin questions"}</button><button disabled={!ready} className={button} onClick={()=>{setActualAge(null);setRawAge("");setMessage("");setStep(0);}}>{zh?displayText("保密并开始"):"Keep private and begin"}</button></div></>}
  {(question||extra)&&<><div className="flex justify-between gap-4 text-sm font-medium"><p data-mental-age-progress>{zh?displayText(`第 ${step+1} / ${total} 屏`):`Question ${step+1} of ${total}`}</p><span>{step<30?(zh?displayText("偏好题 · 计分"):"Preference · scored"):(zh?displayText("可跳过 · 不计分"):"Optional · unscored")}</span></div><progress className="h-2 w-full accent-emerald-800" max={total} value={step}/><h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold leading-snug outline-none">{question?question.prompt[locale]:displayText(extra!.title[locale])}</h2>
   {extra&&<p className="text-sm leading-7 text-slate-600">{zh?displayText("可直接跳过。仅在本页显示，不保存、不提交，不改变年龄或风格，也不进入分享卡。"):"You can skip this. Page memory only; not saved or submitted, not scored and never included on a card."}</p>}
   <QuestionnaireTakeOptions questionId={question?.id??extra!.id} prompt={question?.prompt[locale]??displayText(extra!.title[locale])} options={question?question.options.map(o=>({id:o.id,label:o.label[locale]})):extra!.options.map((o,i)=>({id:String(i),label:displayText(o[locale])}))} value={question?answers[question.id]:extras[extra!.id]} onChange={id=>{setMessage("");if(question)setAnswers(a=>({...a,[question.id]:id}));else setExtras(a=>({...a,[extra!.id]:id}));}}/>
   <div className="flex flex-wrap gap-3"><button className={button} onClick={()=>{setStep(step-1);setMessage("");}}>{zh?displayText("上一题"):"Back"}</button><button data-questionnaire-next className={`${button} bg-emerald-900 text-white`} onClick={advance}>{step===total-1?(zh?displayText("揭晓结果"):"Reveal result"):(zh?displayText("下一题"):"Next")}</button>{extra&&<button className={button} onClick={()=>{setExtras(a=>{const next={...a};delete next[extra.id];return next;});advance();}}>{zh?displayText("跳过此屏"):"Skip this screen"}</button>}</div>
  </>}
  {complete&&<><h2 ref={heading} tabIndex={-1} className="sr-only">{renderResultText(resultQuiz.resultHeading![resultSource])}</h2>
   <MentalAgeClassicResult key={`${resultLocale}-${actualAge}`} quiz={resultQuiz} result={result} answers={answers} locale={resultSource} presentation={{ locale: resultLocale, activityLocale: entryLocale, translate: renderResultText }} actualAge={actualAge} year={year} onRetake={retake}/>
   <div className="flex flex-wrap gap-3">
    <div role="group" aria-label={resultCopy.language} className="flex flex-wrap gap-2">
      {LANGUAGE_MENU_ORDER.map(language => <button key={language} type="button" lang={language === "zh" ? "zh-CN" : language} className={button}
        aria-pressed={language === resultLocale} onClick={() => void chooseResultLocale(language)}>{LANGUAGE_MENU_LABELS[language]}</button>)}
    </div>
    <button className={button} onClick={()=>setEditingAge(!editingAge)}>{resultCopy.editAge}</button>
    <button className={button} onClick={()=>{setStep(total-1);setMessage("");}}>{resultCopy.back}</button>
   </div>
   {editingAge&&<div className="space-y-3 rounded-lg border p-4"><label className="block">{resultCopy.ageLabel}<input inputMode="numeric" autoComplete="off" value={rawAge} onChange={e=>setRawAge(e.target.value)} className="mt-2 block min-h-11 rounded border p-3"/></label><button className={button} onClick={()=>{if(ageValid())setEditingAge(false);}}>{resultCopy.compare}</button></div>}
  </>}
  {message&&<p role="status" className="rounded-lg bg-amber-50 p-3 leading-7">{message}</p>}
  <Link href={`/${traditional ? "zh-TW" : locale}/tests/explore/mental-age`} onClick={retake} className="inline-flex min-h-11 items-center underline">{zh?displayText("退出并返回介绍"):"Exit to introduction"}</Link>
 </section>;
}
