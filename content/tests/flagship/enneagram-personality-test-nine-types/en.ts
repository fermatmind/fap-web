import type { ProfileLandingContent, Three, ProfileExample, FlagshipLink } from "../schema";
import { englishSampleScores as scores } from "@/lib/enneagram/publicSample";

const names = ["Standards", "Care", "Success", "Identity", "Insight", "Security", "Options", "Agency", "Peace"] as const;
const counts = [15, 9, 10, 13, 8, 17, 15, 8, 10] as const;
const hub = "/en/personality/enneagram";
const types = [
  {
    title: "Standards · The Reformer",
    center: "Gut (Body)", drive: "You want to get things right and dread letting a known mistake slip through.",
    text: "The proposal has been approved. You’re still fixing an error nobody else noticed.",
    distinction: "Type 3 may redo the work too, especially if the mistake could change how people judge the result.",
    question: "Would you fix it if nobody checked or knew it was yours?",
    link: { label: "Explore Type 1", href: hub + "/type-1" },
  },
  {
    title: "Care · The Helper",
    center: "Heart", drive: "You want to feel needed and worry about losing your connection with someone.",
    text: "You’re exhausted, but one look at a friend’s face and you offer to take over.",
    distinction: "Type 9 might also say yes. Helping can bring Type 2 closer to a friend, while Type 9 may want to avoid an awkward refusal.",
    question: "Your friend finds someone else. Do you feel relieved or a little disappointed?",
    link: { label: "Explore Type 2", href: hub + "/type-2" },
  },
  {
    title: "Success · The Achiever",
    center: "Heart", drive: "You want your work to count and fear being underestimated.",
    text: "On a new team, you ask which accomplishments get noticed.",
    distinction: "Type 8 may volunteer too. Type 3 might see a chance to prove themselves, while Type 8 wants a say in the outcome.",
    question: "Would you take charge if you had full control but got no credit?",
    link: { label: "Explore Type 3", href: hub + "/type-3" },
  },
  {
    title: "Identity · The Individualist",
    center: "Heart", drive: "You want people to understand how you really feel and worry they’ll misread you.",
    text: "The party is in full swing, but you can’t shake the feeling that nobody understood what you just said.",
    distinction: "Type 5 may step away too. Type 4 might hope someone understands, while Type 5 may need space to think.",
    question: "If a friend put your feelings into words, would you still want to leave?",
    link: { label: "Explore Type 4", href: hub + "/type-4" },
  },
  {
    title: "Insight · The Investigator",
    center: "Head", drive: "You want to understand the problem and dread having to answer before you’re ready.",
    text: "Someone asks for your opinion as the notes arrive. You want half an hour alone with them.",
    distinction: "Type 6 also checks the facts. Type 5 may want to work it out independently, while Type 6 looks for a backup if things go wrong.",
    question: "If someone else took responsibility, would you still want to work through it yourself?",
    link: { label: "Explore Type 5", href: hub + "/type-5" },
  },
  {
    title: "Security · The Loyalist",
    center: "Head", drive: "You want dependable support and worry about being left on your own in a crisis.",
    text: "The trip is booked. You’re still checking how to get home if the last train is cancelled.",
    distinction: "Type 1 checks plans against a standard. Type 6 may be asking what happens if the plan falls apart.",
    question: "If everything met the rules but you had no backup, could you relax?",
    link: { label: "Explore Type 6", href: hub + "/type-6" },
  },
  {
    title: "Options · The Enthusiast",
    center: "Head", drive: "You want room to explore and worry about getting stuck on one path.",
    text: "As soon as work gets repetitive, you start thinking about three new projects.",
    distinction: "Type 3 also seeks new projects. Type 7 may prize the freedom to explore, while Type 3 focuses on what they can deliver.",
    question: "Would you sign up for the same reward if you couldn’t change course for six months?",
    link: { label: "Explore Type 7", href: hub + "/type-7" },
  },
  {
    title: "Agency · The Challenger",
    center: "Gut (Body)", drive: "You want a say in decisions that affect you and resist having someone else make them for you.",
    text: "A colleague promises a deadline on your behalf. You ask to reopen the discussion.",
    distinction: "Type 1 might challenge an unfair process. Type 8 may care most about who has the final say.",
    question: "Would you feel less angry if you’d been consulted, even with the same deadline?",
    link: { label: "Explore Type 8", href: hub + "/type-8" },
  },
  {
    title: "Peace · The Peacemaker",
    center: "Gut (Body)", drive: "You want to stay connected and fear that a disagreement will drive you apart.",
    text: "You say “Anywhere’s fine” about dinner. On the way home, you realize you’re upset.",
    distinction: "Type 2 might give way to make someone feel cared for. Type 9 may simply want the argument to end.",
    question: "If everyone welcomed other ideas, what would you have suggested?",
    link: { label: "Explore Type 9", href: hub + "/type-9" },
  },
] as const;
type ReadingExample = ProfileExample & { result: string; signal: string; link: FlagshipLink };
const cases: Three<ReadingExample> = [
  {
    title: "Close pair",
    source: "Fixed sample",
    scores,
    result: "Types 5 and 1",
    signal: "Only 1.45 points apart",
    reading: "Type 5 just leads Type 1, with Type 9 close behind. Staying quiet could give you time to think, prevent a mistake or spare someone public embarrassment.",
    action: "Think of a meeting when you held back. Would another half hour, a correction or a chance to speak privately have helped you speak up?",
    link: { href: "/en/reports/samples/enneagram", label: "Open the full sample report" },
  },
  {
    title: "Clear lead",
    source: "Illustration",
    scores: [54, 85, 48, 39, 56, 50, 42, 46, 58],
    result: "Type 2 leads",
    signal: "27 points ahead of Type 9",
    reading: "Type 2 scores 85. A recent caregiving role can make examples of helping easier to recall. The score alone can’t separate duty from a wish to be needed.",
    action: "Compare a day on duty with a day off. Do you offer help unprompted? When someone says it’s covered, do you feel relieved or disappointed?",
    link: { href: hub + "/type-2", label: "Explore what being needed means for Type 2" },
  },
  {
    title: "Close cluster",
    source: "Illustration",
    scores: [63, 62, 60, 62, 61, 59, 60, 61, 60],
    result: "All nine at 59–63",
    signal: "Four points from low to high",
    reading: "All nine scores sit above 50. Several concerns may coexist, or you may have pictured different situations. A tendency to agree with statements, called acquiescence bias, can also contribute. The pattern alone can’t tell you which.",
    action: "When did you give up some security to keep your options open? Look for a time you chose the opposite. What changed?",
    link: { href: "#enneagram-science", label: "Test an idea with a seven-day journal" },
  },
];
const preview = {
  type: "profilePreview",
  scores,
  names,
  caption: "Types 1–9 share a 0–100 scale. The green line connects the scores. Amber marks the leading pair.",
} as const;
export const enneagramEn = {
  locale: "en",
  swipe: "Swipe to compare all columns",
  hero: {
    breadcrumb: {
      label: "Breadcrumb",
      home: { label: "Home", href: "/en" },
      tests: { label: "Tests", href: "/en/tests" },
    },
    eyebrow: null,
    primaryLabel: "Start the free 105-question test",
    title: "Free Enneagram Test —",
    titleSuffix: { prefix: "", text: "Discover Your Complete" },
    subtitle: "9-Type Motivation Profile.",
    subtitlePlacement: "inside",
    intro:
      "What drives your choices at work, in relationships and under stress? Rate 105 statements on a five-point scale to explore nine motivations and their underlying fears. Each score runs from 0 to 100, with 50 as the neutral midpoint. See your top types and compare close scores for free. The full report is an optional one-time purchase.",
    secondaryCta: { label: "Explore the nine types", href: "#trio-exploration" },
    trustBadges: ["All nine scores free", "About 12 minutes", "No sign-up or email"],
  },
  chapters: [
    {
      id: "trio-results",
      label: "Why take the test?",
      title: "What can an Enneagram test tell you?",
      aliases: ["scored-report-example", "trio-report-view"],
      lead: "The Enneagram offers nine ways to think about what keeps drawing you to the same choices. In about 12 minutes, you can rate 105 statements and see all nine scores and your leading candidates free, without an account.",
      variant: "profilePreview",
      blocks: [
        preview,
        {
          type: "cards", columns: 1,
          caption: "You change jobs and still find yourself taking on other people’s work. At home, “I’ll do it” comes out before you can stop yourself. What worries you about leaving it to someone else?",
          items: [
            { title: "Find the concern behind a habit", text: "Revising a draft, saying yes or keeping quiet can serve different purposes. Are you protecting a standard, a relationship, a sense of certainty or the energy you have left?" },
            { title: "Spot a pattern across settings", text: "A colleague asks for an update. Your partner asks when you’ll be home. Both feel like pressure. Try asking, “Do you need me to act now, or would an estimate help?” You may want autonomy while they want a plan." },
            { title: "Check the explanations against experience", text: "Each score has its own 0–100 scale. Look for moments that fit the leading ideas. Set aside explanations you rarely recognize in your own life." },
            { title: "Find what would change your mind", text: "In the sample, Type 5 (58.30) leads Type 1 (56.85) by just 1.45 points. Would ten minutes alone to think or a clear definition of “done” make it easier to speak up?" },
          ],
        },
      ],
    },
    {
      id: "what-it-is",
      label: "Why ask about motivation?",
      title: "What is an Enneagram test?",
      tone: "warm",
      aliases: ["how-it-works", "trio-insight", "trio-insight-heading", "trio-explorer-panel"],
      lead: "An Enneagram test is a self-report questionnaire about the concerns that shape your decisions. The traditional model groups nine types into three centers. The Gut center focuses on autonomy and boundaries, the Heart on connection and worth, and the Head on safety and uncertainty. FermatMind uses 105 five-point ratings to score each type separately so you can compare explanations against your experience.",
      variant: "allocation",
      blocks: [
        { type: "allocation", counts, labels: names,
          history: {
            id: "enneagram-timeline",
            title: "A short history of the Enneagram, from diagram to questionnaire",
            paragraphs: [
              { before: "In the early twentieth century, George Gurdjieff used a nine-point diagram to describe processes of change. Its points had yet to represent today’s ", link: { label: "nine personality types", href: hub }, after: ". Oscar Ichazo later linked the points to recurring patterns of thought. Claudio Naranjo studied with him in Arica, Chile, in 1970 and developed psychological descriptions of those patterns. Don Riso’s 1987 book Personality Types described all nine types in detail. Riso later worked with Russ Hudson to develop the model further." },
              { before: "Two people can agree that they check their work carefully. One fears making a mistake, the other letting someone down. An ", link: { label: "Enneagram questionnaire", href: "/en/articles/enneagram-personality-test-explained" }, after: " uses several statements to explore the difference. Researchers then ask whether responses are consistent and whether the scales distinguish the proposed motivations. In 2021, Hook and colleagues found mixed evidence across 104 independent samples." },
            ],
            events: [
              { year: "1970", title: "Arica, Chile", text: "Naranjo studies with Ichazo", source: { label: "History of the symbol", href: "https://www.enneagraminstitute.com/the-traditional-enneagram/" } },
              { year: "1987", title: "Don Riso", text: "Personality Types", source: { label: "Author biography", href: "https://www.enneagraminstitute.com/remembering-don-riso/" } },
              { year: "1997", title: "Riso & Hudson", text: "Found the Enneagram Institute", source: { label: "About the Institute", href: "https://www.enneagraminstitute.com/about/" } },
              { year: "2004", title: "Newgent et al.", text: "RHETI study", source: { label: "Read the study", href: "https://eric.ed.gov/?id=EJ699124" } },
              { year: "2021", title: "Hook et al.", text: "104 independent samples", source: { label: "Read the review", href: "https://doi.org/10.1002/jclp.23097" } },
              { year: "Today", title: "FermatMind", text: "105 ratings", source: { label: "See the calculation", href: "#trio-method" } },
            ],
            caption: "From a diagram to self-report scales. Select a milestone to read its source.",
            comparison: {
              title: "What does a five-point rating capture that a forced choice misses?",
              lead: "Suppose you always check a draft before sending it. Asked to choose between missing a mistake and letting someone down, you pick the first. How much did the second matter?\nEach forced choice on the earlier 144-item form records a preference between two statements. The 105-item form uses a 5-point Likert scale so you can endorse both concerns, one or neither.",
              statements: ["I worry about missing an error", "I worry about letting someone down"],
              caption: "Illustrative wording. The first format records one choice. The second records two separate ratings.",
              note: "Does Type 6 have an advantage with 17 items to Type 5’s eight?",
              explanation: "The count alone gives no automatic advantage. Each item appears once here under its primary type, but it can contribute to several scores. Each weighted sum is divided by the sum of the absolute weights for that type, then converted to a score from 0 to 100. This adjusts for different totals without establishing equal precision.",
              meaning: "What do the nine scores mean?",
            },
            scoring: { label: "scoring rules", href: "#trio-method" },
          },
        },
      ],
    },
    {
      id: "trio-exploration",
      label: "Why might two people do the same thing?",
      title: "What are the nine Enneagram types?",
      aliases: ["trio-matrix-heading"],
      lead: "A colleague asks you to cover a rush job. You mean to say no but hear yourself say yes. Are you worried about seeming uncaring, starting an awkward conversation or looking incapable? Those concerns might point to Types 2, 9 or 3. You can feel all three. If your colleague would understand and nobody would question your ability, would you still take it on?",
      variant: "categoryGrid",
      blocks: [{ type: "categoryGrid", items: types, counts }],
    },
    {
      id: "enneagram-model",
      label: "How do the nine types relate?",
      title: "How do core type, wings and stress lines fit together?",
      tone: "warm",
      variant: "relationshipMap",
      lead: "A core type describes a motivation that recurs across settings. Neighbors and connecting lines on the circle suggest how it might show up differently. The diagram illustrates traditional hypotheses. Your questionnaire scores measure how you rated the statements.",
      blocks: [
        {
          type: "relationshipMap",
          notes: [
            {
              label: "How to read the nine-point diagram",
              text: "Types 1 through 9 sit around a circle, so 9 and 1 are neighbors too. In traditional theory, the types on either side of the core type are possible wings. Type 5 sits between 4 and 6, so its possible wings are 5w4 and 5w6. The lines across the circle connect it to 7 and 8.",
            },
            {
              label: "How would 5w4 and 5w6 approach the same research question?",
              text: "Both want to understand it first. One reader drafts an original interpretation and asks whether it captures a personal insight. Another checks an independent source and tests the weakest assumption. The first illustrates 5w4, the second 5w6. Either person could use both strategies.",
            },
            {
              label: "Which points are wings and which are connected by lines?",
              text: "Traditional accounts link a stressed Type 5’s task switching with Type 7 and a more confident Type 5’s decisiveness with Type 8. Stress and growth lines are hypotheses. Curiosity can flourish when you feel safe, and pressure can make you more forceful.",
            },
          ],
        },
        { type: "note", title: "Why isn’t the runner-up automatically a wing?", text: "Type 5 scores 58.30 and Type 1 scores 56.85. Both deserve a look, but they aren’t neighbors on the circle. Even if the second type were adjacent, rank alone couldn’t establish a wing." },
        { type: "links", items: [{ href: "/en/articles/enneagram-wings-vs-stress-arrows", label: "Compare wings and stress arrows" }] },
      ],
    },
    {
      id: "profiles",
      label: "What changes when scores cluster?",
      title: "How do I read my Enneagram results?",
      lead: "Compare the two highest scores, then look at the spread across all nine. Each chart lists Types 1–9 on the same 0–100 scale. The dashed line marks 50. Only the first chart comes from the fixed public sample. The other two illustrate possible patterns.",
      variant: "profileCases",
      blocks: [
        { type: "profileCases", cases },
        {
          type: "note", title: "When should I read two scores together?",
          text: "In the sample, Type 5 scores 58.30 and Type 1 scores 56.85. This form suggests reading the pair together when the raw intensity margin is under 0.15, equivalent to a gap under 3.75 points before rounding. Ask what would have changed a recent decision.",
        },
        {
          type: "note", title: "Check the rest of the profile.",
          text: "Type 2 scores 39.93, Type 3 scores 39.57 and Type 6 scores 39.71. Look for counterexamples. When you last checked a fact, did reassurance settle the matter, or did you need to work it out yourself? A low score can help narrow your search without ruling a motivation out.",
        },
        { type: "links", items: [{ href: "/en/articles/enneagram-type-5-vs-9", label: "why Types 5 and 9 might both stay quiet" }] },
      ],
    },
    {
      id: "history",
      label: "Does double-checking always mean you fear mistakes?",
      title: "Can a historical figure’s actions reveal their Enneagram type?",
      tone: "warm",
      lead: "No. Li Shizhen revised his manuscript several times. Shen Kuo compared different ways to support a magnetic needle. Both checked details carefully. The records tell us what they did, but we can’t tell whether the same concerns usually drove them.",
      variant: "portraits",
      blocks: [
        {
          type: "portraits",
          items: [
            {
              personId: "li-shizhen",
              evidenceId: "e1",
              interest: "Checking sources",
              activity: "Li Shizhen drew on earlier texts and direct observation, revising his manuscript several times.",
              alternatives: "You might reread a source late at night to understand the reasoning or to catch mistakes before publication.",
              prompt: "You’ve fixed the error. Would you stop if you still didn’t understand the reasoning?",
            },
            {
              personId: "du-fu",
              evidenceId: "e1",
              interest: "Looking beyond home",
              activity: "Du Fu described wind tearing off his thatch and rain leaking in, then imagined shelter for others in need.",
              alternatives: "Writing about hardship could help you press for change or help others feel understood.",
              prompt: "If nothing could change for now, who would you still write for?",
            },
            {
              personId: "sima-qian",
              evidenceId: "e1",
              interest: "Unfinished work",
              activity: "In his letter to Ren An, Sima Qian discussed his unfinished work and the importance of preserving it.",
              alternatives: "Returning to a project after a setback might honor a promise or give you a sense of control.",
              prompt: "Would you finish it yourself if nobody was waiting?",
            },
            {
              personId: "li-bai",
              evidenceId: "e1",
              interest: "Reimagining solitude",
              activity: "In Drinking Alone by Moonlight, Li Bai invites the moon and his shadow to join him.",
              alternatives: "Turning a solitary moment into a story might let you express a feeling or share it with someone.",
              prompt: "Would you still write it if only you could read it?",
            },
            {
              personId: "charles-darwin", displayName: "Charles Darwin",
              evidenceId: "e1",
              interest: "Comparing evidence",
              activity: "To explore whether pigeon breeds shared an ancestor, Darwin compared their coloring and build and examined the fertility of their crossbred offspring.",
              alternatives: "You might seek another source to complete an explanation or check for an exception.",
              prompt: "What would you still check if nobody challenged you?",
            },
            {
              personId: "shen-kuo",
              evidenceId: "e1",
              interest: "Testing a discrepancy",
              activity: "Shen Kuo recorded a magnetic needle’s slight eastward deviation and compared ways to support it.",
              alternatives: "You might try a different method out of curiosity or to prevent the next error.",
              prompt: "If the difference had no practical effect, would you still investigate?",
            },
            {
              personId: "ban-zhao",
              evidenceId: "e2",
              interest: "Questioning a rule",
              activity: "In Lessons for Women, Ban Zhao asked why boys received instruction that girls did not.",
              alternatives: "You might question unequal access to uphold a consistent rule or advocate for someone overlooked.",
              prompt: "If that person got the opportunity, would you still want the rule changed?",
            },
            {
              personId: "benjamin-franklin", displayName: "Benjamin Franklin",
              evidenceId: "e1",
              interest: "Agreeing with reservations",
              activity: "Franklin urged the delegates to sign the Constitution despite his reservations about parts of it.",
              alternatives: "You might accept a compromise to move things forward or to end a dispute.",
              prompt: "If disagreeing wouldn’t strain the relationship, would you keep talking or sign?",
            },
          ],
        },
        {
          type: "note",
          title: "Try it yourself. What would make you stop checking?",
          text: "Recall the last time you checked something repeatedly. If a colleague confirmed it was accurate, would you still want to understand it for yourself?",
        },
      ],
    },
    {
      id: "trio-method",
      label: "How can one answer affect two types?",
      title: "How are the nine Enneagram scores calculated?",
      aliases: ["enneagram-likert-scoring"],
      lead: "FermatMind weights each of your 105 responses and converts the result for each type to a 0–100 score. Types draw on different items and weights, so comparing weighted totals alone can put them in the wrong order. ",
      variant: "signedWeights",
      blocks: [
        {
          type: "signedWeights",
          steps: [
            {
              label: "Assign each response a value",
              formula: "−2, −1, 0, +1, +2",
              text: "From “Strongly disagree” to “Strongly agree,” the five values are −2, −1, 0, +1 and +2. A neutral response adds zero to every weighted sum.",
            },
            {
              label: "Add up the weighted responses for each type",
              formula: "S = Σ(response × weight)",
              text: "Multiply each response by its weight for that type, then add the products to get S. The same item can carry a positive weight for one type and a negative weight for another.",
            },
            {
              label: "Convert raw intensity to a report score",
              formula: "R = S ÷ Σ|weight|",
              text: "Divide S by the sum of the absolute weights for that type to get raw intensity R. Add 2 and multiply by 25 to obtain the score shown in your report.",
            },
          ],
          examples: [
            { label: "Type 5", text: "3.65 ÷ 11.00 ≈ 0.331818" },
            { label: "Type 1", text: "4.30 ÷ 15.70 ≈ 0.273885" },
          ],
        },
        {
          type: "note",
          title: "Why does Type 5 lead by 1.45 points when Type 1 has the larger sum?",
          text: "In the sample, Type 1 has 4.30 points across 15.70 in absolute weights. Type 5 has 3.65 across 11.00. Dividing gives 0.273885 and 0.331818. The difference of 0.057933 becomes about 1.45 points after multiplying by 25.",
        },
        {
          type: "note",
          title: "What does “Strongly agree” on item 14 add to Types 9 and 8?",
          text: "Responses are centered on zero. The negative weight reverses the direction once. Applying 6 − x as well would reverse it twice. These numbers show the contribution of one item only.",
        },
        {
          type: "links",
          items: [
            {
              label: "Read the technical scoring notes",
              href: "/en/tests/enneagram-personality-test-nine-types/technical-note",
            },
          ],
        },
      ],
    },
    {
      id: "contexts",
      label: "Does the setting matter?",
      title: "Why did my top Enneagram type change when I retook the test?",
      tone: "warm",
      lead: "When two types score close together, a small change can reverse their order. Compare each type’s scores across reports, then recall the situations you had in mind. You might have held back in two meetings for quite different reasons.",
      variant: "contextComparison",
      blocks: [
        {
          type: "contextComparison",
          states: ["Among teammates, why did you pause?", "In a cross-team review, what were you waiting for?"],
          rows: [
            ["What happened", "A colleague spots a mismatch between two budgets. You jot down the figures, then check the spreadsheets alone before replying.", "A director asks why costs ran over. You take notes again, then check with your manager about who should explain the overrun."],
            ["What might worry you", "If you speak before you understand the discrepancy, the team could spend half an hour debating the wrong premise.", "You know where the money went. You’re unsure whether an answer will sound like a commitment on behalf of your department."],
            ["What brought relief", "You relax when you see the spreadsheets cover different dates. It no longer matters who sounded more forceful.", "Your manager says, “You walk them through the numbers. I’ll explain who was responsible.” The figures haven’t changed, but you relax."],
            ["Look for an exception", "Think of a meeting when you had all the details. If you still hesitated, what else was at stake?", "If everyone knew their roles in advance, would you still want to check the numbers before answering?"],
          ],
        },
        {
          type: "cards", columns: 2, title: "Did the score change, or just the rank?",
          items: [
            { title: "Compare each type with itself", text: "Line up the reports by type number. Type 5 stays at 58. Type 1 moves from 57 to 59. The order changes even though you gave Type 5 the same overall rating." },
            { title: "Then compare the leaders", text: "Type 5 led by one point the first time. Type 1 leads by one the second time. The two-point shift changes the order while leaving the pair close." },
          ],
        },
        {
          type: "note", title: "How can I make my next result easier to compare?",
          text: "Keep all nine scores and note the situations you had in mind. After an argument or a deadline, give yourself time to settle back into your routine before rating your usual responses.",
        },
      ],
    },
    {
      id: "enneagram-application",
      label: "What can I do with my results?",
      title: "How can I use the Enneagram in relationships and at work?",
      aliases: ["trio-scenario-heading", "trio-choice-heading"],
      lead: "A colleague checks on a deadline. You snap, “Stop chasing me.” Was it the interruption, the implication that you might let them down or the feeling of being managed? Start with your own reaction and ask about theirs. One exchange can’t establish either person’s type.",
      variant: "table",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Your partner doesn’t text back all evening",
              fields: [
                { label: "What might worry you", text: "You may fear something happened or worry you’re no longer a priority." },
                { label: "Easy mistake", text: "Deciding they don’t care before you know why they couldn’t reply." },
                { label: "Try saying", text: "“I got worried when I didn’t hear from you last night. Could you send a quick text when you get a chance?”" },
                { label: "What to notice", text: "Once you know they’re safe, are you still upset? Does agreeing on a time to check in help more?" },
              ],
            },
            {
              title: "You agree to help when you’re exhausted",
              fields: [
                { label: "What might worry you", text: "You may worry that saying no will make you less important to them, or simply dread the tension of refusing." },
                { label: "Easy mistake", text: "Assuming you wanted to help, then resenting the person who asked." },
                { label: "Try saying", text: "“I need an early night. I’m free Thursday afternoon. Would that still work?”" },
                { label: "What to notice", text: "If they’ve found someone else, do you feel relieved or a little left out?" },
              ],
            },
            {
              title: "You want to push back immediately",
              fields: [
                { label: "What might worry you", text: "You might be upset you missed an error, concerned about looking unprepared or frustrated that someone else is calling the shots." },
                { label: "Easy mistake", text: "Hearing a question about one step in the plan as a judgment of your ability." },
                { label: "Try saying", text: "“Are you worried we left something out of the budget, or that the estimate is too low? I’ll check and get back to you by three.”" },
                { label: "What to notice", text: "Would the same feedback land differently in private? If it still bothered you, which detail would you want to check?" },
              ],
            },
            {
              title: "A colleague asks for three updates in one day",
              fields: [
                { label: "What might worry you", text: "Interruptions may make it hard to concentrate, or you may resent losing control over your schedule." },
                { label: "Easy mistake", text: "Assuming they’re micromanaging before asking what they need from you." },
                { label: "Try saying", text: "“Which part do you need next? I can send that at two and give you a full update tomorrow morning.”" },
                { label: "What to notice", text: "If the check-ins stop, does the irritation fade? Try setting the next update time yourself and see what changes." },
              ],
            },
          ],
        },
        {
          type: "table",
          title: "Which of these seven assessments fits my question?",
          columns: ["Assessment", "Question it explores", "How to read it", "When it helps"],
          rows: [
            ["Enneagram (105 items)", "Motivation · What am I protecting?", "Test ideas from nine ratings against examples and exceptions.", "The same tension keeps coming up."],
            ["Big Five (90 items)", "Traits · How strong are my usual tendencies?", "Five continuous dimensions with a broad research base.", "Understand habits and emotional responses."],
            ["MBTI (93 or 144 items)", "Preferences · How do I take in information and decide?", "Four preference pairs describe differences without measuring ability.", "Find common language for teamwork."],
            ["DISC (60 items)", "Work style · How do I collaborate?", "Compare four patterns of observable behavior.", "Adjust how you give feedback."],
            ["Jungian archetypes (48 items)", "Narrative · What role do I tend to play?", "Explore 12 archetypes in your story. These don’t measure cognitive functions.", "Reflect on changing roles and expectations."],
            ["Holland (60 items)", "Interests · What do I enjoy doing?", "Compare six RIASEC interests. Assess skills separately.", "Choose tasks to try in practice."],
            ["Career94 (94 items)", "Career decisions · Which paths should I try?", "Weigh interests and working styles alongside hours and income.", "Explore occupations or plan a career change."],
          ],
        },
        {
          type: "note", title: "What if the Big Five, MBTI and Enneagram sound different?",
          text: "Planning ahead can reflect a habit of organization on the Big Five or a preference for structure on the MBTI. The Enneagram asks what makes planning feel important to you. The habit alone doesn’t identify a type.",
        },
        {
          type: "links",
          items: [
            {
              label: "Explore workplace friction", href: "/en/articles/enneagram-workplace-friction-core-motivations" },
            { label: "Compare the Big Five and Enneagram",
              href: "/en/articles/big-five-vs-enneagram-traits-and-motivation-stories",
            },
            { label: "Compare MBTI and Enneagram results", href: "/en/articles/mbti-vs-enneagram-reading-results" },
          ],
        },
      ],
    },
    {
      id: "choose-version",
      label: "From your first answer to your report",
      title: "How do I take the Enneagram test?",
      lead: "Allow about 12 minutes for 105 statements. Start without an account or email address. Your nine scores, leading candidates and guidance on close scores are free. You can buy the full report separately.",
      variant: "start",
      blocks: [
        {
          type: "cards",
          variant: "steps",
          columns: 3,
          items: [
            { title: "Rate what you usually do", text: "Choose from five options, from “Strongly disagree” to “Strongly agree.” Think about ordinary days over the last six to twelve months. Answer for yourself, including when nobody expects you to behave a certain way." },
            { title: "See how your answers become nine scores", text: "After you finish, the test weights your responses separately for each type. Each score runs from 0 to 100 with a neutral midpoint of 50. " },
            { title: "Read the pattern before choosing a favorite", text: "Look at the whole profile. If the two highest scores are close, compare both explanations with a time when you had to choose between competing priorities." },
          ],
        },
        { type: "start", reassurance: "✓ No sign-up or email   ·   ✓ Nine free scores   ·   ✓ About 12 minutes" },
      ],
    },
    {
      id: "why-choose",
      label: "How much can I trust my results?",
      title: "How accurate is the Enneagram test?",
      aliases: ["why-choose-title"],
      lead: "FermatMind’s 105 questions measure how strongly you identify with descriptions of nine motivations. The top scores suggest types to explore, and the gap helps you decide which to read first. Even a wide gap can’t tell you the probability that a type fits you.",
      variant: "rawGapBands",
      blocks: [
        {
          type: "rawGapBands",
          marker: 0.057933,
          questions: [
            { label: "Internal consistency", text: "Do people answer questions about the same motivation consistently?" },
            { label: "Test–retest reliability", text: "Do the same people get similar results after an interval under comparable conditions?" },
            { label: "Construct validity", text: "Does the evidence support interpreting these scores as nine distinct motivations?" },
          ],
          bands: [
            { label: "< 0.15 · Read together", equivalent: "Score gap < 3.75", text: "The sample gap is 1.45. Try both explanations on the same event and find one detail for and one against each." },
            { label: "0.15–<0.30 · Read in order", equivalent: "3.75 ≤ score gap < 7.50", text: "Start with the leader. Where it falls short, see what the second explanation adds." },
            { label: "≥ 0.30 · Start with the leader", equivalent: "Score gap ≥ 7.50", text: "If you answered attentively, check the leading idea first. Review the other scores and consider recent role demands too." },
          ],
        },
        {
          type: "note",
          title: "Why use the raw intensity margin?",
          text: "The added constants cancel, so the unrounded score gap equals 25 times the raw intensity margin. Rounding each score first can shift a borderline result. These cutoffs guide reading within this product. They don’t test whether a difference exceeds measurement error.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            { title: "Scale and reference group", text: "Each score stands alone. There’s no required total. A score of 58.30 tells you neither a percentage of your personality nor a percentile in a reference population." },
            { title: "Candidates and wings", text: "The highest score gives you a candidate. Rank cannot establish a wing. This form doesn’t measure instinctual subtypes or levels of development." },
            { title: "Limits on use", text: "Use your results for reflection and conversation. Never use them to select employees, evaluate performance, diagnose a condition or decide whether partners belong together." },
          ],
        },
        {
          type: "links",
          items: [{ label: "How to evaluate different Enneagram tests", href: "/en/articles/how-to-choose-an-enneagram-test" }],
        },
      ],
    },
    {
      id: "enneagram-science",
      label: "What does the research support?",
      title: "Is the Enneagram scientific? Two studies and a seven-day exercise",
      tone: "warm",
      lead: "Some studies report benefits for reflection. Evidence that questionnaires consistently distinguish nine types is mixed. Check which questionnaire each study tested. Neither study below validates FermatMind’s 105 items.",
      variant: "evidenceScope",
      blocks: [
        {
          type: "evidenceScope",
          studies: [
            {
              citation: { label: "Hook et al. (2021)", href: "https://doi.org/10.1002/jclp.23097" },
              nodes: ["104 samples", "Multiple instruments", "Mixed findings"],
              scope: "Systematic review · 104 independent samples across several Enneagram measures",
              journal: "Journal of Clinical Psychology",
              finding: "Some subscales correlated with Big Five traits in expected ways. Some studies reported benefits for personal reflection and growth. ",
              mixed: "Reliability and validity findings varied. Factor analyses often found fewer than nine factors, leaving the proposed distinctions uncertain.",
              limit: "Evidence for wings and movement between types was particularly limited. This review can’t explain an individual’s close scores or validate this test.",
            },
            {
              citation: { label: "Newgent et al. (2004)", href: "https://doi.org/10.1080/07481756.2004.11909744" },
              nodes: ["287 participants", "RHETI", "RHETI only"],
              scope: "287 participants · Riso–Hudson Enneagram Type Indicator (RHETI)",
              journal: "Measurement and Evaluation in Counseling and Development",
              finding: "The authors reported adequate internal consistency and found heuristic value in using the descriptions to raise questions for self-reflection. ",
              mixed: "Support for construct validity was mixed. Consistent answers within a scale don’t establish that it captures the proposed motivation.",
              limit: "The study evaluated the RHETI. Its findings can’t establish reliability or validity for FermatMind’s different items and scoring rules.",
            },
          ],
        },
        {
          type: "cards",
          columns: 1,
          variant: "workshop",
          title: "What makes you hold back? A seven-day exercise",
          items: [
            {
              title: "Seven-day journal · Fictional example",
              text: "In the sample, Type 5 scores 58.30 and Type 1 scores 56.85. Imagine you often hold back in meetings. Are you still working through the details, or afraid of overlooking a mistake? This fictional journal explores both possibilities.",
              fields: [
                { label: "Monday · A last-minute change", text: "I blamed the client for a sloppy brief. The change itself took two minutes. What bothered me was losing the thread just as I’d worked it out.", tag: "Leans toward 5 · Interrupted focus" },
                { label: "Tuesday · An unexpected meeting", text: "I thought I kept quiet for fear of being wrong. I noticed a gap in the plan but felt no rush to correct it. I wanted to read the background first.", tag: "Leans toward 5 · Too little preparation" },
                { label: "Wednesday · Sending out figures", text: "I thought I just needed more time. An hour alone didn’t help. I relaxed when I found and corrected a missing entry.", tag: "Leans toward 1 · Meeting a standard" },
                { label: "Thursday · Another surprise meeting", text: "I expected to stay quiet again. This time I had ten minutes to read the notes and spoke up before anyone asked.", tag: "Leans toward 5 · Ready after preparation" },
                { label: "Friday · Two columns out of line", text: "I assumed I’d redo the report. Once I’d checked that the numbers were right, I left the formatting alone.", tag: "Counterexample · Some flaws can wait" },
                { label: "Saturday · Dinner for twelve", text: "I thought I didn’t want to see friends. After a quiet afternoon with a book, I was happy to meet two of them. Maybe the size of the group mattered too.", tag: "Tentatively 5 · Another explanation remains" },
                { label: "Sunday · Which idea fits the week?", text: "Four events fit preparation or energy best. One involved a standard for work going out to others. One reminded me I can let small flaws go. I’ll start with 5 and keep 1 in mind. Counting events can’t determine my type.", tag: "Review · Keep the exceptions" },
              ],
            },
          ],
        },
        {
          type: "note",
          title: "Try one change next week",
          text: "Before an unscheduled discussion, ask for ten minutes to read the background. Notice whether it gets easier to speak. If you still hesitate, write down what needs fixing. Are you missing information or waiting for a standard to be met?",
        },
      ],
    },
    {
      id: "faq",
      label: "Before and after the test",
      title: "Enneagram test frequently asked questions",
      aliases: ["trio-faq-heading"],
      lead: "Find out what the 105 items measure, what’s free and how to compare close scores or a second result.",
      variant: "faq",
      blocks: [],
    },
  ],
  faq: [
    {
      question: "What does an Enneagram test measure?",
      answer: "It measures how strongly you endorse statements about nine possible motivations. Traditional theory groups them into the Gut (Body), Heart and Head centers. The same silence might protect a relationship, give you time to think or help you avoid a mistake. Your scores offer starting points for comparing those explanations with your experience.",
    },
    {
      question: "How long does the Enneagram test take, and which results are free?",
      answer: "Most people should allow about 12 minutes for 105 ratings. You can start without an account or email address. All nine scores, leading candidates and close-score guidance are free. The optional full report compares your top three across relationships, work and stress, with exercises. It’s a one-time purchase with no subscription.",
    },
    {
      question: "How accurate is this test? What evidence is there?",
      answer: "There’s no established type-identification accuracy rate for these 105 items. Hook and colleagues reviewed 104 independent samples and found mixed evidence for reliability and validity. Newgent and colleagues studied 287 people using the RHETI and found value for reflection. Neither study tested this questionnaire. Avoid using a score for diagnosis, hiring or relationship decisions.",
    },
    {
      question: "Why can my scores add up to more than 100? What does 58.30 for Type 5 mean?",
      answer: "Each type has its own 0–100 scale, so the scores don’t have to add up to 100. The midpoint is 50. In the sample, Type 5 scores 58.30, or 8.30 points above the midpoint. That tells you how responses combined on this scale. It gives neither a share of your personality nor a population ranking.",
    },
    {
      question: "What if two scores are close, or almost all nine are alike?",
      answer: "Both patterns are possible. For a raw intensity margin below 0.15, read the top two together. If all nine cluster, you might recognize several motivations, picture different settings or tend to agree with statements. Pick one decision with a real trade-off and look for an example that challenges each explanation.",
    },
    {
      question: "Is my second-highest type my wing? What if Type 1 comes second to 5?",
      answer: "Only the two neighbors of a core type qualify as possible wings in the traditional model. Type 5 sits between 4 and 6, so its possible wings are 5w4 and 5w6. Type 1 can be another explanation worth exploring, but it isn’t adjacent. Even an adjacent runner-up doesn’t establish a wing. Research on wings remains limited.",
    },
    {
      question: "Should I take the Enneagram, MBTI or Big Five first?",
      answer: "Start with the Enneagram to explore why a choice matters to you, the Big Five to describe how strongly you tend to behave or feel a certain way, or MBTI to discuss preferences in taking in information and deciding. Two careful planners might care about different things, such as standards and security. One result can’t predict another.",
    },
    {
      question: "How does this differ from the 144-item test, and why might my results change?",
      answer: "The 105-item form lets you rate each statement independently. The older 144-item form asks you to pick one of two statements. Their scores aren’t directly interchangeable. Even on the same form, changes in stress, roles or recent memories can shift a close ranking. Compare all nine scores under similar conditions before drawing conclusions.",
    },
  ],
  closing: {
    title: "What keeps drawing you to the same choices?",
    subtitle: "Recall a few recent decisions as you answer 105 questions in about 12 minutes. See all nine motivation scores, your leading candidate and guidance on close scores for free.",
    trustBadges: ["105 questions", "Free basic results", "No sign-up"],
  },
} as const satisfies ProfileLandingContent;
