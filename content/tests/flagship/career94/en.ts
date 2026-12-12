import type { Career94FlagshipContent } from "../schema";

export const career94EnFlagship = {
  heroSample: {
    locale: "en",
    axisLabels: {
      R: ["Hands-on", "Realistic"],
      I: ["Investigating", "Investigative"],
      A: ["Creating", "Artistic"],
      S: ["Helping", "Social"],
      E: ["Leading", "Enterprising"],
      C: ["Organizing", "Conventional"],
    },
    samples: [
      {
        label: "Analytical",
        interest: "Investigative × Realistic",
        scores: [["I", 93], ["R", 82], ["C", 71], ["A", 61], ["E", 46], ["S", 39]],
        candidates: [["Industrial engineer", "Check a production handoff"], ["Operations research analyst", "Compare scheduling constraints"]],
        style: ["Long focus blocks", "Choice of methods"],
        conditions: ["Predictable hours", "No permanent nights"],
      },
      {
        label: "People and operations",
        interest: "Enterprising × Social",
        scores: [["E", 93], ["S", 86], ["C", 75], ["I", 57], ["A", 46], ["R", 39]],
        candidates: [["Training manager", "Plan training delivery"], ["HR manager", "Coordinate employee communication"]],
        style: ["Frequent contact", "Live collaboration"],
        conditions: ["Clear advancement", "Can travel overnight"],
      },
      {
        label: "Design and making",
        interest: "Artistic × Investigative",
        scores: [["A", 93], ["I", 86], ["R", 75], ["E", 54], ["S", 46], ["C", 39]],
        candidates: [["Industrial designer", "Sketch and test prototypes"], ["Graphic designer", "Create and review layouts"]],
        style: ["Autonomy", "Some coordination"],
        conditions: ["Visible impact", "Learning support"],
      },
    ],
    labels: {
      title: "Example results",
      switcher: "Switch fictional profiles",
      interest: "Activity mix: ",
      code: "Three-letter code",
      fiction: "Fictional",
      free: "Included in the free report",
      candidates: "Starter career directions",
      top: "Top three interests",
      remaining: "Other dimensions",
      deep: "Optional in-depth preview",
      filter: "Shortlist based on interests",
      style: "Work style",
      conditions: "Conditions to check",
    },
  },
  locale: "en",
  language: "en",
  brand: "FermatMind Career Test",
  publisher: { name: "FermatMind", description: "Structured assessments for self-understanding and career exploration." },
  breadcrumb: { home: { label: "Home", href: "/en" }, tests: { label: "All tests", href: "/en/tests" } },
  title: "Free Career Test: Career Planning & Work Style (94 Questions) | FermatMind",
  description: "What career is right for me? Take 94 questions in about 12–15 minutes with no sign-up. Get a free interest report, then compare how real jobs work.",
  hero: {
    breadcrumb: { home: { label: "Home", href: "/en" }, tests: { label: "All tests", href: "/en/tests" }, label: "FermatMind Career Test" },
    eyebrow: null,
    title: "Free Career Test",
    subtitle: "Find work you want to do, and terms you can live with",
    subtitlePlacement: "outside",
    intro: "What career is right for me if I love the work but dread how the day is run? Career94 draws on Holland’s activity interests and the Theory of Work Adjustment. Start with tasks you’d repeat, then check schedule, pay and the way decisions are made.",
    secondaryCta: { label: "View the sample report", href: "/en/reports/samples/career94", purpose: "careerSample" },
    trustBadges: ["About 12–15 minutes", "No sign-up", "Full interest report is free"],
  },
  start: { label: "Start the free 94-question test", href: "/en/career/assessment/take", purpose: "careerStart" },
  resume: "Resume your answers",
  sample: { label: "View the sample report", href: "/en/reports/samples/career94", purpose: "careerSample" },
  sampleLabels: ["Realistic", "Investigative", "Artistic", "Social", "Enterprising", "Conventional"],
  sampleCaption: "Quality and process analyst · about four years in",
  samplePreview: { example: "Fictional example", tie: "tie", candidates: "Starter directions" },
  sections: "sections",
  toc: "On this page",
  first: { progress: "Question 1 of 94", hint: "Choose how much you would enjoy the activity. Continue in the full questionnaire to skip an item." },
  swipe: "Swipe to see all columns",
  chapters: [
    {
      variant: "resultShowcase",
      id: "career-results-title",
      title: "What will your free career test show?",
      label: "Report preview",
      lead: "The hero compares three short profiles. This fictional IRA case follows a quality and process analyst about four years into their career. The free report identifies tasks worth exploring. The optional detail helps check whether a job leaves room to do them well. In the IRA report, Investigative comes in at 100 and Realistic at 75. Artistic and Conventional share third place at 50, which leaves two workable interpretations.",
      blocks: [
        {
          type: "sample",
          free: {
            title: "Free interest report",
            text: "Artistic and Conventional both score 50. Explore a structured role first if you like checking constraints, or try a creative brief before ruling out the Artistic route.",
          },
          trials: {
            title: "Two tasks to try first",
            items: [
              {
                title: "Operations research analyst",
                text: "Compare two shift schedules and explain which workforce constraints each one misses.",
                link: { label: "Operations research analyst", href: "/en/career/jobs/operations-research-analysts" },
              },
              {
                title: "Industrial engineer",
                text: "Map one production handoff and suggest a way to check where delays start.",
                link: { label: "Industrial engineer", href: "/en/career/jobs/industrial-engineers" },
              },
            ],
          },
          deep: {
            title: "Optional in-depth report: spot a bad work setup before you commit",
            style: {
              title: "Work style · 0–100",
              axes: [
                { axis: "coordination", label: "Team coordination", ends: ["Work independently", "Coordinate live"] },
                { axis: "method_discretion", label: "Method autonomy", ends: ["Follow a procedure", "Choose the method"] },
                { axis: "task_switching", label: "Task switching", ends: ["Focus on one task", "Switch frequently"] },
                { axis: "external_contact", label: "External contact", ends: ["Support internally", "Work with clients"] },
                { axis: "physical_activity", label: "Physical activity", ends: ["Work at a desk", "Move around on site"] },
              ],
            },
            conditions: {
              title: "Work conditions and deal-breakers",
              axes: [
                { axis: "predictable_hours", label: "Predictable hours" },
                { axis: "stable_income", label: "Stable income" },
                { axis: "learning_support", label: "Learning support" },
                { axis: "visible_benefit", label: "Visible impact" },
                { axis: "advancement_path", label: "Advancement paths" },
                { axis: "flexible_location", label: "Location flexibility" },
              ],
              constraint: "Rule out permanent night shifts",
            },
            plan: { label: "Action preview · Day 5", text: "Confirm the published schedule and guaranteed pay with the hiring team before you compare offers." },
          },
        },
        {
          type: "links",
          items: [{ label: "View the sample report", href: "/en/reports/samples/career94", purpose: "careerSample" }, { label: "Try the seven-day plan", href: "#career-seven-days" }],
        },
        {
          type: "note",
          title: "What costs money?",
          text: "The full interest report is free. If displayed at checkout, the standard U.S. price for in-depth work style, conditions, and an action plan is US$2.99, paid once with no subscription.",
        },
      ],
    },
    {
      variant: "structure",
      id: "career-definition",
      title: "What does this career planning assessment measure?",
      label: "Test structure",
      lead: "Job titles hide different workweeks. The same analyst might investigate one problem for a month or field urgent requests all day. Separate what you do, how you do it, and the terms you need.",
      blocks: [
        {
          type: "modules",
          label: "Distribution of the 94 questions",
          groups: [{ size: 3, label: "86 scored items" }, { size: 1, label: "8 context items", patterned: true }],
          items: [
            {
              count: 42,
              countLabel: "42 questions",
              title: "Activity interests",
              text: "Six sets of activities reveal what you would come back to voluntarily. For example, you may enjoy debugging a process more than getting a committee to approve a fix. That matters even when both tasks sit under the same job title.",
            },
            {
              count: 20,
              countLabel: "20 questions",
              title: "Work style",
              text: "Five scales describe how you like to coordinate people, tasks and methods. Two project coordinators might do similar work with very different autonomy. One can choose a tool; the other follows a procedure for every handoff.",
            },
            {
              count: 24,
              countLabel: "24 questions",
              title: "Work conditions",
              text: "Six scales ask about hours, pay stability, support, impact, advancement and location. If two offers pay roughly the same, a predictable schedule or useful feedback might tip the decision. Rate those priorities separately instead of choosing one over all the others.",
            },
            {
              count: 8,
              countLabel: "8 questions",
              title: "Current situation",
              text: "Your stage, training time and limits on shifts or travel give the report context. It also records what experience you want to carry forward. An unexpected change in your circumstances can reshape your search without changing what you like to do.",
            },
          ],
        },
        {
          type: "cards",
          items: [
            {
              title: "Why separate interest from work style?",
              text: "Enjoying design does not reveal whether you want client calls every day. Check both before you accept a client-facing design offer. The difference can save you from leaving a field you actually enjoy. If it is the interruption pattern you dislike, first see how teams in the same field divide client work and production.",
            },
            {
              title: "Why keep context separate?",
              text: "A training window can change after a layoff or a move. Keep that constraint visible without letting it overwrite your interest scores. For instance, an intern can take an evening class now and have little time for retraining next spring. Keeping those answers outside the score preserves the interest signal while showing which routes are feasible.",
            },
          ],
          columns: 2,
        },
        { type: "links", items: [{ label: "See how scores are calculated", href: "#career-scoring" }] },
      ],
    },
    {
      variant: "dimensionSpectrum",
      id: "career-matrix-title",
      title: "What is my work style? Interests, style and conditions explained",
      label: "The scored dimensions",
      lead: "People looking for a career personality assessment often want to know how a normal workweek will feel. Use the activity examples, five work style scales, and six conditions to turn that question into concrete checks. The two ends of a style scale are preferences, not grades. Conditions describe your current priorities. A middle score never means that a trade-off is acceptable to everyone.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Hands-on building and systems",
              text: "Test a prototype, repair a device, or learn by building something you can put to use. Hardware testers troubleshoot connections; industrial engineers test floor changes; lab staff prepare physical samples.",
              badge: "R · Hands-on",
            },
            {
              title: "Finding patterns and testing explanations",
              text: "Compare explanations and check which one the data actually supports. Data analysts trace an unexpected sales drop; data scientists investigate a model error; operations researchers compare constrained schedules.",
              badge: "I · Investigating",
            },
            {
              title: "Original ideas and visual expression",
              text: "Completely rewrite a brief, explore a different visual direction, or draft an original story. Think product designers prototyping an interaction, brand designers working through a visual brief, or video editors finding a coherent story in raw footage.",
              badge: "A · Creating",
            },
            {
              title: "Teaching, coaching and care",
              text: "Explain a process, coach someone through a first attempt, or help a learner gain independence. A rehabilitation practitioner might help a client practice a daily task. A career advisor or workplace trainer helps someone learn how to make a decision or use a new process.",
              badge: "S · Helping",
            },
            {
              title: "Coordinating resources and decisions",
              text: "Convince a group to back an idea, find resources, and move a decision forward. A business development lead makes a case for a partnership. A project manager secures resources; a product lead negotiates which feature the team delivers first.",
              badge: "E · Leading",
            },
            {
              title: "Making records accurate and usable",
              text: "Reconcile conflicting records, catch exceptions and leave a workflow others can follow. Auditors reconcile exceptions, supply-chain staff match orders to shipments and quality teams trace which batch missed a documented requirement.",
              badge: "C · Organizing",
            },
          ],
          columns: 3,
          variant: "activities",
          title: "42 questions · Six activity interests",
          caption: "One occupation can combine several types of tasks.",
        },
        {
          type: "spectra",
          scale: "20 questions · Five work style scales, 0–100. The midpoint is 50. Either end can work well.",
          items: [
            {
              title: "Team coordination",
              axis: "coordination",
              ends: ["Work independently", "Coordinate live"],
              text: "Written handoffs favor independent progress; live coordination favors rapid feedback. If you need a long focus block, three daily syncs may leave you starting the same work repeatedly.",
            },
            {
              title: "Method autonomy",
              axis: "method_discretion",
              ends: ["Follow a procedure", "Choose the method"],
              text: "A clear procedure can make decisions easier; choosing your own method gives you room to experiment. Frequent approvals can frustrate someone hired to improve a process.",
            },
            {
              title: "Task switching",
              axis: "task_switching",
              ends: ["Focus on one task", "Switch frequently"],
              text: "A long focus block lets you follow a problem through; frequent switching lets you respond to several moving parts. Watch how often a support queue breaks your concentration.",
            },
            {
              title: "External contact",
              axis: "external_contact",
              ends: ["Support internally", "Work with clients"],
              text: "Internal support gives you time to analyze before answering. Client work often calls for an answer in the moment. Compare the actual time on calls and the time left to investigate.",
            },
            {
              title: "Physical activity",
              axis: "physical_activity",
              ends: ["Work at a desk", "Move around on site"],
              text: "A desk-based role gives you a stable workspace, while on-site work lets you see problems firsthand. Sitting all day may be as draining for one person as repeated shop-floor visits are for another.",
            },
          ],
        },
        {
          type: "conditions",
          title: "24 questions · Six work conditions",
          caption: "Several conditions can matter at once. These scores come from the fictional report.",
          items: [
            {
              axis: "predictable_hours",
              label: "Predictable hours",
              text: "If hours matter a lot, ask for a recent roster and confirm on-call coverage. A middle rating may mean occasional changes are fine if they come with enough notice.",
            },
            {
              axis: "stable_income",
              label: "Stable income",
              text: "When steady pay is a priority, compare guaranteed salary against recurring expenses. At a moderate priority, you may accept variable pay if the base and downside are clear.",
            },
            {
              axis: "learning_support",
              label: "Learning support",
              text: "For a high priority, ask about protected training time and who reviews your first deliverable. For a moderate one, self-directed study may work with a point of contact.",
            },
            {
              axis: "visible_benefit",
              label: "Visible impact",
              text: "A high priority favors work with a short feedback loop and visible users. At a moderate priority, an indirect contribution may be fine if the team explains how it is used.",
            },
            {
              axis: "advancement_path",
              label: "Advancement paths",
              text: "If advancement is central, ask for the last promotion example and the criteria. Otherwise, a slower ladder may be fine if the work builds skills you can take elsewhere.",
            },
            {
              axis: "flexible_location",
              label: "Location flexibility",
              text: "If location is a major factor, get the required on-site days in writing. With a middle rating, you might trade some site time for predictable hours or a shorter commute.",
            },
          ],
        },
        { type: "links", items: [{ label: "See tasks worth a trial run", href: "#career-trial-jobs" }] },
      ],
    },
    {
      variant: "framework",
      id: "career-theory",
      title: "Where does this career assessment come from?",
      label: "Framework and sources",
      lead: "First shortlist activities. Then compare the actual schedule and environment. The last step is a small task and a conversation with someone who does the work.",
      blocks: [
        {
          type: "funnel",
          items: [
            {
              title: "42 activity interest items",
              text: "Compare your six activity scores against occupational profiles to identify directions worth exploring. For a production role, picture running a test, recording the result and explaining why the line stopped. Would you want to work through that investigation repeatedly?",
              badge: "Shortlist tasks",
            },
            {
              title: "20 style + 24 conditions + 8 context",
              text: "Review work rhythm and deal-breakers using the occupation profiles and current job descriptions. An employer might offer uninterrupted analysis or ask you to join an on-call rotation. Check which arrangement you can live with, and whether the team can verify the hours and guaranteed pay.",
              badge: "Check the job",
            },
            {
              title: "Try two candidate roles",
              text: "Spend 15 minutes on a representative task and ask a practitioner how often it really comes up. Bring a rough output to someone in the field. Ask where your simplified example differs from their week. Use that evidence to drop a role or keep looking for a better team.",
              badge: "Check against reality",
            },
          ],
          sources: [
            {
              title: "Activity fit · Holland RIASEC",
              text: "Holland’s six categories help describe activities people enjoy and tasks environments offer. The O*NET manual describes its Interest Profiler. Enjoying an activity helps you decide which work to approach. Use an actual assignment to check that the occupation contains enough of it to justify exploring further.",
              link: { label: "O*NET Interest Profiler manual", href: "https://www.onetcenter.org/reports/IP_Manual.html" },
            },
            {
              title: "Needs and rewards · Work Adjustment",
              text: "The Theory of Work Adjustment separates the rewards a worker needs from the abilities an employer requires. Career94 uses it as a lens for follow-up questions. The way teams work and the rewards they offer can determine whether you want to stay. Career94 uses that distinction to frame follow-up questions; it does not adopt norms from the theory.",
              link: { label: "University of Minnesota · TWA", href: "https://vpr.psych.umn.edu/theory-work-adjustment" },
            },
            {
              title: "Work environment · O*NET Work Context",
              text: "Work Context describes occupational demands, including contact with others and physical activity. Verify employer-specific details in postings or interviews. Occupation-level descriptors are a starting point. Compare a job posting and an employee’s description before treating the broad profile as a promise from a specific employer.",
              link: { label: "O*NET Work Context", href: "https://www.onetonline.org/find/descriptor/browse/4.C" },
            },
          ],
        },
        { type: "links", items: [{ label: "Read the evidence boundaries", href: "#career-evidence" }] },
      ],
      tone: "warm",
    },
    {
      variant: "comparisonCards",
      id: "career-tradeoffs",
      title: "How to read career test scores and trade-offs",
      label: "Reading results",
      lead: "Read the shape first. An overall SD below 10 indicates a flat profile. Otherwise a lead over 12 points favors exploring one leading interest first. A gap of 12 points or less makes both leaders worth trying. A tie farther down also leaves room for alternatives.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Keep both third-place interests",
              visual: {
                kind: "profile",
                label: "Fictional IRA profile · A and C tie",
                tie: { axes: ["A", "C"], label: "Tie at 50" },
                points: [{ axis: "R", value: 75 }, { axis: "I", value: 100 }, { axis: "A", value: 50 }, { axis: "S", value: 25 }, { axis: "E", value: 25 }, { axis: "C", value: 50 }],
              },
              chips: [{ label: "A 50", tone: "preference" }, { label: "C 50", tone: "preference" }],
              fields: [
                {
                  label: "Read it",
                  text: "Investigative leads Realistic by 25 points. Artistic and Conventional tie at 50. Keep the third-place tie visible instead of treating the reported code as a single instruction.",
                },
                {
                  label: "What it means",
                  text: "Keep both a creative and a structured way of using the same data. Neither disappears because the report displays IRA. A structured checklist and a visual explanation can even be different parts of the same job.",
                },
                {
                  label: "Test it",
                  text: "Turn a small lab dataset into a checklist and then into a one-page visual. Which would you gladly refine? If you like both outputs, look for postings that leave time for both activities.",
                },
              ],
            },
            {
              title: "Good tasks, unworkable shifts",
              visual: {
                kind: "status",
                label: "Activity fit and schedule conflict",
                diagram: { rows: ["Tasks · person / role", "Shifts · requirement / offer", "Qualitative check · no numeric scale"], states: ["Task alignment", "Shift conflict"] },
                items: [{ text: "Enjoys process analysis", tone: "preference" }, { text: "Permanent nights are a deal-breaker", tone: "constraint" }],
              },
              chips: [{ label: "Check the roster", tone: "constraint" }, { label: "Keep the tasks", tone: "preference" }],
              fields: [
                {
                  label: "Read it",
                  text: "A manufacturing role can offer the right problem-solving work and still require permanent nights. A preference for the work does not settle your ability to accommodate the schedule.",
                },
                {
                  label: "What it means",
                  text: "Look for the same work in a different setting before leaving the occupation entirely. If the daytime version still does not appeal, compare adjacent tasks rather than simply changing employers.",
                },
                {
                  label: "Test it",
                  text: "Ask how coverage works after hours and who was called in last month. Ask for the actual frequency of nights and last-minute calls. A phrase like flexible hours can hide either.",
                },
              ],
            },
            {
              title: "A flat profile calls for better evidence",
              visual: {
                kind: "profile",
                label: "Illustration · six scores close together",
                flat: "SD < 10",
                points: [{ axis: "R", value: 50 }, { axis: "I", value: 57 }, { axis: "A", value: 54 }, { axis: "S", value: 50 }, { axis: "E", value: 46 }, { axis: "C", value: 43 }],
              },
              chips: [{ label: "SD < 10", tone: "preference" }, { label: "Check deal-breakers", tone: "constraint" }],
              fields: [
                {
                  label: "Read it",
                  text: "Several interests can be strong at once. Uniformly low scores can also reflect limited exposure to the activities. High-flat results can leave many promising directions; low-flat results can reflect limited exposure or a rough week.",
                },
                {
                  label: "What it means",
                  text: "The sample has tightly grouped mid-range scores. Pick a couple of tasks and compare how you respond to doing them. Start with a task you have actually tried and use your experience as another source of evidence.",
                },
                {
                  label: "Test it",
                  text: "Set two non-negotiable conditions and run a short trial for each remaining role. Keep track of what you would try again before interpreting small differences as a ranking.",
                },
              ],
            },
          ],
          columns: 3,
          variant: "tradeoffs",
        },
        { type: "links", items: [{ label: "Open the career exploration worksheet", href: "/en/career/interest-worksheet" }, { label: "Compare two roles", href: "#sample-comparison" }] },
      ],
    },
    {
      variant: "showcaseGrid",
      id: "career-jobs",
      title: "Eight people, eight ways of working under constraints",
      label: "Documented examples",
      lead: "The biographies show choices people had to make with a budget, a brief, an audience or a technical constraint. Open each portrait for the evidence. The examples describe work, not the person’s test scores.",
      blocks: [
        {
          type: "portraits",
          items: [
            {
              personId: "leonardo-da-vinci",
              evidenceId: "e2",
              interest: "Design under a brief",
              activity: "An altarpiece commission fixed the subject, format and destination Its composition still left room for Leonardo to decide how a viewer would read the scene.",
            },
            {
              personId: "marie-curie",
              evidenceId: "e1",
              interest: "Follow an unexplained reading",
              activity: "Ore gave off more radiation than its uranium content would explain. The Curies separated material and measured the fractions to isolate what was unusual. The procedure let them compare fractions instead of attributing the unexplained result to the original sample as a whole.",
            },
            {
              personId: "florence-nightingale",
              evidenceId: "e1",
              interest: "Make comparisons visible",
              activity: "Nightingale used paired diagrams to show causes of military deaths by month across two years The display made both the time and the cause legible.",
            },
            {
              personId: "benjamin-franklin",
              evidenceId: "e1",
              interest: "Deliver despite disagreement",
              activity: "At the close of the Constitutional Convention, Franklin had a speech read to the delegates It recorded his reservations while urging them to sign the finished document.",
            },
            {
              personId: "ada-lovelace",
              evidenceId: "e2",
              interest: "Work across distance",
              activity: "Lovelace studied mathematics through letters with Augustus De Morgan. Correspondence let her submit a line of reasoning for review without sharing a classroom. For the arrangement to work, she had to put enough of the problem on paper for someone else to respond asynchronously.",
            },
            {
              personId: "charles-darwin",
              evidenceId: "e2",
              interest: "Bring independent work together",
              activity: "After receiving Wallace’s manuscript, Darwin forwarded it to Lyell Lyell and Hooker arranged for material from both researchers to be read at one meeting.",
            },
            {
              personId: "cai-lun",
              evidenceId: "e1",
              interest: "Use available materials",
              activity: "The Book of Later Han records Cai Lun making paper from materials such as bark, worn cloth and fishing nets, then presenting it at court.",
            },
            {
              personId: "james-watt",
              evidenceId: "e1",
              interest: "Separate incompatible needs",
              activity: "Steam needed cooling to condense, while a working cylinder needed to stay warm. Watt put condensation in a separate chamber. Separating the two steps addressed the conflict instead of asking the same part to meet both conditions.",
            },
          ],
        },
        {
          type: "note",
          title: "Do a 30-second work-style check",
          text: "Choose a way of working you would like to borrow and a constraint that would change your answer. Compare both with one real job posting. Write down both in plain language. Rephrase the constraint as a question you can use in an interview, such as how many hours a week are reserved for uninterrupted work.",
        },
        {
          type: "links",
          items: [{ label: "Try a task from a current occupation", href: "#career-trial-jobs" }, { label: "Open the career exploration worksheet", href: "/en/career/interest-worksheet" }],
        },
      ],
    },
    {
      variant: "scoring",
      id: "career-scoring",
      title: "How are the 94 questions scored?",
      label: "Scoring",
      lead: "The 86 scored items produce separate 0–100 scales; the eight context answers stay as categories. Here is a worked example from the work style items. After reversing the relevant answers, the four values are 4, 4, 3 and 5. A valid mean of 4.0 becomes 75 on the test’s internal scale.",
      blocks: [
        {
          type: "formula",
          title: "Worked example · Method autonomy",
          formula: "Scale score = 25 × (valid mean − 1)",
          graphics: {
            reversal: "Item 4 · Reverse 1 to 5",
            profileTitle: "Compare profile shapes",
            profileLabels: ["IRA response pattern", "Industrial engineer profile"],
            profileNote: "Center and scale each vector to compare shape. Work style and conditions do not enter initial interest ranking.",
            compareSlug: "industrial-engineers",
          },
          direct: "Direct",
          reverse: "Reverse",
          mean: "Valid mean",
          unit: "Score",
        },
        {
          type: "cards",
          items: [
            {
              title: "What counts as an answer?",
              text: "Interest scales need at least six of seven answers. A work style or condition scale needs three of four. A selected 3 counts; a skipped or unsure item does not. Treating every unfamiliar activity as a 3 would flatten the profile by putting lack of exposure in the same bucket as neutrality. The minimum-answer rule keeps sparse axes from looking more precise than they are.",
            },
            {
              title: "What generates a career match?",
              text: "The first shortlist uses activity interests. If the profile is flat (SD below 10), treat example routes as trial ideas. Compare schedules, pay and work style separately. A good salary would otherwise be able to push work you dislike to the top of a combined list. Separate views let you see what drew your interest and where the job still fails a real-life check.",
            },
          ],
          columns: 2,
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "743 occupations with interest vectors",
              text: "The matching library has six activity coordinates per occupation. The algorithm compares profile shape: each vector is centered and scaled before comparison.",
            },
            {
              title: "1,046 public occupation profiles",
              text: "English profiles let you verify common tasks, settings, and entry routes. Published profiles have a broader purpose than the vector library; a profile is not a local job opening.",
            },
            {
              title: "A shortlist to investigate",
              text: "The English result starts from reported activity interests. Compare schedule, pay, training, and the way a particular employer runs its team before pursuing an initial suggestion.",
            },
          ],
        },
        { type: "links", items: [{ label: "Read the score-gap ruler", href: "#career-evidence" }] },
      ],
      tone: "warm",
    },
    {
      variant: "stageComparison",
      id: "career-scenario-title",
      title: "Explore a major, a first job or a career change",
      label: "Career decisions",
      lead: "A career test for teens can start a conversation about activities at school. For adults choosing a first job or a career change, use it to shortlist tasks, then revisit training, income and schedule constraints. Longitudinal research shows interests often become more stable in early adulthood. A stable interest profile and a change in suitable jobs can coexist. As expenses or caring responsibilities change, one non-negotiable condition can move an option up or off the list.",
      blocks: [
        {
          type: "trend",
          title: "What stays stable as decisions change?",
          researchTitle: "Research · relative interest stability (ρ)",
          scenarioTitle: "Examples · what to check next",
          source: { label: "Low et al. (2005) · longitudinal meta-analysis", href: "https://pubmed.ncbi.nlm.nih.gov/16187855/" },
          range: [0.40, 0.85],
          ticks: [0.40, 0.55, 0.70, 0.85],
          highlight: { index: 2, label: "Early adulthood" },
          points: [
            { label: "14–15.9", axisLabel: "14–15.9", value: 0.57 },
            { label: "16–17.9", axisLabel: "16–17.9", value: 0.58 },
            { label: "18–21.9", axisLabel: "18–21.9", value: 0.67, ci: [0.66, 0.68] },
            { label: "22–24.9", axisLabel: "22–24.9", value: 0.70 },
          ],
          scenario: [
            { label: "School", detail: "Which project would I do again without being asked?" },
            { label: "First offer", detail: "Who will review my first independent deliverable?" },
            { label: "Career change", detail: "Which parts of my experience carry over at the pay I need?" },
          ],
          caption: "Group-level estimates by age in years, from Low et al. (2005), Table 2. The axis begins at 0.40. Ages 18–21.9 have ρ = 0.67 (95% CI 0.66–0.68). The decision examples are separate from the research.",
        },
        {
          type: "cards",
          items: [
            {
              title: "First offer at 22",
              badge: "Build a portfolio",
              fields: [
                { label: "Same interests", text: "The IRA pattern stays fixed. The person likes analysis and practical testing. The Artistic and Conventional results are tied." },
                {
                  label: "What matters now",
                  text: "Take a role with supervised project work, even if the starting salary is modest. A team that gives interns a whole project and regular feedback may offer more to learn than one with a better title.",
                },
                { label: "What to verify", text: "Ask to see a first-year deliverable and how feedback is given. How long will it be before I can own a small piece of analysis and show the result?" },
              ],
            },
            {
              title: "Career change at 28",
              badge: "Protect income and time",
              fields: [
                { label: "Same interests", text: "The same activities still appeal. The same person can now point to completed projects and has recurring expenses to cover." },
                {
                  label: "What matters now",
                  text: "Try an adjacent role that credits existing process experience and offers dependable hours. Keep the scheduling or process skills already learned and weigh an adjacent role against a full reset.",
                },
                {
                  label: "What to verify",
                  text: "Compare the guaranteed pay and on-call expectations in writing. Check the guaranteed base pay, actual rotation and how often nights change with little notice.",
                },
              ],
            },
          ],
          columns: 2,
          variant: "darkAccent",
          title: "One IRA profile, two decisions",
        },
        {
          type: "cards",
          items: [
            {
              title: "High school or college · A course syllabus",
              text: "Look at the assignments in a CTE course, a college major, or an introductory workshop. Try one before you commit to a pathway. Look for a repeated activity, not just the most exciting elective. Ask an instructor what a typical project requires after the first week.",
            },
            {
              title: "First job · A real onboarding plan",
              text: "Compare an internship and entry-level job. Ask what a new hire is expected to complete after 30, 60 and 90 days. Bring one posting and ask a manager to explain who approves a new hire’s work and what feedback looks like before probation ends.",
            },
            {
              title: "Career change · A transferable skills inventory",
              text: "List outcomes from your last three projects. Match them against current postings and identify what would need retraining. If circumstances have changed, compare your current decisions with the old report. Revisit the test in six to twelve months and record which priorities changed and why.",
            },
          ],
          columns: 3,
          title: "One document to bring to the decision",
        },
        {
          type: "links",
          items: [
            { label: "Use assessments to explore career options", href: "/en/articles/choose-career-using-personality-tests" },
            { label: "Open the career exploration worksheet", href: "/en/career/interest-worksheet" },
          ],
        },
      ],
    },
    {
      variant: "toolsCompare",
      id: "sample-comparison",
      title: "How do you compare jobs and choose an assessment?",
      label: "Job and test comparison",
      lead: "Work from the specific task outward. Try a representative activity, compare teams with the same job title, then confirm any training or licensing requirement before acting on a shortlist. The three checks answer different questions: do I like doing this work, do I like this team’s version of it, and can I enter the occupation? Pick another assessment only after you know what is still unclear.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Industrial engineer",
              interestCode: ["C", "I", "R"],
              fields: [
                { label: "Daily task", text: "Measure where a handoff slows production. Start with the boundary between two people, machines or teams." },
                { label: "Try this", text: "Sketch a process map and mark one bottleneck to test. Include a test that could disprove your first explanation." },
                { label: "Ask on the job", text: "How often are engineers expected on the production floor?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/industrial-engineers" },
            },
            {
              title: "Operations research analyst",
              interestCode: ["I", "C"],
              fields: [
                { label: "Daily task", text: "Compare staffing options under a hard constraint. Set a staffing minimum and a coverage window before you start." },
                { label: "Try this", text: "Show when a two-shift schedule stops meeting demand. Add one scenario where a late arrival breaks the plan." },
                { label: "Ask on the job", text: "Who decides which constraints the model must honor?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/operations-research-analysts" },
            },
            {
              title: "Logistician",
              interestCode: ["C", "E", "I"],
              fields: [
                { label: "Daily task", text: "Reconcile an inbound shipment and a backlog. Distinguish a missed receiving scan from a real stock delay." },
                { label: "Try this", text: "Use three days of mock logs to explain a late order. Record one piece of evidence that would change your explanation." },
                { label: "Ask on the job", text: "What changes in a peak week?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/logisticians" },
            },
            {
              title: "Data scientist",
              interestCode: ["I", "C"],
              fields: [
                { label: "Daily task", text: "Define a measure before validating a model. Spell out which observations you would exclude and why." },
                { label: "Try this", text: "Write one success criterion and one way it could mislead. Use a small public dataset and write what you would check next." },
                { label: "Ask on the job", text: "How much work is investigation versus reporting?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/data-scientists" },
            },
            {
              title: "Technical writer",
              interestCode: ["C", "A", "I"],
              fields: [
                { label: "Daily task", text: "Turn a technical workflow into usable instructions. Start with an operation you can try on a public tool." },
                { label: "Try this", text: "Write a short guide with a prerequisite and a recovery step. Include a concrete error case and a way to undo it." },
                { label: "Ask on the job", text: "Who verifies that the instructions work?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/technical-writers" },
            },
            {
              title: "HR specialist",
              interestCode: ["E", "C", "S"],
              fields: [
                { label: "Daily task", text: "Plan a recruiting handoff while limiting access to records. Keep interview coordination separate from restricted records." },
                { label: "Try this", text: "Make a mock handoff checklist with an owner per step. Assign an owner and deadline to each handoff." },
                { label: "Ask on the job", text: "How much time goes to scheduling, interviewing and documentation?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/human-resources-specialists" },
            },
            {
              title: "Occupational therapist",
              interestCode: ["S", "I"],
              fields: [
                { label: "Daily task", text: "Review barriers to everyday activities in a case description. Describe one activity and the context it takes place in." },
                {
                  label: "Try this",
                  text: "List three observations for a fictional case. Leave treatment to qualified clinicians. Include one question for the person or caregiver; do not propose a treatment.",
                },
                { label: "Ask on the job", text: "How is time split between sessions and documentation?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/occupational-therapists" },
            },
            {
              title: "Physical therapist",
              interestCode: ["S", "I", "R"],
              fields: [
                { label: "Daily task", text: "Track mobility and functional goals in a role description. Separate what you can observe from the goal the client describes." },
                { label: "Try this", text: "Make a mock observation sheet with no treatment advice. Use a fictional scenario and name the information you still need." },
                { label: "Ask on the job", text: "How much time can a clinician spend on notes after each visit?" },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/physical-therapists" },
            },
          ],
          columns: 4,
          variant: "jobs",
          title: "Try one of eight real job tasks",
          caption: "Each card links to an occupation profile. Use public or mock materials for a 15-minute trial.",
        },
        {
          type: "cards",
          items: [
            {
              title: "Process analyst · rapid improvement team",
              fields: [
                { label: "Weekly rhythm", text: "Several short floor visits and a one-week turnaround. Responding to a line change can replace the day’s original plan." },
                { label: "What to check", text: "Check if you enjoy reacting to issues and coordinating fixes aloud. You will get faster feedback, along with more interruptions." },
                { label: "Ask the manager", text: "How often did last week’s plan change, and who covered the rush work? Ask who rotates into urgent coverage and how often." },
              ],
            },
            {
              title: "Process analyst · internal research team",
              fields: [
                { label: "Weekly rhythm", text: "Longer analysis blocks with a monthly briefing. The team protects time for investigating issues and needs a written decision brief." },
                { label: "What to check", text: "Check whether digging into one issue for several weeks sounds rewarding. The results are slower to arrive; ask how often you get feedback." },
                { label: "Ask the manager", text: "Who supplies the raw data and how often do urgent requests interrupt? Check which interruptions are normal versus unusual." },
              ],
            },
          ],
          columns: 2,
          variant: "compare",
          title: "Same job title, different working week",
        },
        {
          type: "cards",
          items: [
            {
              title: "Occupational therapist",
              fields: [
                { label: "Who they work with", text: "People whose daily activities are hard to perform. The setting could be a home, a school or a clinic." },
                { label: "Typical work", text: "Observe barriers in self-care, school or work routines. The activity and surrounding barriers are both relevant." },
                { label: "Entry requirements", text: "Check accredited education and licensing for your jurisdiction. Use the local regulator for binding information." },
                { label: "Ask a practitioner", text: "How much work happens in clinics, schools or homes? Ask what the general profile leaves out about this team." },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/occupational-therapists" },
            },
            {
              title: "Physical therapist",
              fields: [
                { label: "Who they work with", text: "People working toward better movement or physical function. The setting determines both tasks and who is on the team." },
                { label: "Typical work", text: "Observe walking and mobility, set functional goals and document progress. Documenting physical function is part of day-to-day work." },
                { label: "Entry requirements", text: "Confirm the relevant professional degree and licensing requirements. Check local requirements before assuming a training route transfers." },
                { label: "Ask a practitioner", text: "How many appointments and handoffs are typical each day? Ask how urgent or complex cases alter the usual schedule." },
              ],
              link: { label: "Read the occupation profile", href: "/en/career/jobs/physical-therapists" },
            },
          ],
          columns: 2,
          variant: "compare",
          title: "Occupational therapy vs. physical therapy",
        },
        {
          type: "featureLink",
          item: { label: "Read the full OT and PT comparison", href: "/en/career-compare/occupational-therapists-vs-physical-therapists" },
          description: "Compare shared settings, distinct responsibilities and entry routes.",
        },
        {
          type: "table",
          title: "Which of these four tests answers your question?",
          columns: ["Tool", "Use it to explore", "Length and time"],
          rows: [
            ["Career94", "Compare tasks, work routines and job conditions.", "94 · 12–15 min"],
            [{ label: "Holland 60", href: "/en/tests/holland-career-interest-test-riasec" }, "Identify the activities you want more of.", "60 · about 8 min"],
            ["MBTI personality test", "Reflect on preferences in communication and decisions.", "93 or 144 · 10 or 15 min"],
            ["Big Five", "Explore behavior across five continuous dimensions.", "90 · about 11 min"],
          ],
        },
        { type: "links", items: [{ label: "Compare career assessments", href: "/en/career/tests#career-tests-comparison" }] },
      ],
    },
    {
      variant: "steps",
      id: "career-start",
      title: "Start the free career test in four steps",
      label: "How to take it",
      lead: "Allow about 12–15 minutes. No account is needed. Answer for your usual preference and skip activities you are unsure about.",
      blocks: [
        {
          type: "cards",
          items: [
            { title: "Answer the first item", text: "Pick a response on this page to continue from question 2. An existing draft will take you back to your progress." },
            { title: "Skip if unsure", text: "Use the skip option rather than guessing. A skip is excluded from the average." },
            {
              title: "Get your free results",
              text: "See your six interest scores and take the shortlist as a starting point. Pick one suggested activity to investigate before comparing job titles.",
            },
            { title: "Check work conditions", text: "Open the optional in-depth report if you want individual work style and a plan." },
          ],
          columns: 4,
          variant: "steps",
        },
        { type: "start" },
      ],
      tone: "dark",
    },
    {
      variant: "evidenceBoundary",
      id: "career-evidence",
      title: "Can you trust a career personality assessment?",
      label: "Evidence and limits",
      lead: "Career94 captures self-reported preferences in this question set. A work style score of 75 on method autonomy sits toward one end of the scale. It does not tell you how much better you would perform there. Use the ruler only for the top two interest scores. Reliability asks whether results are consistent. Validity asks whether the evidence supports a specific decision. The work-style scales describe how you answered this questionnaire; the gap ruler below is specific to interests.",
      blocks: [
        {
          type: "scoreBands",
          title: "Interest score gaps · 0–100",
          marker: 25,
          markerLabel: "IRA · I leads R by 25",
          breakLabel: "Axis break · 0–25 enlarged",
          bands: [
            {
              end: 5,
              label: "≤5 · Keep both",
              text: "The scores are close. Check both activities in your recent experience. A recent project can make one task easier to picture than another. Recheck with comparable examples.",
            },
            {
              end: 12,
              label: ">5 to 12 · Try both",
              text: "If your six scores are not flat, trial both leading activities. Give each trial the same time and note which activity you wanted to continue.",
            },
            {
              end: 100,
              label: ">12 · Start with the leader",
              text: "Try the top activity first. Keep the next one in view as a possible second task. The runner-up may still be a frequent activity in a role you want to explore.",
            },
          ],
          caption: "These are trial-order rules, not error bars or statistical significance. Flat profiles call for checking conditions first. The cutoffs do not apply to work style.",
        },
        {
          type: "cards",
          items: [
            {
              title: "What the result can help with",
              badge: "Use it to generate questions",
              fields: [
                {
                  label: "Interpretation",
                  text: "Reliability concerns consistency; validity concerns the evidence for a specific use. Career94 has no published population norms. External RIASEC research is framework context. An external study can support a general idea without validating the report for hiring, admissions or a particular occupation.",
                },
                {
                  label: "Work style",
                  text: "If you favor autonomy, ask which methods are prescribed, who approves changes and what you can decide. Ask whether the team can name a recent instance when an analyst could choose how to work.",
                },
                {
                  label: "Follow-up",
                  text: "Use the leading interests to pick a task and make something you can discuss. Remember that preferring a task and completing it well are separate observations.",
                },
              ],
            },
            {
              title: "What needs independent evidence",
              badge: "Check the role separately",
              fields: [
                { label: "Skill", text: "Check work samples, training, credentials and feedback for skills. Use the education or licensing authority for regulated jobs." },
                {
                  label: "Pay and availability",
                  text: "Ask employers about actual salary, shifts and work authorization where relevant. Check pay and shifts on a current posting, then confirm what is guaranteed in writing.",
                },
                {
                  label: "High-stakes choices",
                  text: "Compare the cost of training and realistic alternatives before enrolling or leaving a role. Get a second perspective from a practitioner or counselor who knows the practical constraints.",
                },
              ],
            },
          ],
          columns: 2,
          variant: "evidence",
        },
        { type: "links", items: [{ label: "Reliability and validity", href: "/en/reliability-validity" }, { label: "See the scoring method", href: "#career-scoring" }] },
      ],
    },
    {
      variant: "actionPlan",
      id: "career-seven-days",
      title: "Does career fit predict satisfaction or performance?",
      label: "Evidence and a seven-day plan",
      lead: "Interest fit helps, but it leaves much of job satisfaction unexplained. Use a week to test the actual activity and verify the working conditions before you apply, enroll or decide to switch. Spend the week gathering observations you could show someone else: two samples of your work and a few verified facts from specific employers. Interest is one input to that decision.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Interest fit and job satisfaction",
              text: "Hoff et al. (2020) pooled 105 studies (39,602 people). The corrected correlation with overall job satisfaction was ρ = 0.19, 95% CI [0.16, 0.21]. Ask about the daily conditions a correlation cannot settle.",
              link: { label: "Hoff et al. · meta-analysis", href: "https://www.sciencedirect.com/science/article/pii/S0001879120301287" },
              badge: "105 studies · 39,602 people",
              visual: { kind: "bars", label: "Overall job satisfaction · corrected ρ", maximum: 0.50, values: [{ label: "Interest fit", value: 0.19, ci: [0.16, 0.21] }] },
            },
            {
              title: "Interest fit and job performance",
              text: "In Nye et al. (2012), baseline direct interests correlated 0.20 with performance in employee samples; person–environment interest congruence correlated 0.36. Both account for indirect range restriction and criterion unreliability. The 0.16 difference is not an estimated benefit of adding Career94 work style scores.",
              link: { label: "Nye et al. · meta-analysis", href: "https://pubmed.ncbi.nlm.nih.gov/26168474/" },
              badge: "Work performance · employee samples",
              visual: {
                kind: "bars",
                label: "Performance · corrected ρ",
                maximum: 0.50,
                values: [
                  { label: "Direct interest score", shortLabel: "Direct interest", value: 0.20, tone: "warm" },
                  { label: "Person–environment interest congruence", shortLabel: "Interest fit", value: 0.36 },
                ],
              },
            },
          ],
          columns: 2,
        },
        {
          type: "cards",
          items: [
            {
              title: "Read real postings",
              badge: "Days 1–2",
              fields: [
                { label: "Do", text: "Pick five postings for each of two roles. Pick roles in the locations where you could actually work." },
                { label: "Keep", text: "A list of recurring duties and your deal-breakers. Note which postings specify nights, travel, training or credentials." },
                { label: "Check", text: "Mark unstated conditions as questions. Copy the wording so you can distinguish an assumption from a written requirement." },
              ],
            },
            {
              title: "Try two tasks",
              badge: "Days 3–4",
              fields: [
                {
                  label: "Do",
                  text: "Compare mock schedules for operations research and map a handoff for industrial engineering. Set a fifteen-minute timer for each task and use comparable mock inputs.",
                },
                { label: "Keep", text: "Two tiny work samples and the part you wanted to keep doing. Write down both the step you looked forward to and the one you would rather hand off." },
                { label: "Check", text: "Ask someone to identify the main trade-off in each. Can someone follow your reasoning without you explaining all the missing steps?" },
              ],
            },
            {
              title: "Talk to practitioners",
              badge: "Days 5–6",
              fields: [
                { label: "Do", text: "Ask one person in each role about last week’s routine. Ask for one recent example, such as what changed on a busy day." },
                { label: "Keep", text: "One concrete example of workload and time pressure per job. Record how often the situation occurs and what happens on a normal week." },
                { label: "Check", text: "Ask whether their experience is common across employers. Look for variation across teams before treating one person’s experience as a rule." },
              ],
            },
            {
              title: "Choose the next step",
              badge: "Day 7",
              fields: [
                { label: "Do", text: "Compare your notes against your schedule and minimum pay. Put the work samples, conditions and practitioner notes on one page." },
                { label: "Keep", text: "One decision per role: pursue, try a different team or set it aside. Write down a next action small enough to finish this week." },
                { label: "Check", text: "Write down which observation changed your decision. Choose based on a task observation and a verified condition, not the test result alone." },
              ],
            },
          ],
          columns: 4,
          variant: "days",
          title: "Seven days to make a better shortlist",
        },
        {
          type: "cards",
          items: [
            {
              title: "Bring one page to an advisor",
              fields: [
                { label: "Bring", text: "Summarize your results, two deal-breakers, and one work sample." },
                { label: "Ask", text: "Which routine part of this job does my sample overlook?" },
                { label: "Act", text: "Decide whether to revise the sample, meet a second practitioner, or check an entry route." },
              ],
            },
            {
              title: "Ask a practitioner to challenge the plan",
              fields: [
                { label: "Bring a live posting", text: "Highlight one task you tried and one condition you have not confirmed with the employer." },
                { label: "Ask for a real example", text: "What happened the last time this task took longer than expected, and who had to adjust their work?" },
                { label: "Commit to one check", text: "Arrange another trial or interview; if the condition is fixed and rules out the role, look for a different setting." },
              ],
            },
          ],
          columns: 2,
          variant: "workshop",
        },
        {
          type: "links",
          items: [
            { label: "Open the career exploration worksheet", href: "/en/career/interest-worksheet" },
            { label: "Test an internal move with one real task", href: "/en/articles/internal-transfer-try-one-task" },
            { label: "View the sample report", href: "/en/reports/samples/career94", purpose: "careerSample" },
          ],
        },
      ],
    },
    {
      variant: "faq",
      id: "assessment-faq",
      title: "Free career test FAQs",
      label: "FAQs",
      lead: "Get practical answers about the report, score interpretation, and using the test at different ages.",
      blocks: [],
    },
  ],
  faq: [
    {
      question: "Is the career test free, including results?",
      answer: "Yes. Start without an account and get the complete interest report on submission. Work style details, conditions and the action plan are optional. If offered at the standard U.S. price, it is a US$2.99 one-time purchase. You do not need to buy the full in-depth layer to see your core interest results. The offer and currency are shown on the result page.",
    },
    {
      question: "What career is right for me?",
      answer: "Use the report to choose tasks worth trying. Compare two current postings and try one representative task in each. The best next move may be a different team in the same occupation. If you are switching jobs, compare an adjacent role as well as a new field. Confirm what tasks make up most of the week.",
    },
    {
      question: "Is this a career aptitude test?",
      answer: "People sometimes use that term for a career quiz. Career94 asks what you enjoy and how you prefer to work. It does not test ability, determine eligibility, or predict a hiring decision. Check ability using samples, experience, coursework or skill assessments. An interest score cannot substitute for a required credential.",
    },
    {
      question: "Can I use it as a career test for teens?",
      answer: "Yes, for exploration. Try a course project or club activity that matches one interest, then compare it with a second. For college or training decisions, review the curriculum with an advisor. A teen can compare activities in class, CTE or an after-school project. A test is one input to a conversation with an advisor or family member.",
    },
    {
      question: "Do work style or salary change the first career matches?",
      answer: "No. Initial recommendations use the six activity interests. Compare work style, training time, guaranteed pay and scheduling afterward. A good job match on tasks may still need nights you cannot cover. Search for a different team before discarding the whole direction.",
    },
    {
      question: "What if my leading scores tie or all six are close?",
      answer: "Try both tied interests. If the overall standard deviation is under 10, work from sample tasks and rule out unacceptable conditions instead of forcing a ranking. For uniformly low scores, try activities you have not encountered before interpreting the profile. For uniformly high scores, compare a few roles using real constraints.",
    },
    {
      question: "How does Career94 differ from Holland, MBTI or Big Five?",
      answer: "Career94 adds work routines, conditions and current constraints to the activity questions. Holland 60 focuses on activities. MBTI and Big Five describe different aspects of personality for reflection. For a narrower interest question, use Holland 60; for routine and conditions use Career94. Choose a personality tool only if the unanswered question is about personality.",
    },
    {
      question: "Can I resume and keep my report?",
      answer: "The same tab can usually restore a draft after a refresh. Closing the tab or changing devices can lose it. Submitted answers are scored on the server and are not public. Save the free report before leaving with a screenshot or printout. Use the recovery instructions on the result page if you paid to unlock the in-depth report.",
    },
  ],
  closing: {
    title: "Find one career direction worth testing",
    subtitle: "Take 94 questions and see your six interest scores, three-letter code and initial career directions free when you finish.",
    trustBadges: ["No sign-up", "Full interest report free", "Optional one-time upgrade"],
  },
} satisfies Career94FlagshipContent;
