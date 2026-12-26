import { JobPageSchema } from "./JobPageSchema";
import dimensions from "@/components/tests/master/dimensions.module.css";
import type { ReactNode } from "react";
import directory from "@/content/ai-suite/job-index.json";
import { CoreMasterShell, MasterSection } from "@/components/tests/master/CoreMasterShell";
import { packs } from "../packs";
import { Job45 } from "./Job45";
import openingStyle from "@/components/tests/master/opening.module.css";
import layout from "./job-opening.module.css";

const ids = ["benefits","scope","mix","compare","basis","jobs","change","review","method","limits","reason","signals","read","try","faq"] as const;
export type JobNavigation = Record<typeof ids[number],string>;
export type JobSections = Record<Exclude<typeof ids[number],"faq">,ReactNode>;

export function LocalizedJobPage({locale,labels,sections,reportHeading,facts,sampleLabel,closing,ending,benefitsQuestion,scopeHeading,mixHeading,compareHeading,basisHeading,jobsHeading,changeHeading,reviewHeading,methodHeading,limitsHeading,reasonHeading,signalsHeading,readHeading}:{
  locale:"zh-TW"|"en";labels:JobNavigation;sections:JobSections;facts:string[];sampleLabel:string;
  benefitsQuestion:string;
  reportHeading?:{title:string;question:string;lead:string};
  readHeading?:{title:string;question:string;lead:string};
  signalsHeading?:{title:string;question:string;lead:string};
  reasonHeading?:{title:string;question:string;lead:string};
  limitsHeading?:{title:string;question:string;lead:string};
  methodHeading?:{title:string;question:string;lead:string};
  reviewHeading?:{title:string;question:string};
  changeHeading?:{title:string;question:string};
  jobsHeading?:{title:string;question:string};
  basisHeading?:{title:string;question:string;lead:string};
  compareHeading?:{title:string;question:string;lead:string};
  mixHeading?:{title:string;question:string};
  scopeHeading?:{title:string;question:string};
  closing:{title:string;subtitle:string};
  ending:{intro:string;facts:string[];questions:{id:string;q:string;a:string;link:[string,string]}[]};
}){
  const pack=packs[locale]["will-ai-replace-my-job"];
  const faq=ending.questions;
  const schema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(({q,a})=>({
    "@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}
  }))};
  return <main className={`fm-page ai4 ${layout.landing}`} data-locale={locale} data-slug={pack.slug}>
    <JobPageSchema locale={locale} />
    <div className="fm-main"><div id="interactive-tool" className="fm-tool-mount">
      <Job45 locale={locale} directory={directory} opening={{action:pack.hero.primaryCta,intro:pack.hero.subtitle,facts,sampleLabel}}>
        <CoreMasterShell product="job" locale={locale} readingOnly trust={ending.facts}
          finishGuide={{intro:ending.intro,links:ending.questions.map(item=>item.link)}}
          nav={ids.map(id=>({id,label:labels[id]}))} faq={faq} faqTitle={labels.faq}
          closing={closing} end={<a href="#job-find">{pack.hero.primaryCta}</a>}>
          {ids.map((id,i)=>id==="faq"?null:<MasterSection key={id} id={id} position={i+1} slot={String(i+1).padStart(2,"0")} title={id==="try" && reportHeading ? reportHeading.title : id==="read" && readHeading ? readHeading.title : id==="signals" && signalsHeading ? signalsHeading.title : id==="reason" && reasonHeading ? reasonHeading.title : id==="limits" && limitsHeading ? limitsHeading.title : id==="method" && methodHeading ? methodHeading.title : id==="review" && reviewHeading ? reviewHeading.title : id==="change" && changeHeading ? changeHeading.title : id==="jobs" && jobsHeading ? jobsHeading.title : id==="basis" && basisHeading ? basisHeading.title : id==="compare" && compareHeading ? compareHeading.title : id==="mix" && mixHeading ? mixHeading.title : id==="scope" && scopeHeading ? scopeHeading.title : labels[id]}
            lead={id==="try" ? reportHeading?.lead : id==="read" ? readHeading?.lead : id==="signals" ? signalsHeading?.lead : id==="reason" ? reasonHeading?.lead : id==="limits" ? limitsHeading?.lead : id==="method" ? methodHeading?.lead : id==="basis" ? basisHeading?.lead : id==="compare" ? compareHeading?.lead : undefined} tone={(id==="compare" && compareHeading) || (id==="change" && changeHeading) ? "warm" : undefined}
            question={id==="try" ? reportHeading?.question : id==="read" ? readHeading?.question : id==="signals" ? signalsHeading?.question : id==="reason" ? reasonHeading?.question : id==="limits" ? limitsHeading?.question : id==="method" ? methodHeading?.question : id==="review" ? reviewHeading?.question : id==="change" ? changeHeading?.question : id==="jobs" ? jobsHeading?.question : id==="basis" ? basisHeading?.question : id==="compare" ? compareHeading?.question : id==="mix" ? mixHeading?.question : id==="benefits" ? benefitsQuestion : id==="scope" ? scopeHeading?.question : undefined} className={id==="mix" && mixHeading ? dimensions.section : id==="benefits" || (id==="scope" && scopeHeading) ? openingStyle.opening : undefined}>
            {sections[id]}
          </MasterSection>)}
          <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
        </CoreMasterShell>
      </Job45>
    </div></div>
  </main>;
}
