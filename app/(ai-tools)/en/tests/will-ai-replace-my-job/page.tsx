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
  return <LocalizedJobPage locale="en" reportHeading={{
    question:"How do I read my AI job assessment?",title:"An accountant’s sample report",
    lead:"Start with the share of your week each task takes up. Then check where AI could help and where you still need human judgment. The free accounting example shows how the two scores differ from time shares. A separate exercise uses meeting minutes to work out how much time you actually save."
  }} readHeading={{question:"From a job title to a task you can try",title:"Will AI take over my work? Start with one task",lead:"People with the same job title can spend their days on very different tasks. To see where AI might change your work, pick something you do often, like writing a weekly report. Compare the time, omissions and revisions from the first draft to delivery with and without AI."}} signalsHeading={{question:"Three figures with different denominators",title:"How does my result differ from AI exposure and job growth?",lead:"Occupational exposure describes which tasks generative AI could affect. Job growth measures how employment changes over time. Two people with the same title can do very different work, so FermatMind uses your recent hours to identify steps where AI might help. You can’t convert one measure into another."}} reasonHeading={{question:"From job title to daily tasks",title:"Why does FermatMind ask about your tasks after you pick a job?",lead:"Your job title suggests common tasks. Your hours over the past four weeks and your working conditions tell us where AI could help you. Answer up to 16 questions without signing up. You can go back to edit answers and get a free task breakdown with one suggestion to try."}} limitsHeading={{title:"How accurate is the AI job risk test?",question:"What can change your estimate?",lead:"FermatMind uses your tasks, hours and working conditions to estimate where AI could help and where people still need to step in. Use the results to pick a task for a trial. Whether your employer adopts a tool and how the team divides the work are separate questions."}} methodHeading={{title:"How do I take the AI job risk test?",question:"From a task list to a practical next step",lead:"Answer up to 16 questions without signing up. Look back at the last four weeks on your calendar. Which tasks took the most time? What data could you share with AI, and who would check the results?"}} reviewHeading={{title:"Which tasks still need human review when AI can do the work?",question:"Who checks AI-generated work?"}} changeHeading={{title:"When should I retake the AI job risk test after my work changes?",question:"Comparing two work periods"}} jobsHeading={{title:"Which tasks can AI help with, and who makes the final call?",question:"AI at work in six occupations"}} basisHeading={{
    title:"How does the AI job risk test calculate the two scores?",question:"Does your job title count?",
    lead:"Your occupation helps the test suggest common tasks. The scores depend on the tasks you confirm, how much time each takes and the conditions you work under. Your job title carries no points.",
  }} compareHeading={{
    title:"Should I assess AI exposure or explore a career change?",
    question:"How might AI affect my job?",
    lead:"If you’re worried AI could replace your job, start with the tasks that take up most of your week. If you’re considering a career change, look at what you enjoy and which working conditions suit you. Already have two roles in mind? Compare their day-to-day responsibilities.",
  }} mixHeading={{title:"How do I read the time breakdown in my report?",question:"Time spent or time saved?"}} scopeHeading={{title:"What does an AI job risk test measure?",question:"Why start with tasks rather than job titles?"}} benefitsQuestion="Why assess your work task by task?" labels={{
    benefits:"What can this AI job test tell me?",scope:"What is a task-based assessment?",
    mix:"Tasks and time at work",compare:"AI exposure or career fit?",
    basis:"How your job and answers affect scores",jobs:"AI at work in six occupations",
    change:"When to reassess your tasks",review:"Which tasks need human review?",
    method:"How to take the test",limits:"What the results can tell you",
    reason:"How FermatMind assesses your work",signals:"AI exposure and employment trends",
    read:"Will AI take over my work?",try:"An accountant’s sample report",faq:"AI job test FAQ",
  }} facts={["Free assessment","Up to 16 questions","No sign-up"]} sampleLabel="See an accountant’s example"
    closing={{title:"Where could AI help with the work you did this month?",subtitle:"Choose your usual tasks and estimate how long each takes. Answer up to 16 questions to see where you could try AI and which decisions need your judgment."}}
    ending={{
      intro:"Time estimates, free results and privacy",facts:["Up to 16 questions","No sign-up","Free task recommendations"],
      questions:[
        {id:"faq-why-task",q:"“Is my job safe from AI?” Can the test give me a yes or no?",
          a:"No. Two people in operations may have very different routines. One compiles daily sales figures while the other negotiates discounts with suppliers. AI can help put a report together, but deciding how much of a discount to offer takes judgment. The test highlights steps that could change. It can’t predict staffing decisions.",link:["What the assessment can tell you","#limits"]},
        {id:"faq-hours",q:"Do the percentages show how much time I’ll save?",
          a:"No. They reflect your own time estimates. In the accounting example, organizing and drafting take up 90% of the time. Even if a tool flags duplicate payments, someone still needs to check each one. Compare similar batches of transactions with and without AI, including time spent checking and correcting the work.",link:["See the accountant’s report","#try"]},
        {id:"faq-privacy",q:"Are my answers saved or shared?",
          a:"The assessment processes your answers in this browser tab. You don’t need to sign in or give your employer’s name or your salary. You can go back and edit answers as you work. Reloading or closing the page may clear them. To keep a useful reminder, note one suggested task and the steps you’ll need to verify.",link:["How the test works","#method"]},
        {id:"job-name",q:"Does my job title affect my score?",
          a:"Your job title helps suggest tasks. The tasks you confirm, your time estimates and your answers determine your score. If no title fits, start with the general tasks. For a role spanning customer support and operations, count time spent replying to customers separately from time spent organizing data.",link:["Compare two people in the same role","#reason"]},
        {id:"job-week",q:"How should I estimate my hours for shift work or a busy season?",
          a:"Start with the past four weeks. If you only worked days during that time, use a full rotation that includes nights. Add up time spent on each task across shifts. For seasonal work such as year-end inventory, estimate a peak period and a typical period separately. Compare which tasks change most as a share of your time.",link:["How time estimates relate to scores","#basis"]},
        {id:"job-next",q:"I write first drafts every day. Should I change careers?",
          a:"Time spent drafting alone can’t answer that. Choose public material you’re allowed to use with AI. Have it write a draft and mark the facts, tone and commitments you changed. If most of your time goes into checking which promises you can keep, focus on verification and communication skills first.",link:["Explore career options and working conditions","/en/tests/career-planning-and-work-style-test"]},
      ],
    }}
    sections={{
      benefits:<JobBenefits translation={{
        intro:[
          "This AI job test breaks your work into tasks so you can see where AI could help and where you still need to make a judgment. Estimate how you spent your time over the past four weeks, then answer questions about data access, the cost of mistakes and who checks the work.",
          "Say an accountant spots two payments for the same amount. A tool can flag the match. The accountant still has to check the original records to tell a duplicate entry from two separate transactions."
        ],
        points:[
          ["Get a free task breakdown. ","Choose your usual tasks and answer up to 16 questions without signing up. If your occupation isn’t listed, start with common tasks.","How the test works","#method"],
          ["Find a step worth testing. ","Bank reconciliation takes up 30% of the sample accountant’s time. Try using a tool to list unmatched payments, then time how long it takes to explain the differences.","Read the time breakdown","#mix"],
          ["See where you need to step in. ","The example scores 83 for AI support. Even when a tool spots a discrepancy, someone still has to correct the entry and approve the change.","What needs human review?","#review"],
          ["Compare two trial runs. ","In an approved workspace, reconcile the same anonymized records with and without AI. Include review and corrections in the total time, then count what each approach missed.","Open the full accounting example","#try"]
        ],
        title:"Where does an accountant’s time go?",caption:"Sample report · Four tasks account for 100% of working time",
        names:["Checking invoices and matching records","Bank reconciliation","Month-end close and draft reports","Reviewing and discussing exceptions"],
        assistance:"AI support",reliance:"Human input",
        note:"The two scores are independent. An AI support score of 83 tells you how much AI could help. It doesn’t mean you’ll save 83% of your time or predict your chances of losing your job."
      }}/>,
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
