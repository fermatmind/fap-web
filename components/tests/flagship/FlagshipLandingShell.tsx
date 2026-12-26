import { chinese } from "@/content/iq-master/entries/chinese";
import type { Guide } from "@/content/iq-master/entries/schema";
import {ArrowRight} from "lucide-react";
import heroLabels from "@/content/tests/iq-master/hero.zh.json";
import {counts} from "../master/catalog";
import { editionOrder } from "@/content/iq-master/entries/order";
import {ChineseChapters,readingPlan} from "../master/ChineseChapters";
import master from "../master/master.module.css";
import {closingGuide,relatedLink} from "../master/ClosingGuide";
import finish from "../master/closing.module.css";
import {CoreMasterOpening,MasterSection,CoreMasterShell,MasterQuestions,MasterFinish} from "../master/CoreMasterShell";
import {FlagshipPrimaryLink} from "./FlagshipHero";
import editorial from "../assessment-editorial-slots.module.css";
// Load the original base layers before the flagship overrides.
import "../career94-rebuild.module.css";
import iq from "../trio/iq-an-landing.module.css";
import "../holland-landing.module.css";
import styles from "../holland-flagship.module.css";
import type { ReactNode } from "react";
import type {
  ChapterHeading, FlagshipClosingCopy, FlagshipFaq, FlagshipHeroCopy, FlagshipPrimaryCta, Thirteen,
} from "@/content/tests/flagship/schema";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { FlagshipHero } from "./FlagshipHero";
import { FlagshipStickyBar } from "./FlagshipStickyBar";
import { FlagshipToc } from "./FlagshipToc";
import type { publishedLanding } from "@/lib/i18n/editions";
import { FlagshipFaqSchema, FlagshipFaqSection } from "./FlagshipFaqSection";
import { FlagshipClosingCta } from "./FlagshipClosingCta";

export type FlagshipLandingConfiguration = {
  locale: DisplayLocale;
  brand: string;
  root?: "main" | "div";
  className?: string;
  attributes?: Record<`data-${string}`, true | string>;
  headContent?: ReactNode;
  hero: FlagshipHeroCopy<readonly string[]>;
  heroPreview: ReactNode;
  heroOptions?: Pick<Parameters<typeof FlagshipHero>[0], "headerAttributes" | "prefetchBreadcrumb">;
  primaryCta: FlagshipPrimaryCta;
  afterHero?: ReactNode;
  firstQuestion?: ReactNode;
  toc: string;
  sections: string;
  chapters: Thirteen<ChapterHeading>;
  localized?: {
    labels: Readonly<Record<string,string>>;
    finish?: Guide;
    sections: (body: Record<string,ReactNode>) => Record<string,Pick<ChapterHeading,"title"|"question"|"tone"> & {body:ReactNode;className?:string;lead?:string;leadId?:string}>;
  };
  renderChapters: (closing: ReactNode) => Record<string, ReactNode>;
  faq: FlagshipFaq;
  faqAnchorPrefix?: string;
  closing: FlagshipClosingCopy;
  closingId?: string;
  closingCtaTestId?: string;
};

export function defineFlagshipLanding<Props>(configure: (props: Props) => FlagshipLandingConfiguration) {
  return function RegisteredFlagshipLanding(props: Props) {
    return <FlagshipLandingShell configuration={configure(props)} />;
  };
}

export function FlagshipLandingShell({ configuration }: { configuration: FlagshipLandingConfiguration }) {
  const c = configuration;
  const Root = c.root ?? "main";
  const profile=c.attributes?.["data-profile-landing"];
  const product=c.attributes?.["data-career94-landing"]?"career":c.attributes?.["data-holland-flagship"]?"holland":
    c.attributes?.["data-big5-flagship"]?"big5":c.attributes?.["data-eq-flagship"]?"eq":
    profile==="archetypes"&&(c.locale==="zh"||c.localized)?"archetypes":
    profile==="disc"||profile==="enneagram"||profile==="cognitive"?profile:null;
  if(product && c.locale==="zh"){
    const body=c.renderChapters(null), last=c.chapters[12], action=c.primaryCta;
    const plan=readingPlan(product,c.chapters,body);
    const shortTitles: Readonly<Record<string, string>> = chinese[product].navigation;
    // Keep the Chinese opening limited to a title, summary, two actions and trust facts.
    const count = product === "archetypes" ? 48 : counts[product];
    const [access, duration] = heroLabels.facts[product];
    const secondary = c.hero.secondaryCta;
    const headline: FlagshipHeroCopy = {
      ...c.hero,
      eyebrow: null,
      subtitlePlacement: "inside",
      primaryLabel: heroLabels.start.replace("{count}", String(count)),
      secondaryCta: secondary.href.includes("/reports/samples/")
        ? {...secondary, label:heroLabels.sample}
        : secondary,
      trustBadges: [access, duration, heroLabels.anonymous],
    };
    return <Root className={iq.page+" "+styles.page+" "+(c.className??"")} {...c.attributes} data-landing-locale={c.locale}>
      {c.headContent}
      <CoreMasterShell product={product} locale={c.locale}
       {...(product === "holland" ? {
         headline, headerAttrs:c.heroOptions?.headerAttributes, home:c.hero.breadcrumb.home.href, headerId:c.heroOptions?.headerAttributes?.id,
         actions:<><FlagshipPrimaryLink className={iq.cta} cta={headline.primaryLabel?{...action,label:headline.primaryLabel}:action}/>
           <a href={headline.secondaryCta.href}>{headline.secondaryCta.label}<ArrowRight size={17} aria-hidden/></a></>,
         sample:c.heroPreview
       } : {
         hero:<FlagshipHero copy={headline} brand={c.brand} primaryCta={{...action,switchLink:undefined}} preview={c.heroPreview}
           {...c.heroOptions} headerAttributes={{...c.heroOptions?.headerAttributes,"data-master-hero":product,"data-testid":"entry-hero"}}/>
       })}
       start={<>{c.afterHero}{c.firstQuestion}</>}
       nav={[...plan,last].map(n=>({id:n.id,label:shortTitles[n.id] ?? n.title}))}
       faqTitle={last.title} faqIntro={last.question} faqId={last.id}
       faq={c.faq.map((f,i)=>({q:f.question,a:f.answer,id:c.faqAnchorPrefix?c.faqAnchorPrefix+"-"+(i+1):undefined}))}
       faqLead={product==="archetypes"?body[last.id]:null} after={product==="archetypes"?null:body[last.id]} closing={c.closing} closingId={c.closingId}
       end={<FlagshipPrimaryLink cta={{...action,testId:c.closingCtaTestId}}/>}
       sticky={action.href&&<FlagshipStickyBar href={action.href} label={action.label} name={c.brand} eventProperties={action.eventProperties}/>}>
       <div className={editorial.editorial} data-assessment-editorial-slots>
        <ChineseChapters plan={plan}/>
       </div>
      </CoreMasterShell>
    </Root>;
  }
  const closing = <>
    <FlagshipFaqSection faq={c.faq} initiallyOpen={3} anchorPrefix={c.faqAnchorPrefix} />
    <FlagshipClosingCta {...c.closing} id={c.closingId}
      primaryCta={{ ...c.primaryCta, testId: c.closingCtaTestId }} />
  </>;
  if (product && c.localized && (c.locale==="zh-TW" || c.locale==="en")) {
    const {labels,sections,finish:ending}=c.localized;
    const guide=ending && closingGuide(product);
    const body=c.renderChapters(closing);
    const adapted=sections(body);
    const plan=[...editionOrder(product, ending),c.chapters[12].id].map((id,index)=>{
      if(index===14 && ending && guide){
        if(ending.links.length!==c.faq.length)throw new Error("Missing FAQ links for "+product);
        return {id,slot:"15",title:c.chapters[12].title,question:ending.intro,className:finish.closing+" "+guide.theme,
          tone:undefined,lead:undefined,leadId:undefined,body:<>
            <MasterQuestions anchor={guide.questionsAlias} items={c.faq.map((f,i)=>({
              q:f.question,a:f.answer,id:c.faqAnchorPrefix?c.faqAnchorPrefix+"-"+(ending.anchorOrder?.[i]??i+1):undefined,
              links:relatedLink(ending.links[i])
            }))}/>
            <MasterFinish className={master.end} id={c.closingId} title={c.closing.title} subtitle={c.closing.subtitle}
              action={<FlagshipPrimaryLink cta={{...c.primaryCta,testId:c.closingCtaTestId}}/>} facts={c.closing.trustBadges}/>
          </>};
      }
      const previous=c.chapters.find(slot=>slot.id===id);
      const section=adapted[id] ?? (previous && {...previous,body:body[id]});
      if (!section?.body || !labels[id]) throw new Error("Incomplete localized chapter: "+id);
      const question=section.question.replace(/^\d{2}\s*\/\s*/,"");
      return {...section,className:adapted[id]?.className,lead:adapted[id]?.lead,leadId:adapted[id]?.leadId,question,id,slot:index===14?"15":previous?.number??id};
    });
    return <Root className={[iq.page,styles.page,c.className].filter(Boolean).join(" ")} {...c.attributes} data-landing-locale={c.locale}>
      {c.headContent}
      <div className={iq.page+" "+master.shared} data-iq-an-preview={c.locale} data-iq-master={product} data-language={c.locale}>
        <CoreMasterOpening localized product={product} locale={c.locale}
          {...(product==="holland" ? {
            headline:c.hero,home:c.hero.breadcrumb.home.href,sample:c.heroPreview,
            actions:<><FlagshipPrimaryLink cta={c.primaryCta} className={iq.cta}/>
              <a href={c.hero.secondaryCta.href}>{c.hero.secondaryCta.label}<ArrowRight size={17} aria-hidden/></a></>,
          } : {hero:<FlagshipHero headingSeparator={c.locale==="en" ? " " : undefined} copy={c.hero} brand={c.brand} primaryCta={{...c.primaryCta,switchLink:undefined}}
            preview={c.heroPreview} {...c.heroOptions}
            headerAttributes={{...c.heroOptions?.headerAttributes,"data-master-hero":product,"data-testid":"entry-hero"}}/>})}
          start={<>{c.afterHero}{c.firstQuestion}</>}
          nav={plan.map(({id})=>({id,label:labels[id]}))}/>
        <div data-master-slot="reading">
          <div className={editorial.editorial} data-assessment-editorial-slots>
            {plan.map(({id,slot,question,title,tone,body,className,lead,leadId},i)=>
              <MasterSection headingAlias={i===14?guide?.alias:undefined} lead={lead} leadId={leadId} className={className} key={id} id={id} slot={slot} question={question} title={title} tone={tone} position={i+1}>{body}</MasterSection>)}
          </div>
        </div>
        {c.primaryCta.href && <FlagshipStickyBar href={c.primaryCta.href} name={c.brand} label={c.primaryCta.label}
          eventProperties={c.primaryCta.eventProperties}/>}
      </div>
    </Root>;
  }
  return <FlagshipBody configuration={c} closing={closing} />;
}

type BodyConfiguration = Omit<FlagshipLandingConfiguration,"locale"|"chapters"> & {
  locale:string; chapters:readonly ChapterHeading[];
};

function FlagshipBody({configuration:c,closing}:{configuration:BodyConfiguration;closing:ReactNode}) {
  const Root=c.root??"main";
  return <Root className={`${iq.page} ${styles.page}${c.className ? ` ${c.className}` : ""}`}
    {...c.attributes} data-landing-locale={c.locale}>
    {c.headContent}
    <FlagshipHero copy={c.hero} brand={c.brand} primaryCta={c.primaryCta} preview={c.heroPreview}
      {...c.heroOptions} />
    {c.afterHero}
    {c.firstQuestion}
    <FlagshipToc slots={c.chapters} content={c.renderChapters(closing)}
      labels={{ navigation: c.toc, sectionCount: count => `${count} ${c.sections}` }} />
    {c.primaryCta.href && <FlagshipStickyBar href={c.primaryCta.href} name={c.brand} label={c.primaryCta.label}
      eventProperties={c.primaryCta.eventProperties} />}
  </Root>;
}

export function EditionLanding({edition}:{edition:NonNullable<ReturnType<typeof publishedLanding>>}) {
  const {copy,locale,actions,header}=edition;
  const home={label:header.home,href:"/"+locale};
  const primaryCta:FlagshipPrimaryCta={href:actions[0]?.href??null,label:actions[0]?.label??copy.unavailable,
    switchLink:actions[1],unavailableLabel:copy.unavailable,prefetch:false,eventProperties:{}};
  const chapters=[...copy.sections,{id:"faq",title:copy.faqLabel}].map(({id,title},i)=>({
    id,title,question:"",number:String(i+1).padStart(2,"0")
  }));
  const closing={title:copy.h1,subtitle:copy.subtitle,trustBadges:copy.trust};
  return <FlagshipBody configuration={{
    locale,brand:header.brand,primaryCta,chapters,closing,faq:copy.faq,
    toc:copy.toc,sections:copy.sectionLabel,heroPreview:null,
    headContent:<FlagshipFaqSchema faq={copy.faq} id="assessment-faq"/>,
    hero:{breadcrumb:{home,tests:{href:"#"+chapters[0].id,label:copy.toc},label:header.home},
      eyebrow:null,title:copy.h1,subtitle:copy.subtitle,subtitlePlacement:"outside",intro:copy.intro,
      secondaryCta:{href:"#faq",label:copy.faqLabel},trustBadges:copy.trust},
    renderChapters:faq=>({...Object.fromEntries(copy.sections.map(row=>[row.id,<p key={row.id}>{row.body}</p>])),faq})
  }} closing={<><FlagshipFaqSection faq={copy.faq} initiallyOpen={3}/>
    <FlagshipClosingCta {...closing} primaryCta={primaryCta}/></>}/>;
}
