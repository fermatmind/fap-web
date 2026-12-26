import {closingGuide,relatedLink} from "./ClosingGuide";
import finish from "./closing.module.css";
import type {ReactNode} from "react";
import {Check} from "lucide-react";
import iq from "../trio/iq-an-landing.module.css";
import {catalog,iqLayout,counts,landingCopy,type LandingProduct,type Language} from "./catalog";
import labels from "@/content/tests/iq-master/layout.zh.json";
import s from "./master.module.css";

import type { FlagshipHeroCopy } from "@/content/tests/flagship/schema";

type Props = {
 headline?: FlagshipHeroCopy<readonly string[]>;
 finishGuide?:{intro:string;links:readonly [string,string][]};
 readingOnly?:boolean; trust?:readonly string[]; active?:boolean; product:LandingProduct; locale:Language; hero?:ReactNode; actions?:ReactNode; sample?:ReactNode;
 start?:ReactNode; nav:readonly {id:string;label:string}[];
 children:ReactNode; faq:readonly {q:string;a:string;id?:string;links?:ReactNode}[];
 end:ReactNode; sticky?:ReactNode; closing?:{title:string;subtitle:string}; closingId?:string;
 headerAttrs?:Record<`data-${string}`,true|string>; home?:string; headerId?:string; faqId?:string; faqTitle?:string; faqIntro?:string; faqLead?:ReactNode; after?:ReactNode;
};
export function MasterSection({className,headingAlias,id,question,title,lead,leadId,tone,children,slot,position,testId}:{
 headingAlias?:string; className?:string; id:string; question?:string; title:string; lead?:string; leadId?:string; tone?:"warm"|"dark"; children:ReactNode;
 slot?:string; position?:number; testId?:string;
}){
 return <section id={id} className={className ? iq.section+" "+className : iq.section} data-tone={tone} data-assessment-slot={slot}
   data-reading-order={position} data-testid={testId} aria-labelledby={id+"-heading"}>
   <div className={iq.wrap}>
    <div id={headingAlias} className={iq.heading}>{question&&<span>{question}</span>}<h2 id={id+"-heading"}>{title}</h2>{lead&&<p id={leadId}>{lead}</p>}</div>
    {children}
   </div>
 </section>;
}

export function MasterQuestions({items,initiallyOpen=2,anchor}:{anchor?:string;items:Props["faq"]; initiallyOpen?:number}){
 return <div id={anchor} className={iq.iqQuestions}>{items.map((f,i)=>
  <details key={f.id??f.q} id={f.id} open={i<initiallyOpen}>
   <summary>{f.q}</summary><p>{f.a}</p>{f.links}
  </details>)}</div>;
}

export function MasterFinish({id,title,subtitle,action,facts,className,showArt=true}:{
 id?:string; title:string; subtitle:string; action:ReactNode; facts:readonly string[]; className?:string; showArt?:boolean;
}){
 return <div className={[iq.iqFinish,className].filter(Boolean).join(" ")} id={id}>
  {showArt&&<svg aria-hidden="true" viewBox="0 0 1200 420" preserveAspectRatio="none" fill="none">
            {Array.from({ length: 22 }, (_, i) => (
              <path key={i} d={`M-20 ${130+i*12} C210 ${130-i*6} 205 ${440+i*5} 560 450 S960 ${80+i*17} 1220 ${135+i*12}`}
                stroke="currentColor" strokeOpacity={0.42-i*.011} />
            ))}
          </svg>}
  <h3>{title}</h3><p>{subtitle}</p>{action}
  <ul>{facts.map(f=><li key={f}><Check size={16} aria-hidden/>{f}</li>)}</ul>
 </div>;
}

function itemCount(product: LandingProduct, locale: Language) {
 if (product === "archetypes") return 48;
 if (product === "job") return locale === "zh" ? labels.job.maximum : 12;
 return counts[product];
}

function emphasize(text:string,word:string|undefined,tag:"em"|"strong"){
 if(!word || !text.includes(word))return text;
 const start=text.indexOf(word), Tag=tag;
 const before=text.slice(0,start), after=text.slice(start+word.length);
 // Keep boundary spaces as individual text nodes for the approved mobile heading.
 if(before.endsWith(" ") && after.startsWith(" ")){
   return <>{before.slice(0,-1)} <Tag>{word}</Tag> {after.slice(1)}</>;
 }
 return <>{before}<Tag>{word}</Tag>{after}</>;
}

export function CoreMasterOpening({localized=false,readingOnly,hero,headline,product,locale,actions,sample,start,nav,headerAttrs,home,headerId}: {localized?:boolean} & Pick<Props,"readingOnly"|"hero"|"headline"|"product"|"locale"|"actions"|"sample"|"start"|"nav"|"headerAttrs"|"home"|"headerId">){
 const shared=product!=="mbti" && (locale==="zh" || localized);
 const isIq=product==="iq";
 const layout=iqLayout[locale];
 const {ui}=catalog[locale];
 function defaultHero() {
  const copy=landingCopy(locale,product);

  const facts=headline?.trustBadges??(isIq?layout.iqTrust:copy.trust??[itemCount(product,locale)+" "+ui.items,ui.free,ui.anonymous]);
  return <header {...headerAttrs} data-iq-opening={shared||isIq||undefined} id={headerId} className={iq.hero+" "+s.hero} data-testid="entry-hero">
    <div className={iq.wrap}>
     <nav aria-label={ui.crumb}><a href={home || (locale === 'zh' ? '/' : '/' + locale)}>{ui.home}</a><span>/</span><a href={'/'+locale+'/tests'}>{ui.tests}</a><span>/</span><span aria-current="page">{headline?.title??(isIq?layout.iqCrumb:copy.title)}</span></nav>
     <div className={iq.heroGrid} data-heading-layout={headline?"subtitle":undefined}>
      <div>
       {headline ? <h1 className={s.title} data-testid="entry-h1">
        {headline.title}
        {headline.titleSuffix && <span>{headline.titleSuffix.prefix}{headline.titleSuffix.text}</span>}
        {localized && locale==="en" && " "}<span className={s.subtitle}>{headline.subtitle}</span>
       </h1> : <h1 className={iq.iqHeadline} data-testid="entry-h1">{copy.title}{isIq && locale==="en" && " "}<span>{(shared||isIq)?emphasize(copy.question,labels.focus[product],"em"):<em>{copy.question}</em>}</span></h1>}
       <p className={iq.heroIntro}>{headline?.intro??(isIq?emphasize(copy.intro,layout.iqFocus,"strong"):copy.intro)}</p>
       <div className={iq.iqActions+" "+s.actions}>{actions}</div>
       <div className={iq.trust}>{facts.map(f=><span key={f}><Check size={15} aria-hidden/>{f}</span>)}</div>
      </div>
      <aside data-assessment-chart="report" className={isIq?iq.reportReference:iq.reportReference+" "+s.sample} id={["archetypes","big5","eq","disc","enneagram"].includes(product)?undefined:"scored-report-example"} aria-label={isIq?layout.iqPreview:ui.sample}>{sample}</aside>
     </div>
    </div>
   </header>;
 }
 return <>
  {readingOnly ? null : hero ?? defaultHero()}
  {start}
  <nav className={iq.toc+" "+s.toc} aria-label={ui.toc} data-assessment-slot-nav data-iq-opening={shared||isIq||undefined}>
   <strong>{ui.toc} <span>{nav.length}{shared||isIq?layout.chapterSuffix:null}</span></strong>
   <ol>{nav.map(n=><li key={n.id}><a href={'#'+n.id}>{n.label}</a></li>)}</ol>
  </nav>
 </>;
}

export function CoreMasterShell({trust,readingOnly,active,hero,headline,product,locale,actions,sample,start,nav,children,faq,end,sticky,finishGuide,closing,closingId,headerAttrs,home,headerId,faqId="faq",faqTitle,faqIntro,faqLead,after}:Props){
 const {ui}=catalog[locale],copy=landingCopy(locale,product);
 const facts=trust??copy.trust??[itemCount(product,locale)+" "+ui.items,ui.free,ui.anonymous];
 const jobEntry=product==="job" && readingOnly && locale!=="zh";
 const shared=(locale==="zh"&&product!=="mbti") || jobEntry;
 const original=closingGuide(product);
 const guide=shared && locale==="zh"?original:jobEntry&&original&&finishGuide?{...original,...finishGuide}:undefined;
 return <div className={active?undefined:iq.page+" "+(shared?s.shared:s.root)} data-iq-an-preview={shared&&!active?locale:undefined} data-iq-master={active?undefined:product} data-language={locale}>
  {active?start:<>
  <CoreMasterOpening localized={jobEntry} {...{readingOnly,hero,headline,product,locale,actions,sample,start,nav,headerAttrs,home,headerId}}/>
  <div data-master-slot="reading">{children}</div>
  <MasterSection headingAlias={guide?.alias} className={guide?finish.closing+" "+guide.theme:undefined} slot={String(nav.length).padStart(2,"0")} id={faqId} testId="section-faq"
    question={guide?.intro??faqIntro} title={faqTitle||ui.faq}>
    {!guide&&faqLead}
    <MasterQuestions anchor={guide?.questionsAlias} items={guide?faq.map((item,i)=>({...item,links:relatedLink(guide.links[i])})):faq} initiallyOpen={shared?undefined:3}/>
    {!guide&&after}
    <MasterFinish showArt={shared} className={s.end} id={closingId} title={closing?.title||copy.question}
      subtitle={closing?.subtitle||copy.intro} action={end} facts={facts}/>
  </MasterSection>
  {sticky}</>}
 </div>
}
