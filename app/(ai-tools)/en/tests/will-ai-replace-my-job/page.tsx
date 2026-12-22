import { job, translations } from "@/content/tests/iq-master/entries/job.en";
import { Fragment } from "react";
import {JobScienceEn} from "@/components/ai-suite/job45/LocalizedJobScience";
import {JobReasons} from "@/components/ai-suite/job45/JobReasons";
import {JobAccuracy} from "@/components/ai-suite/job45/JobAccuracy";
import {JobJourney} from "@/components/ai-suite/job45/JobJourney";
import { JobDecisionEn } from "@/components/tests/master/JobDecision";
import { JobChange } from "@/components/tests/master/JobChange";
import { JobCases } from "@/components/ai-suite/job45/JobCases";
import { JobMix } from "@/components/tests/master/JobMix";
import { JobDefinition } from "@/components/tests/master/JobDefinition";
import { englishScope } from "@/components/ai-suite/job45/scope.en";
import { JobBenefits } from "@/components/ai-suite/job45/JobBenefits";
import { JobScoring } from "@/components/tests/master/JobScoring";
import { JobChoiceEn } from "@/components/ai-suite/job45/JobChoice";
import { aiRoute } from "@/components/ai-suite/route";
import { packs } from "@/components/ai-suite/packs";
import { LocalizedJobPage } from "@/components/ai-suite/job45/LocalizedJobPage";
import { JobPracticeEn } from "@/components/ai-suite/job45/LocalizedJobPractice";
import { ReportGuide } from "@/components/tests/master/ReportGuide";
import { JobExampleLink } from "@/components/ai-suite/job45/Job45";

const slug = "will-ai-replace-my-job";
export const { generateMetadata } = aiRoute("en",slug);

export default function Page(){
  const guide=packs.en.guide.pages[slug];
  return <LocalizedJobPage locale="en" reportHeading={job.reportHeading} readHeading={job.readHeading} signalsHeading={job.signalsHeading} reasonHeading={job.reasonHeading} limitsHeading={job.limitsHeading} methodHeading={job.methodHeading} reviewHeading={job.reviewHeading} changeHeading={job.changeHeading} jobsHeading={job.jobsHeading} basisHeading={job.basisHeading} compareHeading={job.compareHeading} mixHeading={job.mixHeading} scopeHeading={job.scopeHeading} benefitsQuestion={job.benefitsQuestion} labels={job.labels} facts={job.facts} sampleLabel={job.sampleLabel}
    closing={job.closing}
    ending={job.ending}
    sections={{
      benefits:<JobBenefits translation={translations.JobBenefits}/>,
      scope:<JobDefinition copy={englishScope}/>,
      mix:<JobMix copy={{
        intro:"In this ten-hour accounting example, matching invoices takes four hours, reconciling accounts takes three and drafting reports takes two. The last hour goes to discussion. AI may flag a duplicate invoice, but someone still needs to verify it. Nine hours spent on tasks doesn’t mean nine hours saved.",
        time:{
          caption:"Accounting example · Four tasks in three groups",unit:"h",
          labels:["Organizing and drafting","Analysis and review","People, fieldwork and decisions"],
          details:["Matching invoices to receipts 40% + bank reconciliation 30% + drafting reports 20%","No separate analysis or review task","Discussing discrepancies 10%"],
          note:"Change the total hours to see how the same percentages translate into time. The sample answers and scores stay the same.",
        },
        label:"Six ways to classify work tasks",
        activities:[
          ["Matching","Which records go together?","Matching invoices to receipts takes 40% of the time. Checking the books against bank statements takes another 30%. Together, that’s seven hours out of ten."],
          ["Drafting","Where does the first draft count?","Closing the books and drafting the monthly report take two hours. Add seven hours of matching and you get the nine hours in the chart. Someone still has to verify the figures."],
          ["Reviewing","Why does review show zero hours?","Each task counts once, under its main activity. Checking receipts during reconciliation already counts toward matching. Counting it again would inflate the total."],
          ["Communicating","Why count a review as communication?","The accountant spends the last hour asking other teams about discrepancies and agreeing on next steps. Investigating the same issue alone could fall under analysis."],
          ["Hands-on work","What requires a site visit?","Track a physical stock count at the warehouse separately from checking an inventory spreadsheet. The sample lists no fieldwork."],
          ["Sign-off","Who makes the final call?","One person may draft a report and another approve it. If you sign off, think back to how long your last review took. Even a quick decision can carry considerable responsibility."],
        ],
        question:"If organizing and drafting take 90% of my time, can AI save me 90%?",
        conclusion:"Count setup, checks and rework before estimating savings.",
        example:" Suppose you normally spend three hours reconciling accounts. With a tool, you spend half an hour preparing records, half an hour matching them and an hour checking the results. You saved one hour, or 10% of the original ten-hour workload.",
        overview:<>The <JobExampleLink href="#try" label="full accounting example"/> scores 83 for AI support and 33 for human input. These scores describe the tasks. To measure actual savings, time both methods using the same records and apply the same standards when you <a href="#review">check discrepancies</a>.</>,
        denominator:"What does “Selected tasks only” mean?",
        explanation:<>Only the hours you assigned to those tasks count. Suppose they take 20 hours of a 40-hour week. Ten hours of organizing make up 50% of your selected tasks but 25% of your week. You can adjust the default 3:2:1 weights <a href="#method">during the test</a>. Any time you explicitly set aside for other work appears as “Unclassified”.</>,
      }}/>,
      compare:<JobChoiceEn/>,
      basis:<JobScoring locale="en"/>,
      jobs:<JobCases locale="en" jobs={guide.jobs} caption="How six occupations divide tasks between AI and people"
        columns={["Occupation","What AI can draft","What you check","What you decide"]}
        rows={{
          "computer-programmers":["Programmer","List test cases from an API specification","Reproduce an edge case and see whether the tests catch it","When to release the update and when to roll it back"],
          lawyers:["Lawyer","Build a timeline from public records","Verify the original wording and when each provision applies","Which strategy to recommend and how to explain it to the client"],
          "accountants-and-auditors":["Accountant","Sort anonymized receipts into preset categories","Reconcile the entries with the originals and trace discrepancies","How to record the transaction and whether to approve adjustments"],
          "graphic-designers":["Graphic designer","Suggest visual styles and sketch layouts","Check brand guidelines, font licenses and bleed margins","Which trade-offs to discuss with the client and when to sign off on the proof"],
          "high-school-teachers":["High school teacher","Draft practice questions for a learning objective","Work through the answers and assess the difficulty","How to adapt the lesson to the class and what to discuss with parents"],
          "advertising-promotions-and-marketing-managers":["Marketing manager","Suggest headlines and outline a weekly report","Verify the data sources and terms of the promotion","How to allocate the budget and explain the spending plan"],
        }}
        intro={<>
          <p>AI can draft a quiz for a teacher or sort receipts for an accountant. Are the questions a good fit for this class? Do two receipts refer to the same purchase? Both decisions call for someone who knows the details.</p>
          <p>Select an occupation to explore its day-to-day duties. Pick a task you’ve done recently. Which step took the longest? Where would a mistake have been hardest to fix?</p>
        </>}
        title="Try this with a day of your own work" topics={[
          ["Find the slowest step","Writing test cases took half an hour. Reproducing the bug took all afternoon. Record those hours separately.",["Estimate your time by task","#mix"]],
          ["Check what you can share","Before sorting documents, check which records are public and which must stay in an approved workspace.",["Review task restrictions","#review"]],
          ["Count the time spent checking","Drafting ten questions can take seconds. A teacher still has to solve each one. Include time spent finding and correcting errors.",["Understand task scores","#basis"]],
          ["Identify who can say stop","The client approved the layout. Who checks the printer’s proof, and who can halt the print run if the colors look wrong?",["See what the test covers","#scope"]],
          ["Look beyond the job title","One marketing manager drafts the weekly report. Another allocates the budget. How much can their shared title tell you about AI exposure?",["Explore the occupational research","#signals"]],
          ["Compare two rounds of work","Next time, track drafting, checking and rework separately. Compare the two sets of times before deciding which steps to keep.",["Decide when to reassess","#change"]],
        ]}/>,
      change:<JobChange locale="en"/>,
      review:<JobDecisionEn/>,
      method:<JobJourney locale="en"/>,
      limits:<JobAccuracy locale="en"/>,
      reason:<JobReasons locale="en"/>,
      signals:<JobScienceEn/>,
      read:<JobPracticeEn/>,
      try:<ReportGuide locale="en" summary={[
        ["Time by task","Could you save 90% of your week?","Processing and drafting 90%","Communication 10%",<Fragment key="tasks">Matching receipts, reconciling accounts and drafting month-end reports take up <a href="#mix">90% of the week</a>. Analysis and review get 0% as a separate category, yet reconciliation still involves checking original records. Some of those hours will still be necessary.</Fragment>],
        ["Support and review","Why do the scores add up to more than 100?","AI support 83","Human input 33",<Fragment key="review">The report <a href="#basis">scores each measure separately</a>. A tool can flag possible duplicate payments while a person checks whether two entries refer to the same transaction. A task can score on both measures. Subtracting one from the other tells you nothing about your odds of losing your job.</Fragment>]
      ]} title="Check the units first" hint="The first two comparisons use the accounting example. The third shows how to track time on a different task." scale="Share of weekly hours · %"
      pairs={[
        {label:"Two tasks",question:"Which takes up more of the week?",rows:[["Matching receipts","Weekly hours","40%",40],["Bank reconciliation","Weekly hours","30%",30]],title:"Time shares show where the hours go",note:"Drafting month-end reports and discussing discrepancies account for the remaining 30%. To test a tool, pick a discrepancy you’ve already resolved and see if it can flag the relevant transactions."},
        {label:"Two scores",question:"Can a tool that flags an error correct the books?",scale:"Each score runs from 0 to 100",rows:[["AI support","Help from a tool","83",83],["Human input","Oversight","33",33]],title:"Flagging an entry and approving a change are separate steps",note:"Ask the tool to list the relevant receipts. The person responsible then checks whether the refund has cleared. The scores alone can’t tell you which entry to reverse."},
        {label:"Time trial",question:"If drafting takes five minutes, how much time do you save?",scale:"Meeting minutes · 0–30 min",rows:[["By hand","Original process","30 min",100],["With AI","Including review","27 min",90]],title:"The saving is just three minutes",note:"Suppose drafting takes five minutes, checking the source takes 18 and adding missing details takes four. Verify who agreed to do what, deadlines and open questions. If a key commitment slipped through, revise the checks first."}
      ]} end={["What could you try next week?",<Fragment key="next">From the report’s weekly actions, pick a task with a known answer. Use de-identified material in an approved workspace. Record where the first error occurred, then repeat the <a href="#read">same checks</a> on a different example.</Fragment>]}
      sample={<JobExampleLink href="#try" label="View the full accounting sample report ↗"/>}/>,
    }}/>;
}
