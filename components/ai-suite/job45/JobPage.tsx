import directory from "@/content/ai-suite/job-index.json";
import { packs } from "../packs";
import { JobAssessment } from "../JobAssessment";
import type { Language } from "./i18n";

export function JobPage({ locale }: { locale: Language }) {
  const pack = packs[locale]["will-ai-replace-my-job"];
  const method = pack.methodology;
  return (
    <main className="fm-page ai4" data-locale={locale} data-slug={pack.slug}>
      <div className="fm-main">
        <div id="interactive-tool" className="fm-tool-mount">
          <JobAssessment locale={locale} directory={directory}>
            <section className="j45-sheet">
              <h2>{method.heading}</h2>
              <p>{method.summary}</p>
              {method.steps.map((step) => (
                <p key={step.title}>
                  <b>{step.title}</b> {step.detail}
                </p>
              ))}
              <h2>{pack.faqHeading}</h2>
              {pack.faqs.map((item) => (
                <details key={item.id}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
              <a
                href={
                  "/" + locale + "/tests/career-planning-and-work-style-test"
                }
              >
                {pack.relatedHeading} {pack.relatedNote} ↗
              </a>
            </section>
          </JobAssessment>
        </div>
      </div>
    </main>
  );
}
