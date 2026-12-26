import { DISPLAY_LOCALES, type ContentLocale } from "@/lib/i18n/locales";
import type opening from "@/content/tests/iq-master/opening.zh.json";
import layout from "../../master/opening.module.css";
import {Value} from "../../master/Opening";
import { ArrowRight, CalendarDays, TriangleAlert } from "lucide-react";
import type { FlagshipBlock, Career94FlagshipContent } from "@/content/tests/flagship/schema";
import { FlagshipTextLink as TextLink } from "../FlagshipHero";
import { DivergingSpectrum, ProfileOverlay, RadarOutline, ReversalChart, ScoreStroke, SegmentedMeter } from "./EditorialSvg";
import { interestProfile } from "@/lib/career/riasecSimilarity";
import occupations from "@/lib/career/interestRelease.json";
import local from "@/components/tests/career94-rebuild.module.css";
import { career94SyntheticInterest, career94SyntheticMethodExample, career94SyntheticProfile } from "@/lib/career/career94SyntheticSample";

function Scores({ scores, labels, tie }: {
  scores: ReturnType<typeof career94SyntheticInterest>["scores"];
  labels: readonly string[];
  tie: readonly string[];
}) {
  const ink = (axis: string, score: number) => tie.includes(axis) ? "amber" as const : score > 50 ? "forest" as const : "mist" as const;
  return <div className={local.reportGraphic}>
    <RadarOutline points={scores.map(({ axis, score }) => ({ axis, value: score, tone: ink(axis, score) }))} />
    <ul className={local.scoreList}>{scores.map(({ axis, score }, index) => <li key={axis} data-letter={axis}>
      <span><i>{axis}</i><span>{labels[index]}</span></span>
      <ScoreStroke value={score} tone={ink(axis, score)} />
      <b>{score}</b>
    </li>)}</ul>
  </div>;
}

function DeepPreview({ preview }: { preview: SampleBlock["deep"] }) {
  const { axes, context } = career94SyntheticProfile();
  return <article className={`${local.card} ${local.optionalCard}`} data-career-deep-preview>
    <h3>{preview.title}</h3>
    <div className={local.deepModules}>
      <div className={local.deepPanel}>
        <h4>{preview.style.title}</h4>
        <ul className={local.miniSpectra}>
          {preview.style.axes.map(({ axis, label, ends }) => {
            const { score } = axes.style[axis];
            return <li key={axis}>
              <p><span>{label}</span><strong>{score}</strong></p>
              <DivergingSpectrum value={score} ticks={false} />
              <div className={local.spectrumEnds}><span>{ends[0]}</span><span>{ends[1]}</span></div>
            </li>;
          })}
        </ul>
      </div>
      <div className={local.deepPanel}>
        <h4>{preview.conditions.title}</h4>
        <ul className={local.conditionMatrix}>
          {preview.conditions.axes.map(({ axis, label }) => {
            const { score } = axes.value[axis];
            return <li key={axis}><p>{label} <strong>{score}</strong></p><SegmentedMeter value={score} ticks={false} /></li>;
          })}
          {context.night_shifts === "cannot" && <li className={local.constraintSignal}>
            <TriangleAlert size={15} aria-hidden="true" />{preview.conditions.constraint}
          </li>}
        </ul>
      </div>
      <div className={local.planPreview}>
        <CalendarDays size={19} aria-hidden="true" />
        <div><h4>{preview.plan.label}</h4><p>{preview.plan.text}</p></div>
      </div>
    </div>
  </article>;
}

type SampleBlock = Extract<FlagshipBlock, { type: "sample" }>;
type CareerBlock = Extract<FlagshipBlock, { type: "spectra" | "conditions" | "formula" }>
  | (Omit<SampleBlock, "deep"> & { deep?: SampleBlock["deep"] });
type CareerCopy = Omit<Career94FlagshipContent, "locale"> & { locale: ContentLocale };

type CareerOverview = Pick<typeof opening.career, "intro" | "points" | "caption" | "source" | "interest" | "free" | "conditions" | "optional" | "conditionText">;

export function Career94Blocks({ block, copy, overview }: { block: CareerBlock; copy: CareerCopy; overview?: CareerOverview }) {
  switch (block.type) {
    case "spectra": {
      const { style } = career94SyntheticProfile().axes;
      return <div data-career-spectra>
        <p className={local.caption}>{block.scale}</p>
        <ul className={local.spectra} data-flagship-dimension-rail="style" tabIndex={0} aria-label={block.scale}>{block.items.map(item => {
          const score = style[item.axis].score;
          return <li key={item.axis} className={local.card}>
            <header><h3>{item.title}</h3><strong><small>{copy.samplePreview.example}</small> {score}</strong></header>
            <DivergingSpectrum value={score} />
            <div className={local.spectrumEnds}><span>{item.ends[0]}</span><span>{item.ends[1]}</span></div>
            <p>{item.text}</p>
          </li>;
        })}</ul>
      </div>;
    }
    case "conditions": {
      const { value } = career94SyntheticProfile().axes;
      return <div data-career-condition-grid>
        <h3 className={local.groupHeading}>{block.title}</h3><p className={local.caption}>{block.caption}</p>
        <ul className={local.grid} data-columns="3" data-flagship-dimension-rail="conditions" tabIndex={0} aria-label={block.title}>{block.items.map(item => {
          const score = value[item.axis].score;
          return <li key={item.axis} className={local.card}>
            <div className={local.conditionHeading}><h3>{item.label}</h3><strong>{score}</strong></div>
            <SegmentedMeter value={score} />
            <p>{item.text}</p>
          </li>;
        })}</ul>
      </div>;
    }
    case "formula": {
      const { answers, mean, score } = career94SyntheticMethodExample();
      const { graphics } = block;
      const reversal = answers.find(answer => answer.reverse && answer.raw !== answer.value);
      const sample = career94SyntheticInterest().scores;
      const normalized = (values: readonly number[]) => {
        const { centered, norm } = interestProfile(values);
        return centered.map(value => norm ? value / norm : 0);
      };
      return <figure className={local.formulaCard} data-career-formula>
        <figcaption className={local.groupHeading}>{block.title}</figcaption>
        <p className={local.formula}>{block.formula}</p>
        <ol className={local.grid} data-columns="4" data-variant="formula">{answers.map(({ id: question, reverse, raw, value }) => <li key={question} className={local.calculationItem}>
          <span>{question.slice(-3)} · {reverse ? block.reverse : block.direct}</span>
          <strong>{reverse ? `6 − ${raw} = ${value}` : `${raw} → ${value}`}</strong>
        </li>)}</ol>
        {graphics && reversal && <div className={local.scoringGraphics} data-career-scoring-graphics>
          <div>
            <ReversalChart raw={reversal.raw} corrected={reversal.value} mean={mean} score={score}
              labels={[graphics.reversal, block.mean, block.unit]} />
          </div>
          <div>
            <strong>{graphics.profileTitle}</strong>
            <ProfileOverlay bottomInset={copy.locale==="zh" ? 0 : 6} axes={sample.map(({ axis }) => axis)}
              series={[normalized(sample.map(({ score }) => score)), normalized(occupations.careers[graphics.compareSlug].interestVector)]}
              labels={graphics.profileLabels} />
            <p>{graphics.profileNote}</p>
          </div>
        </div>}
        <p className={local.formulaResult}>{block.mean} <b>{mean.toFixed(1)}</b><ArrowRight aria-hidden="true" size={19} />{block.unit} <b>{score}</b></p>
      </figure>;
    }
    case "sample": {
      const { scores, code, tie } = career94SyntheticInterest();
      const deep = DISPLAY_LOCALES.some(locale => locale === copy.locale) ? block.deep : undefined;
      if (overview && deep) {
        const { axes, context } = career94SyntheticProfile();
        const entry = overview;
        const conditions = deep.conditions.axes.filter(({ axis }) =>
          axis === "predictable_hours" || axis === "stable_income");
        return <div data-career-result-overview>
        <Value copy={entry}>
          <figure className={layout.careerChoice}>
            <figcaption>{entry.caption}<small>{entry.source}</small></figcaption>
            <h3>{entry.interest}<small>{entry.free}</small></h3>
            <ul>{scores.map(({axis, score}, index) =>
              <li key={axis} data-letter={axis}>
                <span>{axis} · {copy.sampleLabels[index]}</span>
                <span aria-hidden="true"><i style={{width: score + "%"}} /></span><b>{score}</b>
              </li>)}</ul>
            <h3>{entry.conditions}<small>{entry.optional}</small></h3>
            <ul>{conditions.map(({axis,label}) => {
              const {score} = axes.value[axis];
              return <li key={axis}><span>{label}</span>
                <span aria-hidden="true"><i style={{width: score + "%"}} /></span><b>{score}</b>
              </li>;
            })}</ul>
            {context.night_shifts === "cannot" && <strong><TriangleAlert size={16} aria-hidden />{deep.conditions.constraint}</strong>}
            <p>{entry.conditionText}</p>
          </figure>
        </Value>
      </div>;
      }
      return <div data-career-result-overview>
        <p className={local.sampleIdentity}>{copy.samplePreview.example} · {copy.sampleCaption}</p>
        <div className={local.grid} data-columns={deep ? "2" : "1"}>
          <article className={local.card}>
            <h3>{block.free.title}</h3><p><strong>{code} · {tie.join("/")} {copy.samplePreview.tie}</strong></p>
            <Scores scores={scores} labels={copy.sampleLabels} tie={tie} />
            <p>{block.free.text}</p>
            <>
              <strong className={local.candidateLabel}>{block.trials.title}</strong>
              <ul className={local.candidates} data-career-trials>{block.trials.items.map(trial => <li key={trial.title}>
                {trial.link ? <TextLink item={trial.link} /> : <strong>{trial.title}</strong>}
                <span>{trial.text}</span>
              </li>)}</ul>
            </>
          </article>
          {deep && <DeepPreview preview={deep} />}
        </div>
      </div>;
    }
  }
}
