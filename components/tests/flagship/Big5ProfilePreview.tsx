"use client";

import {copy,type Big5Locale} from "@/content/tests/flagship/big5/interactive";
import { useState, type KeyboardEvent } from "react";

type Reading = { label: string; value: number };
type Facet = Reading & { axis: string };
type Contrast = { baseline: Reading; facets: readonly Facet[] };

export function Big5ProfilePreview({ locale="zh", rows, cases }: {locale?: Big5Locale;
  rows: readonly Reading[]; cases: readonly Contrast[];
}) {
const words=copy[locale];
const tabs = [
  { axis: "E", name: words.socialLife, order: ["E3", "E2", "E5"] },
  { axis: "C", name: words.gettingStarted, order: ["C2", "C3", "C5"] },
  { axis: "O", name: words.rules, order: ["O6", "O1", "O2"] },
] as const;


  const [index, select] = useState(0);
  const { axis, order } = tabs[index];
  const focus = rows.find(r => r.label[0] === axis);
  const example = cases.find(c => c.facets[0].axis[0] === axis);
  if (!focus || !example || focus.value !== example.baseline.value) throw Error("Inconsistent Big Five profile");
  const facets = order.map(code => {
    const facet = example.facets.find(f => f.axis === code);
    if (!facet) throw Error("Missing sample facet " + code);
    return facet;
  });
  const total = focus.value;
  const first = Math.min(...facets.map(f => f.value));
  const last = Math.max(...facets.map(f => f.value));
  const focusIndex = rows.indexOf(focus);
  const [high, , low] = facets;
  const insight = [
    `${words.assertiveness}${high.value}${words.excitementSeeking}${low.value}${words.period}`,
    `${words.orderliness}${high.value}${words.selfDiscipline}${low.value}${words.period}`,
    `${words.artisticInterests}${low.value}${words.liberalism}${high.value}${words.period}`,
  ][index];

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const count = tabs.length;
    const next = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1 };
    if (!Object.prototype.hasOwnProperty.call(next, event.key)) return;
    event.preventDefault();
    const target = next[event.key as keyof typeof next];
    select(target);
    event.currentTarget.parentElement?.querySelectorAll("button")[target].focus();
  }

  return <>
    <div data-profile-tabs="" role="tablist" aria-label={words.chooseAContrastInThe}>
      <i aria-hidden="true" style={{ transform: `translateX(${index * 100}%)` }}/>
      {tabs.map((tab, i) => <button type="button" key={tab.axis} role="tab" id={"big5-tab-"+tab.axis}
        aria-selected={i===index} aria-controls="big5-contrast" tabIndex={i===index ? 0 : -1}
        onKeyDown={navigate} onClick={()=>select(i)}>{tab.name}</button>)}
    </div>
    <div id="big5-contrast" role="tabpanel" aria-labelledby={"big5-tab-"+axis} tabIndex={0}>
      <div data-summary="">
        <div>{focus.label.slice(2)}{locale!=="en" && words.overall}<b>{total}</b></div>
        <div>{words.rangeOfFacets}<b aria-label={`${words.threeOfSixFacetsSpan}${first}${words.to}${last}`}>{first} — {last}</b></div>
        <small>{words.sampleReport}</small>
      </div>
      <div id="trio-report-view" data-profile-plot="">
        <small data-reference-band="">{words.middle}</small>
        <dl>{rows.map(({label, value}) =>
          <div key={label} data-selected={label === focus.label || undefined}>
            <dt>{label}</dt>
            <dd>
              <div data-track="" aria-hidden="true">
                <i style={{ left:first+"%", width:(last-first)+"%" }}/>
                <em style={{ left:value+"%" }}/>
              </div>
              {value}
            </dd>
          </div>)}</dl>
        <div data-bars="">
          <div data-baseline="" style={{left:total+"%", top:`calc((${focusIndex} + .5) * var(--row))`}}>
            <span>{words.overallAlt}{total}</span>
          </div>
          {facets.map(({axis: code, label, value}, i) =>
            <div key={i} data-facet-row={code} data-tone={value < total ? "low" : value === last ? "high" : "mid"}>
              <span>{code} {label}</span>
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d={`M${total} 5 H${value}`} stroke="currentColor" strokeWidth="8"
                  strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
              </svg>
              <i aria-hidden="true" style={{left:value+"%"}}/>
              <b>{value}</b>
            </div>)}
        </div>
        <div data-axis="" aria-hidden="true">{[0,30,50,70,100].map(t =>
          <span key={t} style={{left:t+"%"}}>{t}</span>)}</div>
      </div>
      <a href="#trio-insight" data-insight=""><span><span>{words.overallAlt}{total}{words.endSentence}</span>{insight}</span><b>{words.viewBreakdown}</b></a>
    </div>
    <small>{words.percentilesGlobalIPIPNEOResponses}</small>
  </>;
}
