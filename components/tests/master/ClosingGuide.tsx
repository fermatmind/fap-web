import { chinese } from "@/content/tests/iq-master/entries/chinese";
import { guides } from "@/content/tests/iq-master/entries/guides.zh";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import css from "./closing.module.css";

type Entry={questionsAlias?:string;alias?:string;intro:string;theme:string;links:readonly [string,string][]};
const entries:Partial<Record<string,Entry>>={
 job:{...guides.job,theme:css.job},
 archetypes:{...chinese.archetypes.guide,theme:css.archetypes,alias:"assessment-faq",questionsAlias:"trio-faq-heading"},
 disc:{...chinese.disc.guide,theme:css.disc},
 eq:{...chinese.eq.guide,theme:css.eq,alias:"trio-faq-heading"},
 enneagram:{...chinese.enneagram.guide,theme:css.enneagram,alias:"trio-faq-heading"},
 big5:{...chinese.big5.guide,theme:css.big5,alias:"trio-faq-heading"},
 cognitive:{...chinese.cognitive.guide,theme:css.cognitive},
 holland:{...chinese.holland.guide,theme:css.holland},
 career:{...chinese.career.guide,theme:css.career},
};
export function closingGuide(product:string){return entries[product]}
export function relatedLink([label,href]:[string,string]){
 const text=<>{label}<ArrowRight size={16} aria-hidden/></>;
 return href.startsWith("#")?<a href={href}>{text}</a>:<Link href={href} prefetch={false}>{text}</Link>;
}
