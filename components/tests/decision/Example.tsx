import { catalog } from "../master/catalog";
import s from "./example.module.css";

function lang(l:string){return l==="en"||l==="zh-TW"?l:"zh"}
export function CareerTrial({href}:{href:string}){
 const l=lang(href.split("/")[1]),ui=catalog[l].ui;
 return <aside className={s.trial}>
  <strong>{ui.trialTitle}</strong>
  <p>{ui.trial}</p>
  <a href={`/${l}/tests/will-ai-replace-my-job`}>{ui.careerLink} →</a>
 </aside>
}

export const impactLabel=(href:string)=>catalog[lang(href.split("/")[1])].ui.impact;
