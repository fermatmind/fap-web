import { JobPageSchema } from "./JobPageSchema";
import { job } from "@/content/iq-master/entries/job.zh";
import {JobReading} from "./JobReading";
import {JobPractice} from "./JobPractice";
import {JobScience} from "./JobScience";
import {JobReasons} from "./JobReasons";
import {JobAccuracy} from "./JobAccuracy";
import {JobJourney} from "./JobJourney";
import layout from "./job-opening.module.css";
import heroLabels from "@/content/tests/iq-master/hero.zh.json";
import directory from "@/content/ai-suite/job-index.json";
import { packs } from "../packs";
import { JobChoice } from "./JobChoice";
import { HistoryCases } from "@/components/tests/master/HistoryCases";
import { CoreMasterShell } from "@/components/tests/master/CoreMasterShell";
import { ChineseChapters, jobPlan } from "@/components/tests/master/ChineseChapters";
import { JobBenefits } from "./JobBenefits";
import jobNav from "@/content/tests/iq-master/job-nav.zh.json";
import { Job45 } from "./Job45";

export function JobPage({ locale }: { locale: "zh" }) {
  const slug = "will-ai-replace-my-job";
  const { guide, [slug]: pack } = packs[locale];
  const rows = guide.pages[slug].jobs;
  const columns = guide.shared.jobHead;
  const titles: Record<string,string> = jobNav;
  const plan = jobPlan({
    benefits: <JobBenefits />,
    compare: <JobChoice />,
    jobs: <HistoryCases intro={<>
      <p>AI 能帮教师按知识点出题，也能帮会计师把凭证归类。练习题是否适合班里的学生，两张凭证是否对应同一笔业务，仍要由了解情况的人核对。</p>
      <p>下面是六种岗位的分工示例。点开职业名称可以查日常职责。再选一行，想想你上次做这件事时，哪一步花的时间最长，哪一步出错最难补救。</p>
    </>} title="把岗位示例换成自己的一天" topics={[
      ["先找最费时的一步","写测试用例只花了半小时，复现问题却用了一下午。把两段时间分开记。",["估算工时占比","#mix"]],
      ["确认资料能否使用","整理一份材料前，先确认哪些部分已经公开，哪些只允许在指定环境中处理。",["看复核条件","#review"]],
      ["算上检查成本","生成十道题很快，但每题都要试做一遍。把查错和改题的时间一起算进去。",["理解任务分数","#basis"]],
      ["问清谁能拍板","设计草稿通过了，最后谁来核对印刷样张？出了偏差，谁有权叫停？",["理解评估范围","#scope"]],
      ["区分岗位和任务","两位营销同事，一个负责起草周报，另一个负责分配预算。岗位名称能说明多少？",["看职业研究","#signals"]],
      ["比较前后两次交付","下次做同类工作时，记下起草、核对和返工各用了多久，再决定是否保留这种分工。",["选择复测时机","#change"]],
    ]}>
      <div className="r5-table">
        <table aria-label="六种岗位的 AI 协作示例">
          <thead><tr>{columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead>
          <tbody>{rows.map(([name, draft, check, decision, path]) => <tr key={path}>
            <th scope="row"><a href={"/zh/career/jobs/"+path}>{name} ↗</a></th>
            {[draft,check,decision].map((cell,index) => <td key={columns[index+1]}><b>{columns[index+1]}</b>{cell}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </HistoryCases>,
    method: <JobJourney/>,
    limits: <JobAccuracy/>,
    reason: <JobReasons/>,
    signals: <JobScience/>,
    read: <JobPractice/>,
    try: <JobReading/>,
  });
  const schema = {"@context":"https://schema.org","@type":"FAQPage",mainEntity:pack.faqs.map(({q,a})=>({
    "@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}
  }))};
  return (
    <main className={`fm-page ai4 ${layout.landing}`} data-locale={locale} data-slug={slug}>
      <JobPageSchema locale={locale} />
      <div className="fm-main">
        <div id="interactive-tool" className="fm-tool-mount">
          <Job45 locale={locale} directory={directory} opening={{
            action:pack.hero.primaryCta, intro:pack.hero.subtitle,
            facts:[...heroLabels.facts.job,heroLabels.anonymous],
          }}>
            <CoreMasterShell product="job" locale={locale} readingOnly trust={job.trust}
              nav={[...plan.map(c=>({id:c.id,label:titles[c.id] ?? c.title})),{id:"faq",label:jobNav.faq}]}
              faq={pack.faqs} faqTitle={job.faqTitle}
              closing={job.closing}
              end={<a href="#job-find">{pack.hero.primaryCta}</a>}
              >
              <ChineseChapters plan={plan}/>
              <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
            </CoreMasterShell>
          </Job45>
        </div>
      </div>
    </main>
  );
}
