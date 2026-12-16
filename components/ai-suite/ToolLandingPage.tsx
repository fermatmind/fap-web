"use client";
import { Guide, Comparison } from "./Guide";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import { LandingHero, Demo } from "./Landing";
import React from "react";
import {
  AI_SUITE_REGISTRY,
  buildToolPath,
  isVisionToolSlug,
} from "../../lib/ai-suite/registry/tools";
import { JobAssessment } from "./JobAssessment";
import type { ToolPageProps } from "./types";
import { VisionLabShell } from "./VisionLabShell";

export function ToolLandingPage({
  locale,
  pseudoRtl = false,
  toolPack,
  sharedPack,
  guide,
  directory,
  allToolTitles,
}: ToolPageProps) {
  const entry = AI_SUITE_REGISTRY[toolPack.slug];
  const isRtl = locale === "pseudo-xx" && pseudoRtl;

  const [busy, setBusy] = React.useState(false);
  const [focusJob, setFocusJob] = React.useState(false);
  const job = entry.kind === "career-quiz";
  const u = sharedPack.suite;
  const start = () => {
    if (job) {
      setFocusJob(true);
      return;
    }
    document
      .querySelector<HTMLInputElement>('[data-testid="file-input-gallery"]')
      ?.click();
  };
  const extras = guide
    ? {
        guide,
        slug: toolPack.slug,
        locale,
        names: sharedPack.colorUi.seasons12,
      }
    : null;
  const faqs = guide
    ? guide.page.faq.map(([q, a], i) => ({ id: String(i), q, a }))
    : toolPack.faqs;
  const cards = guide
    ? guide.page.summaryCards.map(([label, value]) => ({ label, value }))
    : toolPack.samplePreview.highlights;
  const ids = guide
    ? ["benefits", "try", "read", "method", "compare", "faq"]
    : ["benefits", "try", "method", "compare", "faq"];
  const nav = (
    <nav>
      {(guide?.shared.nav ?? u.links)
        .split(" / ")
        .map((x: string, i: number) => (
          <a key={i} href={"#" + ids[i]}>
            {x}
          </a>
        ))}
    </nav>
  );
  return (
    <div
      className="fm-page ai4"
      dir={isRtl ? "rtl" : "ltr"}
      data-locale={locale}
      data-slug={toolPack.slug}
    >
      <div className="fm-main" role={focusJob && !busy ? undefined : "main"}>
        {!busy && !focusJob ? (
          <LandingHero tool={toolPack} shared={sharedPack} start={start} />
        ) : (
          busy && <h1 className="fm-sr-only">{toolPack.hero.h1}</h1>
        )}
        {/* Interactive Workspace */}
        <div id="interactive-tool" className="fm-tool-mount">
          {isVisionToolSlug(toolPack.slug) ? (
            <VisionLabShell
              onStage={setBusy}
              slug={toolPack.slug}
              locale={locale}
              isRtl={isRtl}
              toolPack={toolPack}
              sharedPack={sharedPack}
            />
          ) : (
            <JobAssessment
              directory={directory}
              onStage={setBusy}
              focused={focusJob}
              onFocus={setFocusJob}
              locale={locale}
              isRtl={isRtl}
              sharedPack={sharedPack}
            />
          )}
        </div>

        {!busy && !focusJob && (
          <>
            <div className="ai-jump">
              {nav}
              <details>
                <summary>{u.nav}</summary>
                {nav}
              </details>
            </div>
            <section
              id="benefits"
              className="fm-section"
              data-testid="section-sample-preview"
            >
              <h2>{toolPack.samplePreview.heading}</h2>
              <p className="fm-muted-sm">
                {guide?.page.summary ?? toolPack.samplePreview.caption}
              </p>
              <div className="fm-sample-cards">
                {cards.map((item, idx) => (
                  <div key={idx} className="fm-sample-stat">
                    <div className="fm-muted-xs">{item.label}</div>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </section>

            <Demo tool={toolPack} shared={sharedPack} />
            {extras ? (
              <Guide {...extras} />
            ) : (
              <section
                id="method"
                className="fm-section"
                data-testid="section-methodology"
              >
                <h2>{toolPack.methodology.heading}</h2>
                <p className="fm-body-text">{toolPack.methodology.summary}</p>
                <div className="fm-steps-grid">
                  {toolPack.methodology.steps.map((step, idx) => (
                    <div key={idx} className="fm-step-card">
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="fm-limitations-box">
                  <h3>{toolPack.methodology.limitationsHeading}</h3>
                  <ul className="fm-bullet-list">
                    {toolPack.methodology.limitations.map((lim, idx) => (
                      <li key={idx}>{lim}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </>
        )}
        {extras && !busy && !focusJob ? (
          <Comparison {...extras} />
        ) : (
          !job &&
          (!focusJob || busy) && (
            <section
              className="fm-section"
              id="compare"
              data-testid="section-related"
            >
              <h2>{toolPack.relatedHeading}</h2>
              <p className="fm-muted-sm" data-testid="related-reselect-note">
                {toolPack.relatedNote}
              </p>
              <div className="fm-related-grid">
                {entry.relatedSlugs.map((relSlug) => (
                  <a
                    key={relSlug}
                    href={buildToolPath(locale, relSlug)}
                    className="fm-related-card"
                    data-testid={`related-link-${relSlug}`}
                  >
                    <strong>{allToolTitles[relSlug] || relSlug}</strong>
                    <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            </section>
          )
        )}
        {!busy && !focusJob && (
          <>
            {/* SSR-Readable FAQ */}
            <section
              id="faq"
              className={iq.page + " fm-section"}
              data-testid="section-faq"
            >
              <div className={iq.heading}>
                <h2>{toolPack.faqHeading}</h2>
              </div>
              <div className={iq.iqQuestions}>
                {faqs.map((faq, i) => (
                  <details key={faq.id} open={i < 3}>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {guide && (
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: faqs.map(({ q, a }) => ({
                      "@type": "Question",
                      name: q,
                      acceptedAnswer: { "@type": "Answer", text: a },
                    })),
                  }).replace(/</g, "\\u003c"),
                }}
              />
            )}
            {job && (
              <aside className="j7-source">
                <a href="https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure">
                  {sharedPack.jobUi.v2.source} ↗
                </a>
                <p>{sharedPack.jobUi.v2.ref}</p>
              </aside>
            )}
            <div className="ai-end">
              <h2>{toolPack.hero.h1}</h2>
              <button className="ai-go" onClick={start}>
                {toolPack.hero.primaryCta} →
              </button>
              <p>{job ? u.jt : u.trust}</p>
            </div>
            {guide && (
              <section className="r5-notes">
                <div>
                  <h2>{guide.shared.detail}</h2>
                  <p>{guide.page.notes}</p>
                  <p>{job ? guide.shared.jobPrivacy : guide.shared.privacy}</p>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
