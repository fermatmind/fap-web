import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { editions } from "@/content/tests/flagship/big5";
import { copy, type Big5Locale } from "@/content/tests/flagship/big5/copy";
import base from "../holland-flagship.module.css";
import styles from "./big5.module.css";

export function Big5Measurement({ locale = "zh" }: { locale?: Big5Locale }) {
  const { measurementLeads, more, slots, modelDiagram: diagram } = editions[locale];
  const data = slots[4];
  const method = more[4][0];
  const groups = slots[3].groups;
  const facets = groups.find(group => group.title.startsWith("E "))!.rows;
  const [trait, facet, items] = data.levels;

  return <div className={base.zhEditorialBody + " " + styles.measurement} data-measurement-hierarchy="">
    <p><strong>{diagram.lead}</strong> {measurementLeads[4]} <a className={base.zhInlineLink} href="#why-choose">{slots[2].question}</a></p>
    <h3>{data.structure}</h3>
    <p>{trait.text}</p>
    <aside className={base.zhEditorialCallout}>
      <h4><Info size={19} aria-hidden/>{facet.title}</h4>
      <p>{facet.text}</p>
      <a className={base.zhInlineLink} href="#trio-exploration">{copy[locale].compareAllFacets}</a>
    </aside>
    <h3>{diagram.title}</h3>
    <p><strong>{trait.title}{copy[locale].period}</strong> {items.text}</p>
    <figure className={styles.modelMap} aria-labelledby="big5-map-caption">
      <ol>
        <li>
          <h4>{diagram.traits}</h4>
          {groups.map(group => <span key={group.href} data-selected={group.title.startsWith("E ")}>{group.title}</span>)}
        </li>
        <li>
          <h4>{diagram.facets}</h4>
          {facets.map(row => <span key={row.id} data-selected={row.id === "E2" || row.id === "E5"}>{row.label}</span>)}
        </li>
        <li>
          <h4>{diagram.items}</h4>
          <small>{diagram.examples}</small>
          {facets.filter(row => row.id === "E2" || row.id === "E5").map(row =>
            <div key={row.id}><b>{row.label}</b>{row.id === "E2" ? diagram.company : diagram.adventure}</div>
          )}
        </li>
      </ol>
      <figcaption id="big5-map-caption">{diagram.caption}</figcaption>
    </figure>
    <h3>{data.scope}</h3>
    <div className={base.pool} data-method-sources="">
      <div><h4>{data.framework.title}</h4><p>{data.framework.text}</p>
        <a href={data.framework.source.href}>{data.framework.source.label}</a></div>
      <div><h4>{data.implementation.title}</h4><p>{data.implementation.text}</p>
        <a href={method.href}>{method.label}<ArrowUpRight size={15} aria-hidden/></a></div>
    </div>
    <h4>{data.reference.title}</h4>
    <p>{data.reference.text} <a className={base.zhInlineLink} href="#big5-standardization">{copy[locale].howDoWeAssessMeasurement}</a></p>
    <a className={base.zhInlineLink} href="#trio-insight">{diagram.next} <ArrowRight size={16} aria-hidden/></a>
  </div>;
}
