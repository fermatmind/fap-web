import type { JobBenefitsCopy } from "./schema";
import type { ComponentProps } from "react";
import type { LocalizedJobPage } from "@/components/ai-suite/job45/LocalizedJobPage";

export const job = {
  "reportHeading": {
    "question": "How do I read my AI job assessment?",
    "title": "An accountant’s sample report",
    "lead": "Start with the share of your week each task takes up. Then check where AI could help and where you still need human judgment. The free accounting example shows how the two scores differ from time shares. A separate exercise uses meeting minutes to work out how much time you actually save."
  },
  "readHeading": {
    "question": "From a job title to a task you can try",
    "title": "Will AI take over my work? Start with one task",
    "lead": "People with the same job title can spend their days on very different tasks. To see where AI might change your work, pick something you do often, like writing a weekly report. Compare the time, omissions and revisions from the first draft to delivery with and without AI."
  },
  "signalsHeading": {
    "question": "Three figures with different denominators",
    "title": "How does my result differ from AI exposure and job growth?",
    "lead": "Occupational exposure describes which tasks generative AI could affect. Job growth measures how employment changes over time. Two people with the same title can do very different work, so FermatMind uses your recent hours to identify steps where AI might help. You can’t convert one measure into another."
  },
  "reasonHeading": {
    "question": "From job title to daily tasks",
    "title": "Why does FermatMind ask about your tasks after you pick a job?",
    "lead": "Your job title suggests common tasks. Your hours over the past four weeks and your working conditions tell us where AI could help you. Answer up to 16 questions without signing up. You can go back to edit answers and get a free task breakdown with one suggestion to try."
  },
  "limitsHeading": {
    "title": "How accurate is the AI job risk test?",
    "question": "What can change your estimate?",
    "lead": "FermatMind uses your tasks, hours and working conditions to estimate where AI could help and where people still need to step in. Use the results to pick a task for a trial. Whether your employer adopts a tool and how the team divides the work are separate questions."
  },
  "methodHeading": {
    "title": "How do I take the AI job risk test?",
    "question": "From a task list to a practical next step",
    "lead": "Answer up to 16 questions without signing up. Look back at the last four weeks on your calendar. Which tasks took the most time? What data could you share with AI, and who would check the results?"
  },
  "reviewHeading": {
    "title": "Which tasks still need human review when AI can do the work?",
    "question": "Who checks AI-generated work?"
  },
  "changeHeading": {
    "title": "When should I retake the AI job risk test after my work changes?",
    "question": "Comparing two work periods"
  },
  "jobsHeading": {
    "title": "Which tasks can AI help with, and who makes the final call?",
    "question": "AI at work in six occupations"
  },
  "basisHeading": {
    "title": "How does the AI job risk test calculate the two scores?",
    "question": "Does your job title count?",
    "lead": "Your occupation helps the test suggest common tasks. The scores depend on the tasks you confirm, how much time each takes and the conditions you work under. Your job title carries no points."
  },
  "compareHeading": {
    "title": "Should I assess AI exposure or explore a career change?",
    "question": "How might AI affect my job?",
    "lead": "If you’re worried AI could replace your job, start with the tasks that take up most of your week. If you’re considering a career change, look at what you enjoy and which working conditions suit you. Already have two roles in mind? Compare their day-to-day responsibilities."
  },
  "mixHeading": {
    "title": "How do I read the time breakdown in my report?",
    "question": "Time spent or time saved?"
  },
  "scopeHeading": {
    "title": "What does an AI job risk test measure?",
    "question": "Why start with tasks rather than job titles?"
  },
  "benefitsQuestion": "Why assess your work task by task?",
  "labels": {
    "benefits": "What can this AI job test tell me?",
    "scope": "What is a task-based assessment?",
    "mix": "Tasks and time at work",
    "compare": "AI exposure or career fit?",
    "basis": "How your job and answers affect scores",
    "jobs": "AI at work in six occupations",
    "change": "When to reassess your tasks",
    "review": "Which tasks need human review?",
    "method": "How to take the test",
    "limits": "What the results can tell you",
    "reason": "How FermatMind assesses your work",
    "signals": "AI exposure and employment trends",
    "read": "Will AI take over my work?",
    "try": "An accountant’s sample report",
    "faq": "AI job test FAQ"
  },
  "facts": [
    "Free assessment",
    "Up to 16 questions",
    "No sign-up"
  ],
  "sampleLabel": "See an accountant’s example",
  "closing": {
    "title": "Where could AI help with the work you did this month?",
    "subtitle": "Choose your usual tasks and estimate how long each takes. Answer up to 16 questions to see where you could try AI and which decisions need your judgment."
  },
  "ending": {
    "intro": "Time estimates, free results and privacy",
    "facts": [
      "Up to 16 questions",
      "No sign-up",
      "Free task recommendations"
    ],
    "questions": [
      {
        "id": "faq-why-task",
        "q": "“Is my job safe from AI?” Can the test give me a yes or no?",
        "a": "No. Two people in operations may have very different routines. One compiles daily sales figures while the other negotiates discounts with suppliers. AI can help put a report together, but deciding how much of a discount to offer takes judgment. The test highlights steps that could change. It can’t predict staffing decisions.",
        "link": [
          "What the assessment can tell you",
          "#limits"
        ]
      },
      {
        "id": "faq-hours",
        "q": "Do the percentages show how much time I’ll save?",
        "a": "No. They reflect your own time estimates. In the accounting example, organizing and drafting take up 90% of the time. Even if a tool flags duplicate payments, someone still needs to check each one. Compare similar batches of transactions with and without AI, including time spent checking and correcting the work.",
        "link": [
          "See the accountant’s report",
          "#try"
        ]
      },
      {
        "id": "faq-privacy",
        "q": "Are my answers saved or shared?",
        "a": "The assessment processes your answers in this browser tab. You don’t need to sign in or give your employer’s name or your salary. You can go back and edit answers as you work. Reloading or closing the page may clear them. To keep a useful reminder, note one suggested task and the steps you’ll need to verify.",
        "link": [
          "How the test works",
          "#method"
        ]
      },
      {
        "id": "job-name",
        "q": "Does my job title affect my score?",
        "a": "Your job title helps suggest tasks. The tasks you confirm, your time estimates and your answers determine your score. If no title fits, start with the general tasks. For a role spanning customer support and operations, count time spent replying to customers separately from time spent organizing data.",
        "link": [
          "Compare two people in the same role",
          "#reason"
        ]
      },
      {
        "id": "job-week",
        "q": "How should I estimate my hours for shift work or a busy season?",
        "a": "Start with the past four weeks. If you only worked days during that time, use a full rotation that includes nights. Add up time spent on each task across shifts. For seasonal work such as year-end inventory, estimate a peak period and a typical period separately. Compare which tasks change most as a share of your time.",
        "link": [
          "How time estimates relate to scores",
          "#basis"
        ]
      },
      {
        "id": "job-next",
        "q": "I write first drafts every day. Should I change careers?",
        "a": "Time spent drafting alone can’t answer that. Choose public material you’re allowed to use with AI. Have it write a draft and mark the facts, tone and commitments you changed. If most of your time goes into checking which promises you can keep, focus on verification and communication skills first.",
        "link": [
          "Explore career options and working conditions",
          "/en/tests/career-planning-and-work-style-test"
        ]
      }
    ]
  }
} satisfies Partial<ComponentProps<typeof LocalizedJobPage>>;

export const translations = {
  "JobBenefits": {
    "intro": [
      "This AI job test breaks your work into tasks so you can see where AI could help and where you still need to make a judgment. Estimate how you spent your time over the past four weeks, then answer questions about data access, the cost of mistakes and who checks the work.",
      "Say an accountant spots two payments for the same amount. A tool can flag the match. The accountant still has to check the original records to tell a duplicate entry from two separate transactions."
    ],
    "points": [
      [
        "Get a free task breakdown. ",
        "Choose your usual tasks and answer up to 16 questions without signing up. If your occupation isn’t listed, start with common tasks.",
        "How the test works",
        "#method"
      ],
      [
        "Find a step worth testing. ",
        "Bank reconciliation takes up 30% of the sample accountant’s time. Try using a tool to list unmatched payments, then time how long it takes to explain the differences.",
        "Read the time breakdown",
        "#mix"
      ],
      [
        "See where you need to step in. ",
        "The example scores 83 for AI support. Even when a tool spots a discrepancy, someone still has to correct the entry and approve the change.",
        "What needs human review?",
        "#review"
      ],
      [
        "Compare two trial runs. ",
        "In an approved workspace, reconcile the same anonymized records with and without AI. Include review and corrections in the total time, then count what each approach missed.",
        "Open the full accounting example",
        "#try"
      ]
    ],
    "title": "Where does an accountant’s time go?",
    "caption": "Sample report · Four tasks account for 100% of working time",
    "names": [
      "Checking invoices and matching records",
      "Bank reconciliation",
      "Month-end close and draft reports",
      "Reviewing and discussing exceptions"
    ],
    "assistance": "AI support",
    "reliance": "Human input",
    "note": "The two scores are independent. An AI support score of 83 tells you how much AI could help. It doesn’t mean you’ll save 83% of your time or predict your chances of losing your job."
  }
} satisfies { JobBenefits: JobBenefitsCopy };
