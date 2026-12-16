"use client";
import { seoEntryParams, finishSeoEntry, seoStartMeta } from "@/lib/tracking/seoEntry";
import { useEffect, useState, useRef } from "react";
import {
  buildTrackingAttributionPayload,
  extractAttributionParamsFromSearchParams,
  readStoredTrackingAttributionPayload,
  toAttemptAttributionPayload,
} from "@/lib/tracking/attribution";
import { useRouter } from "next/navigation";
import { getOrCreateAnonId } from "@/lib/anon";
import { createQuizStore } from "@/lib/quiz/store";
import { normalizeQuizQuestions } from "@/lib/quiz/normalizeQuestions";
import { fetchScaleQuestions, startAttempt } from "@/lib/api/v0_3";
import { SCALE_CANONICAL_SLUG_MAP } from "@/lib/assessmentSlugMap";
import { QuizTakeProgress } from "@/components/quiz/QuizTakeHeaderV2";
import { V2LikertScale } from "@/components/quiz/immersive/V2LikertScale";
import { eqUi, type EqLocale } from "@/content/tests/flagship/eq60/ui";
import * as zh from "@/content/tests/flagship/eq60/sample";
import * as en from "@/content/tests/flagship/eq60/sample.en";
import * as tw from "@/content/tests/flagship/eq60/sample.zh-TW";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";

import { FlagshipPrimaryLink } from "./FlagshipHero";
import shared from "./big5.module.css";
import base from "../holland-flagship.module.css";

const examples = { zh, en, "zh-TW": tw };
export function EqPreview({ locale = "zh" }: { locale?: EqLocale }) {
  const { axes, pairs } = examples[locale];
  const ui = eqUi[locale];
  const [selected, set] = useState(0);
  const pair = pairs[selected];
  return (
    <div id="scored-report-example" className={shared.preview} data-eq-preview="">
      <div data-profile-head="">
        <svg aria-hidden="true" viewBox="0 0 200 86" fill="none">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${44 + i * 2} C64 ${54 - i * 3}, 70 ${-34 + i * 6}, 123 ${27 + i * 2} S180 ${60 - i * 4}, 214 ${17 + i * 2}`}
              stroke={i < 10 ? "#a3e6cd" : "#ffd199"}
              strokeWidth=".85"
            />
          ))}
        </svg>
        <div>
          <b>EQ60</b>{ui.sample}
        </div>
        <h3>{ui.profile}</h3>
      </div>
      <div role="tablist" aria-label={ui.tabs}>
        <i aria-hidden style={{ transform: `translateX(${selected * 100}%)` }} />
        {pairs.map(({ tab }, i) => (
          <button
            type="button"
            role="tab"
            key={tab}
            id={"eq-tab-" + i}
            aria-selected={selected === i}
            aria-controls="eq-pair"
            tabIndex={selected === i ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const next = new Map([
                ["Home", 0],
                ["End", 2],
                ["ArrowLeft", (selected + 2) % 3],
                ["ArrowRight", (selected + 1) % 3],
              ]).get(e.key);
              if (next === undefined) return;
              e.preventDefault();
              set(next);
              document.getElementById("eq-tab-" + next)?.focus();
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div id="eq-pair" role="tabpanel" aria-labelledby={"eq-tab-" + selected} tabIndex={0}>
        <div data-profile-grid="" role="group" aria-label={ui.scale}>
          <div data-profile-scale="">
            <span>{ui.dimension}</span>
            <div>
              <span>55</span>
              <span>{ui.center}</span>
              <span>145</span>
            </div>
            <span>{ui.score}</span>
            <span>{ui.band}</span>
          </div>
          {axes.map((axis, index) => {
            const focus = pair.axes[0] === index ? "first" : pair.axes[1] === index ? "second" : undefined;
            const end = ((axis.score - 55) / 90) * 100;
            return (
              <div key={axis.code} data-profile-row="" data-focus={focus}>
                <span>{axis.name}</span>
                <div data-score-line="" aria-hidden="true">
                  <i style={{ left: Math.min(end, 50) + "%", width: Math.abs(end - 50) + "%" }} />
                  <b style={{ left: end + "%" }} />
                </div>
                <strong>{axis.score}</strong>
                <span>{axis.band}</span>
              </div>
            );
          })}
        </div>
        <a href="#trio-insight" data-profile-caption="">
          <div data-readings="">
            {pairs.map((reading, i) => (
              <div key={reading.tab} aria-hidden={selected !== i}>
                <strong>{reading.assumption}</strong>
                <span>{reading.explanation}</span>
              </div>
            ))}
          </div>
          <b>{ui.read}</b>
        </a>
      </div>
    </div>
  );
}

const slug = SCALE_CANONICAL_SLUG_MAP.EQ_60;
const draft = (anonId: string) => createQuizStore({ slug, anonId, formCode: null }).getState();
function started({ state }: ReturnType<typeof draft>) {
  return Boolean(state.attemptId || state.currentIndex || Object.keys(state.answers).length);
}
export function EqFirstAnswer({ cta, locale: display = "zh" }: { cta: FlagshipPrimaryCta; locale?: EqLocale }) {
  const ui = eqUi[display];
  const { first } = examples[display];
  const source = display === "en" ? en.first : zh.first;
  const options = first.labels.map((text, i) => ({ text, code: String.fromCharCode(65 + i) }));
  const router = useRouter();
  const [value, choose] = useState<string>();
  const [resume, setResume] = useState(false);
  const [busy, wait] = useState(false);
  const active = useRef(false),
    lock = useRef(false);
  useEffect(() => {
    active.current = true;
    function refresh() {
      setResume(started(draft(getOrCreateAnonId())));
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      active.current = false;
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  async function proceed() {
    const href = cta.href;
    if (!href || !value || lock.current) return;
    lock.current = true;
    wait(true);
    try {
      const anonId = getOrCreateAnonId(),
        scaleCode = "EQ_60",
        locale = display === "en" ? "en" : "zh-CN";
      if (!started(draft(anonId)) && !href.includes("force_new_attempt=1")) {
        const response = await fetchScaleQuestions({ scaleCode, anonId, locale });
        const items = [...response.questions.items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        const q = normalizeQuizQuestions({
          items,
          locale: display === "en" ? "en" : "zh",
          meta: response.meta,
          optionsFormat: response.options?.format,
        })[0];
        const consent = (
          response.meta?.landing as { consent?: { version?: string; text?: string } } | undefined
        )?.consent;
        if (
          active.current &&
          items.length === 60 &&
          q.id === "1" &&
          q.title === source.question &&
          q.options.length === 5 &&
          q.options.every((o, i) => o.id === options[i].code && o.text === source.labels[i]) &&
          consent?.text === source.consent &&
          consent.version &&
          !started(draft(anonId))
        ) {
          const params = seoEntryParams(location.pathname, new URLSearchParams(location.search));
          const source = seoStartMeta(location.pathname, params);
          const attribution = toAttemptAttributionPayload({
            ...readStoredTrackingAttributionPayload(),
            ...buildTrackingAttributionPayload(extractAttributionParamsFromSearchParams(params)),
          });
          const attempt = await startAttempt({
            ...attribution,
            ...(source.landing_path ? { landing_path: source.landing_path, entrypoint: source.entrypoint } : {}),
            share_id: params.get("share_id")?.trim() || undefined,
            share_click_id: params.get("share_click_id")?.trim() || undefined,
            compare_invite_id: params.get("compare_invite_id")?.trim() || undefined,
            entrypoint: params.get("entrypoint")?.trim() || undefined,
            scaleCode,
            anonId,
            locale,
            consent: { accepted: true, version: consent.version, locale },
            meta: { test_slug: slug, entry_surface: "test_detail", target_action: "start_test", ...source },
          });
          if (attempt.attempt_id) finishSeoEntry(location.pathname);
          const store = draft(anonId);
          if (active.current && attempt.attempt_id && getOrCreateAnonId() === anonId && !started(store)) {
            store.setAttemptMeta(attempt.attempt_id, scaleCode, null);
            store.setAnswer(q.id, value);
            store.jump(1, 60);
          }
        }
      }
    } catch {
      /* The official take route handles availability and recovery. */
    } finally {
      if (active.current) router.push(href);
    }
  }
  return (
    <section
      className={base.practice + " " + shared.rating}
      data-simplified-inline=""
      id="choose-version"
      aria-label={ui.trial}
    >
      {resume ? (
        <div data-holland-resume="">
          <FlagshipPrimaryLink cta={{ ...cta, testId: "eq-resume", label: ui.resume }} />
        </div>
      ) : (
        <div data-holland-inline-question="1" aria-busy={busy}>
          <header data-holland-inline-progress="">
            <QuizTakeProgress progressText={ui.progress} percent={0} />
          </header>
          <h3 id="eq-first" className="my-3 text-xl">
            {first.question}
          </h3>
          <p data-holland-inline-instruction="">{ui.hint}</p>
          <V2LikertScale
            appearance="cards"
            positiveEnd="last"
            questionId="1"
            labelledBy="eq-first"
            options={options}
            value={value}
            onChange={choose}
            disabled={busy}
          />
          {value && (
            <div className="mt-4 text-center">
              <p>{first.consent}</p>
              <button className={base.primary} type="button" disabled={busy} onClick={proceed}>
                {busy ? ui.busy : ui.next}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
