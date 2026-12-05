import type { DisplayLocale, Locale } from "@/lib/i18n/locales";
import type { Gta6Profile } from "@/lib/questionnaires/gta6CharacterQuiz";
import type { MiniVirtuesDualResult } from "@/lib/questionnaires/miniVirtues";
import type { Questionnaire, QuestionnaireProfile } from "@/lib/questionnaires/types";
import type { CompleteArchetype } from "@/lib/questionnaires/archetypeResultCard";
import { archetypeResultName, archetypeRunnerUp } from "@/lib/questionnaires/archetypeResultCard";
import { getArchetypeHonorCopy } from "@/lib/questionnaires/archetypeHonorCardCopy";
import { sevenSinsCardPeaks, sevenSinsCardRows } from "@/lib/questionnaires/sevenSinsCard";
import { sevenSinsShareCopy, sevenSinsTrackLabel } from "@/lib/questionnaires/sevenSinsShareCopy";
import { ageHonorCopy, wave2aTitles } from "@/lib/questionnaires/wave2aResult";
import { wave2bShortTitle, type wave2bCardData } from "@/lib/questionnaires/wave2bResult";
import type { CardSummary } from "./scene.mjs";

const fit = (value: string, limit: number) => value.length > limit ? `${value.slice(0,limit-1).trimEnd()}…` : value;
const profileOrder = ["lawful-good","neutral-good","chaotic-good","lawful-neutral","true-neutral","chaotic-neutral","lawful-evil","neutral-evil","chaotic-evil"];

export function chiikawaCard(quiz: Questionnaire, result: CompleteArchetype, profiles: QuestionnaireProfile[], locale: DisplayLocale, language: Locale, localize: (value: string)=>string): CardSummary {
  const winner = profiles.length === 1 ? profiles[0] : undefined;
  const reading = winner && getArchetypeHonorCopy("chiikawa",winner.id,locale);
  const runner = archetypeRunnerUp(quiz,result);
  return {
    quiz:"chiikawa", locale, title:wave2aTitles.chiikawa[locale],
    names:profiles.map(p=>archetypeResultName(p,locale,localize)),
    subtitle:reading?.soulVerdict ?? { zh:"同分角色全部保留。下方是你在本次题组内的选择次数。","zh-TW":"同分角色全數保留。下方是你在這次題組的選擇次數。",en:"All tied characters are shown. The counts come from your choices in this quiz." }[locale],
    tags:reading ? [...reading.personalityTags] : [],
    artwork:winner?.id,
    body:{kind:"match",runner:runner ? archetypeResultName(runner,locale,localize) : undefined,bars:quiz.directions.map(d=>{
      const score=result.counts[d.id];
      const comparisons = d.comparisons;
      if (!comparisons) throw new Error(`Missing comparison count for ${d.id}`);
      return {label:localize(d.title[language]).split(/[：:]/u)[0],value:`${score} / ${comparisons}`,percent:score/comparisons*100};
    })},
  };
}

export function gta6Card(locale: DisplayLocale, profile: Gta6Profile, secondary?: Gta6Profile): CardSummary {
  return {
    quiz:"gta-6-character-quiz",locale,title:wave2aTitles["gta-6-character-quiz"][locale],names:[profile.name],
    subtitle:fit(profile.contribution[locale],170),tags:[profile.title[locale]],artwork:profile.id,
    body:{kind:"match",bars:[],runner:secondary?.name},
  };
}

export function sinsCard(result: MiniVirtuesDualResult, locale: DisplayLocale): CardSummary | undefined {
  const rows = sevenSinsCardRows(result);
  if (!rows) return;
  const peaks = sevenSinsCardPeaks(rows), copy = sevenSinsShareCopy[locale];
  const tracks = ["sin","virtue"] as const;
  const names = tracks.flatMap(track=>peaks[track].length===1?[sevenSinsTrackLabel(peaks[track][0],track,locale)]:[]);
  return {
    quiz:"seven-sins-virtues-test",locale,title:copy.name,
    names:names.length ? names : [{zh:"光暗双轨","zh-TW":"光暗雙軌",en:"Two score tracks"}[locale]],
    subtitle:copy.patterns[peaks.pattern],tags:[copy.time,...(peaks.tied?[copy.tied]:[])],
    body:{kind:"scales",tracks:tracks.map(track=>({title:copy[track],bars:rows.map(row=>({
      label:sevenSinsTrackLabel(row,track,locale),value:`${Math.round(row.scores[track])}`,percent:row.scores[track],
    }))}))},
  };
}

export function mentalAgeCard(locale: DisplayLocale, age: number, title: string): CardSummary {
  const copy=ageHonorCopy(locale,age,null);
  return {quiz:"mental-age",locale,title:wave2aTitles["mental-age"][locale],names:[fit(title,45)],subtitle:copy.reading,tags:[],
    body:{kind:"spectrum",value:age,min:10,max:70,display:copy.name}};
}

export function moralAlignmentCard(quiz: Questionnaire, data: NonNullable<ReturnType<typeof wave2bCardData>>, locale: DisplayLocale, language: Locale, translate: (value: string)=>string): CardSummary | undefined {
  if (data.metrics.kind !== "dimensions") return;
  const localize=(value: {zh:string,en:string})=>translate(value[language]);
  const cells=profileOrder.flatMap(id=>{
    const p=quiz.profiles.find(candidate=>candidate.id===id);
    return p?[{label:localize(p.title),active:data.matches.some(match=>match.id===id)}]:[];
  });
  if (cells.length !== 9 || data.matches.length === 0) return;
  return {quiz:"moral-alignment",locale,title:wave2bShortTitle(quiz,locale,localize),names:data.matches.map(m=>m.name),
    subtitle:{zh:"秩序与自由、利他与利己，两个方向共同决定落点。","zh-TW":"秩序與自由、利他與利己，兩個方向共同決定落點。",en:"Your location combines two separate axes: order and freedom, and altruism and self-interest."}[locale],
    tags:[],body:{kind:"grid",cells,axes:data.metrics.rows.map(row=>({label:row.label,value:row.value,percent:row.position}))}};
}
