import type { FlagshipFaq, FlagshipHeroCopy, FlagshipLink, SelfReportChapter, Thirteen } from "../schema";
import { axes, bands, first, pairs } from "./sample.en";
import { SCALE_CANONICAL_SLUG_MAP as slugs } from "@/lib/assessmentSlugMap";

const link = (label: string, href: string): FlagshipLink => ({ label, href });
const guide = link("How to read your EQ60 scores and report", "/en/articles/eq60-score-and-results-guide");
const practice = link(
  "Exercises for emotional awareness and relationships",
  "/en/articles/emotional-awareness-regulation-and-relationship-practice",
);
const study = link("Workplace training meta-analysis · Table 2", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11616120/");
const literature = [
  link("Salovey & Mayer", "https://scholars.unh.edu/psych_facpub/450/"),
  link("Schutte et al.", "https://doi.org/10.1016/S0191-8869(98)00001-4"),
  link("Petrides & Furnham", "https://doi.org/10.1002/per.416"),
  link("Mayer et al.", "https://pubmed.ncbi.nlm.nih.gov/12899321/"),
  link("Mayer et al.", "https://pubmed.ncbi.nlm.nih.gov/18793038/"),
  link("Mattingly & Kraiger", "https://digitalcommons.memphis.edu/facpubs/11930/"),
];
export const hero: FlagshipHeroCopy = {
  breadcrumb: { home: link("Home", "/en"), tests: link("Tests", "/en/tests"), label: "Breadcrumbs" },
  eyebrow: null,
  title: "Free EQ Test",
  titleSuffix: { prefix: "", text: "60-item self-report" },
  subtitle: "How do you react?",
  subtitlePlacement: "inside",
  intro:
    "Can you spot your anger, hear the other person’s concerns and talk through a disagreement? This 60-question emotional intelligence test takes about 10 minutes and gives you free scores and feedback on four dimensions if your answers pass quality checks, with an optional one-time fee for the full report.",
  secondaryCta: link("View full sample", "/en/reports/samples/eq"),
  trustBadges: ["No sign-up", "About 10 minutes", "Free basic results"],
};
export const chapters = [
  {
    number: "01",
    id: "how-it-works",
    aliases: ["why-choose", "why-choose-title", "trio-report-view"],
    question: "What will you learn in 60 questions?",
    title: "What can an emotional intelligence test tell you?",
    lead: "A coworker asks why you haven’t replied. You feel hurt but say, “It’s fine.” Look back at that exchange and you’ll find four moments worth noticing, from recognizing your feelings and managing your response to understanding your coworker and working out what to do next.",
    blocks: [
      {
        type: "reportLayers",
        title: "One report, four perspectives",
        axes,
        items: [
          {
            title: "Notice when the feeling surfaced",
            text: "When did you first notice you felt hurt—when you saw the reminder or when your coworker asked again?",
          },
          {
            title: "Look at how you responded",
            text: "Maybe you went quiet to cool off or worried that speaking would start an argument. Look at your emotion regulation score and recall how you restarted the conversation.",
          },
          {
            title: "Check your reading of the situation",
            text: "Your coworker may have needed a quick update. Separate what you heard from what you think they meant, then ask them.",
          },
          {
            title: "Find the words for next time",
            text: "If negotiating a deadline feels awkward, try “I need another half hour to check. Would a reply by four work for you?”",
          },
        ],
        free: "No sign-up. Get four scores and a basic interpretation free if your responses pass the quality checks. Otherwise, you’ll see only feedback on response quality.",
        optional: "Optional one-time purchase. The full report covers how your scores fit together and what to try next. No subscription.",
      },
    ],
  },
  {
    number: "02",
    id: "eq-basics",
    aliases: ["trio-results"],
    question: "Why can two EQ tests give different answers?",
    title: "What is an emotional intelligence test?",
    lead: "An EQ test assesses emotional intelligence (EI), which involves recognizing and understanding emotions, using them to guide thinking and managing emotions in yourself or others. Tests collect different kinds of evidence. FermatMind’s EQ60 is a self-report questionnaire about how you see your usual reactions.",
    blocks: [
      {
        type: "timeline",
        question: "How did researchers turn an idea into a test?",
        context: [
          "In 1990, Salovey and Mayer asked whether we could use emotions like other information to guide thought and action. For instance, unease before a negotiation might prompt you to double-check the contract terms you haven’t settled yet.",
          "How do you measure how well someone does that? Some researchers ask people to describe their habits. Others give them tasks that require emotional judgments on the spot. Later studies examined whether training changed performance on these measures. Trait emotional intelligence describes how people typically see themselves in emotional situations. A self-report questionnaire is one way to collect those judgments. Some mixed models also include motivation and social skills.",
        ],
        nodes: [
          {
            year: 1990,
            title: "An early framework",
            text: "Appraising, expressing, regulating and using emotions.",
            source: literature[0],
          },
          {
            year: 1998,
            title: "A self-report scale",
            text: "Everyday statements capture emotional experiences.",
            source: literature[1],
          },
          {
            year: 2001,
            title: "Trait EI",
            text: "Links between emotional self-perceptions and personality.",
            source: literature[2],
          },
          { year: 2003, title: "Ability testing", text: "MSCEIT tasks assess how people process emotions.", source: literature[3] },
          {
            year: 2008,
            title: "Defining EI",
            text: "Separating emotional reasoning from broader traits.",
            source: literature[4],
          },
          {
            year: 2019,
            title: "Training studies",
            text: "Comparing training effects across study designs.",
            source: literature[5],
          },
        ],
        scrollHint: "Swipe to explore six studies",
        caption: "Six milestones in EI research. Select an author to read the study. These studies used different measures and cannot establish EQ60’s reliability or validity.",
        measures: {
          title: "What does a self-report item ask?",
          text: "“I usually notice when someone’s mood changes.” Think back to past interactions and rate how much you agree. Your answer reflects how observant you think you are. Memory and expectations of yourself can influence that rating.",
        },
        limits: {
          title: "What does an ability test ask?",
          text: "Look at a face and rate how strongly it shows sadness, anger or joy. Researchers use predefined scoring rules to assess your performance on that task. In conversation, you can also hear someone’s tone and learn what happened beforehand.",
        },
        design: {
          title: "How should you read your EQ60 scores?",
          text: "The 60 questions in FermatMind EQ60 cover self-awareness, emotion regulation, empathy and relationship management, with 15 items each. If you rated yourself highly on empathy, recall the last time a friend suddenly went quiet. You thought they were angry. Did you ask? Their answer can help you check your judgment.",
        },
        scoring: link("See how one item is scored", "#eq-scoring"),
      },
      {
        type: "note",
        title: "Can you compare two reports labeled EQ?",
        text: "Check what each test asks you to do, what scale it uses and who provides the comparison. Some tests include motivation and social skills. Even when both scales center on 100, the same number can mean different things. A self-rating alone cannot tell you how accurately you recognize emotions, establish character or support a clinical diagnosis.",
      },
    ],
  },
  {
    number: "03",
    id: "trio-exploration",
    aliases: ["eq-domains", "trio-matrix-heading"],
    question: "Four dimensions of EQ",
    title: "What do the four EQ test scores mean?",
    lead: "Self-awareness covers recognizing feelings. Emotion regulation concerns how you adjust your response. Empathy involves understanding someone else’s situation. Relationship management covers expressing needs and working through disagreements. EQ60 reports each separately. Explore 12 examples across three situations—getting feedback at work, changing plans with a friend and taking a parent to the doctor. These examples don’t count toward your scores.",
    blocks: [
      {
        type: "cards",
        columns: 3,
        items: [
          {
            badge: axes[0].name,
            title: "A proposal comes back",
            text: "“Give it another pass.” You want to defend your work. Does it hurt that nobody noticed the effort, or are you worried about the deadline? One comment can bring up both hurt and anxiety.",
          },
          {
            badge: axes[0].name,
            title: "A friend changes plans",
            text: "You say “No problem” but barely speak on the way home. Would you feel as let down with a day’s notice? That can help you tell whether you miss seeing them or resent the wasted trip.",
          },
          {
            badge: axes[0].name,
            title: "A family appointment",
            text: "You feel irritated when next week’s follow-up comes up. Your calendar reminds you that you’ll need more time off. You can worry about a relative’s health and resent always having to swap shifts.",
          },
          {
            badge: axes[1].name,
            title: "Pause before replying",
            text: "You’ve typed “You approved it last time.” Save the draft and reread it when you’re calmer. If you need to know the scope, ask “Should I revise the conclusion or add more data?”",
          },
          {
            badge: axes[1].name,
            title: "Reclaim the evening",
            text: "After a friend cancels dinner, you keep rereading the messages. Get yourself dinner first. Once the disappointment eases, decide whether to reschedule. You can still say you were upset when you reply later.",
          },
          {
            badge: axes[1].name,
            title: "Watch your tone in the waiting room",
            text: "The clinic is running an hour late. Your relative asks again how long it’ll be. You hear your voice rising. Pause and ask the desk for an update. You can answer more gently even if you still feel anxious.",
          },
          {
            badge: axes[2].name,
            title: "Clarify the feedback",
            text: "A colleague calls your plan “too risky.” You suspect they doubt your judgment. Ask “Which part worries you most?” It turns out they’re concerned about a supplier missing the deadline. Now you can check your first impression.",
          },
          {
            badge: axes[2].name,
            title: "Hear your friend out",
            text: "“I really can’t today.” You worry your friend is avoiding you. Try “Has something happened? I’m here if you want to talk.” If they’re not ready, leave the question open.",
          },
          {
            badge: axes[2].name,
            title: "Ask what help would feel right",
            text: "Dad says, “You don’t need to come.” Maybe he wants privacy or worries you’ll miss work. Ask “Would you like to talk to the doctor alone or have me come in?” Listen before deciding how to help.",
          },
          {
            badge: axes[3].name,
            title: "Agree on the revisions",
            text: "Your coworker wants more research. You need to deliver on time. Try “I can add existing data today. Interviews will take until Friday. Which version should we use tomorrow?” Agree on who will update it and when.",
          },
          {
            badge: axes[3].name,
            title: "Explain the impact",
            text: "A friend cancels at the last minute twice. You want to meet without wasting another trip. Try “I’d already left home both times. Can we confirm before heading out next time?” Give them room to suggest another plan.",
          },
          {
            badge: axes[3].name,
            title: "Share the next appointment",
            text: "“You should help more” can set off an argument about the past. Try “I can drive Dad to the hospital. Can you pick him up at noon?” If that doesn’t work, find another arrangement together.",
          },
        ],
      },
      {
        type: "note",
        title: "Why look at four scores separately?",
        text: "You may hear the hesitation in a friend’s voice immediately but struggle to say you’ve been waiting half an hour. The first involves empathy, the second relationship management. Recall a few similar experiences. Which step tends to be hard? Find one occasion when it went more smoothly.",
      },
    ],
  },
  {
    number: "04",
    id: "trio-method",
    tone: "warm",
    question: "From EI theory to four self-ratings",
    title: "What theory informs the EQ60 test?",
    lead: "Salovey and Mayer’s 1990 framework examined how people recognize, express, regulate and use emotions. Drawing on this research, FermatMind EQ60 asks about everyday reactions across four dimensions. Each has 15 statements. Rate how closely each fits your usual behavior.",
    blocks: [
      {
        type: "keyBalance",
        title: "How are the 60 questions distributed?",
        axes,
        caption:
          "Each box represents one item. Green marks the 44 forward-keyed items and amber the 16 reverse-keyed items. The chart groups them by scoring direction. When answering, focus on what each statement says.",
        source: link("How reverse scoring works", "#eq-scoring"),
      },
      {
        type: "cards",
        title: "What does each dimension cover?",
        columns: 4,
        items: [
          {
            badge: axes[0].name,
            title: "Recognizing your feelings",
            text: "Do you notice a shift in mood, find words for it and recognize how it shapes your judgment? These questions explore what you tend to pick up on.",
          },
          {
            badge: axes[1].name,
            title: "Adjusting how you respond",
            text: "Can you pause before acting when emotions run high and get back to work afterward? These items cover both your immediate response and how you recover.",
          },
          {
            badge: axes[2].name,
            title: "Understanding others",
            text: "Noticing an expression, sharing someone’s distress and considering their point of view involve picking up cues, feeling with someone and taking their perspective.",
          },
          {
            badge: axes[3].name,
            title: "Connecting with people",
            text: "The items ask how comfortable you feel in groups and how you listen, persuade and collaborate. Livening up a room is only one way to contribute.",
          },
        ],
      },
      {
        type: "cards",
        title: "Why ask about the same dimension in different ways?",
        caption: "These everyday examples illustrate the questions. Both responses in each pair can occur together.",
        columns: 4,
        items: [
          {
            badge: axes[0].name,
            title: "Awareness and expression",
            text: "You feel tense walking into the office but can’t explain what worries you until lunch. Hours can pass between noticing a change and putting it into words.",
          },
          {
            badge: axes[1].name,
            title: "Restraint and recovery",
            text: "You hold back a sharp remark during an argument but replay the conversation at your desk. Stopping an impulse and refocusing on work are separate steps.",
          },
          {
            badge: axes[2].name,
            title: "Picking up cues and sharing feelings",
            text: "You might miss the strain behind a friend’s smile yet feel sad with them when they describe losing their job. Reading expressions and sharing feelings can differ.",
          },
          {
            badge: axes[3].name,
            title: "Socializing and listening",
            text: "You rarely start conversations at parties, yet people stay afterward to confide in you. Asking only whether you enjoy crowds would miss how you connect one-on-one.",
          },
        ],
      },
      {
        type: "cards",
        title: "How much does one score tell you?",
        columns: 4,
        items: [
          {
            badge: axes[0].name,
            title: "You can recognize a feeling and still want privacy",
            text: "You may recognize your emotions clearly but share them only with close friends. Ask whether you lacked the words or simply wanted privacy at the time.",
          },
          {
            badge: axes[1].name,
            title: "What lies behind a calm face?",
            text: "Someone who stays calm may have resolved the problem or be holding back anger. A score can’t reveal how they handled a particular conflict or how much effort it took.",
          },
          {
            badge: axes[2].name,
            title: "Confidence doesn’t guarantee accuracy",
            text: "Feeling good at reading faces tells you how you rate yourself. To check a particular guess, listen to how the person describes their feelings.",
          },
          {
            badge: axes[3].name,
            title: "How did it feel to the other person?",
            text: "You may think you listened well while the other person still feels cut short. Find out which points they felt you acknowledged.",
          },
        ],
      },
      {
        type: "note",
        title: "How does the research relate to this questionnaire?",
        text: "FermatMind independently assembled these 60 self-report items. The 12 examples above illustrate the four dimensions and receive no separate scores. MSCEIT, EQ-i and TEIQue each use their own items and scoring methods. Their research cannot establish EQ60’s reliability or validity.",
      },
      {
        type: "links",
        items: [
          link("Read the original 1990 paper on EI", literature[0].href),
          hero.secondaryCta,
          link("Read a four-dimensional report", "#trio-insight"),
        ],
      },
    ],
  },
  {
    number: "05",
    id: "trio-insight",
    aliases: ["trio-explorer-panel"],
    question: "From scores to emotional responses",
    title: "How do I read my EQ test results?",
    lead: "Why do you rush others even when you know you’re the one in a hurry? Try reading two related EQ60 scores together. All three comparisons below use the same simulated public sample. Locate the two points, then check your interpretation against your experience. The scenarios are illustrations.",
    blocks: [
      {
        type: "pairedReading",
        axes,
        pairs: [
          {
            ...pairs[0],
            readings: [
              {
                label: "Higher self-awareness than emotion regulation",
                text: "In this self-report, recognizing feelings scores higher than regulating them. Look at what happens between noticing that you’re in a hurry and changing how you speak.",
              },
              {
                label: "Getting impatient in line",
                text: "You’ve checked your watch three times. You know you’re afraid of being late. When your turn comes, “What’s taking so long?” slips out. You noticed the anxiety but didn’t catch it in time to rephrase.",
              },
              {
                label: "Maybe time was tight",
                text: "If you rush people only when you’re about to miss the last bus, time pressure may explain your reaction. Remember waiting in line with time to spare. Did your tone change?",
              },
              {
                label: "Turn a complaint into a question",
                text: "Next time you keep checking your watch, ask “How long is the wait? I’m trying to work out if I’ll make it.” Later, ask yourself whether you noticed the urgency before or after speaking.",
              },
            ],
          },
          {
            ...pairs[1],
            readings: [
              {
                label: "Hearing concerns and voicing needs",
                text: "In the sample, empathy is near the reference center and relationship management is lower. Once you understand someone’s situation, look separately at how clearly you express your own needs.",
              },
              {
                label: "A roommate studying late",
                text: "Your roommate has an exam tomorrow. You say nothing while they recite notes aloud. When you mention sleeping badly the next morning, they say they thought you had headphones on and couldn’t hear them.",
              },
              {
                label: "Silence can be a choice",
                text: "If you agreed to keep the lights on later before the exam, you were honoring an agreement. What matters is whether you can renegotiate when the arrangement no longer works.",
              },
              {
                label: "Give your request a time",
                text: "Try “I’m going to bed at eleven. Could you practice in the living room?” Hear what might make that difficult and agree on a plan for tonight that works for both of you.",
              },
            ],
          },
          {
            ...pairs[2],
            readings: [
              {
                label: "Check your impressions",
                text: "You rate both self-awareness and empathy. One covers recognizing your own feelings, the other understanding others. Neither tells you whether a specific guess was right.",
              },
              {
                label: "A friend wants to leave early",
                text: "You’re enjoying dinner. A friend smiles and nods, so you suggest staying longer. Only afterward do they tell you they’d been tired for a while but didn’t want to spoil the fun.",
              },
              {
                label: "One expression, several meanings",
                text: "A smile may signal happiness for you or a polite response. Your friend can be happy for you and still want to go home. Their expression alone won’t tell you what they prefer.",
              },
              {
                label: "Offer a choice",
                text: "Ask “Want to stay a little longer or call it a night?” Listen before comparing their answer with your guess. Which cues came from your friend and which came from your mood?",
              },
            ],
          },
        ],
        caption: "Standard scores range from 55 to 145. The dashed line marks the reference center of 100. The three comparisons reuse four scores. Each dimension was measured once.",
      },
      {
        type: "guidance",
        title: "How big a gap should I pay attention to?",
        items: [
          "A gap can help you choose two scores to explore. Without an estimate of the error in that difference, the points alone cannot establish statistical significance.",
          "A 22-point gap in standard scores does not imply a 22% difference in ability or reveal a population rank.",
          "“Awareness-first” is the sample report’s headline. Recall several similar experiences. Which reactions recur and which appear only in particular circumstances?",
        ],
      },
    ],
  },
  {
    number: "06",
    id: "eq-stories",
    tone: "warm",
    question: "Emotions and communication in history",
    title: "Can historical records tell us someone’s EQ?",
    lead: "A letter can show how someone expressed longing. A speech preserves their words but rarely tells us how nervous they were. These eight records document actions and words without comparable EQ scores. Select a portrait or name to read the evidence, then consider how you might respond.",
    blocks: [
      {
        type: "portraits",
        items: [
          {
            personId: "marie-de-rabutin-chantal-marquise-de-sevigne",
            evidenceId: "e1",
            displayName: "Madame de Sévigné",
            interest: "Emotional awareness",
            activity: "In 1671, Sévigné wrote from Paris to tell her daughter how everyday life felt different after they parted.",
            reflection: "When you miss someone, what familiar moment first brings home their absence?",
          },
          {
            personId: "yi-sun-sin",
            evidenceId: "e1",
            displayName: "Yi Sun-sin",
            interest: "Emotional awareness",
            activity: "From 1592 to 1598, Yi wrote almost daily in his war diary, recording what he saw and how he felt.",
            reflection: "Think back to an argument. What did you feel during the argument, and did that feeling change?",
          },
          {
            personId: "zhuge-liang",
            evidenceId: "e2",
            displayName: "Zhuge Liang",
            interest: "Emotion regulation",
            activity: "After the defeat at Jieting, Zhuge Liang acknowledged his poor choice of personnel and requested a demotion of three ranks.",
            reflection: "When something goes wrong, can you pause before assigning blame and ask what you missed?",
          },
          {
            personId: "ashoka",
            evidenceId: "e1",
            displayName: "Ashoka",
            interest: "Emotion regulation",
            activity: "In his thirteenth rock edict, Ashoka expressed remorse for the deaths and displacement caused by the conquest of Kalinga.",
            reflection: "After harsh words in anger, how would you acknowledge the hurt once you’ve cooled down?",
          },
          {
            personId: "confucius",
            evidenceId: "e2",
            displayName: "Confucius",
            interest: "Understanding others",
            activity: "When Zilu and Ran You both asked whether to act on what they learned right away, Confucius gave different answers and explained why.",
            reflection: "If two friends ask whether to quit their jobs, do you ask what worries each of them?",
          },
          {
            personId: "helen-keller",
            evidenceId: "e1",
            displayName: "Helen Keller",
            interest: "Understanding others",
            activity: "Sullivan ran water over one of Keller’s hands and spelled into the other. Keller then asked the names of more things.",
            reflection: "When words get in the way, what other way of communicating could you try together?",
          },
          {
            personId: "nelson-mandela",
            evidenceId: "e1",
            displayName: "Nelson Mandela",
            interest: "Relationship communication",
            activity: "On his release in 1990, Mandela spoke from Cape Town’s City Hall balcony about his role in serving the people.",
            reflection: "When expectations differ, how do you make clear what you can commit to?",
          },
          {
            personId: "di-renjie",
            evidenceId: "e1",
            displayName: "Di Renjie",
            interest: "Relationship communication",
            activity: "Di Renjie explained to Wu Zetian how a mother’s relationship with her son differed from an aunt’s with a nephew and urged her to recall the Prince of Luling.",
            reflection: "How would you explain a recommendation to a manager who disagrees and specify what you want them to do?",
          },
        ],
      },
      {
        type: "cards",
        columns: 4,
        title: "From their stories to a conversation of your own",
        caption: "Choose a conversation that stayed with you, write down the other person’s words, separate feelings from assumptions and turn your guess into a question you can ask.",
        items: [
          {
            badge: "01",
            title: "What did I feel?",
            text: "“They didn’t reply” is an observation. “I felt let down” describes a feeling. Separate the two and ask what mattered most to you.",
            link: link("Explore self-awareness", "#trio-exploration"),
          },
          {
            badge: "02",
            title: "When could I have paused?",
            text: "Recall the seconds between feeling anxious and sending a reminder. When did you notice the urgency? Was there still time to ask differently?",
            link: link("Compare awareness and regulation", "#trio-insight"),
          },
          {
            badge: "03",
            title: "Did I read them correctly?",
            text: "Treat “They’re ignoring me” as a guess. Next time, ask “How did things turn out yesterday?” Listen to their account of what happened.",
            link: link("Practice checking your understanding", practice.href),
          },
          {
            badge: "04",
            title: "Did I say what I needed?",
            text: "Replace “You always keep me waiting” with “Could you let me know ahead of time if you’ll be late tonight?” Ask if that would work for them.",
            link: link("Explore work and relationships", "#eq-application"),
          },
        ],
      },
    ],
  },
  {
    number: "07",
    id: "eq-scoring",
    question: "From one answer to four scores",
    title: "How is EQ60 scored?",
    lead: "The public sample shows a raw self-awareness score of 58 and a reported standard score of 109. The raw score is the sum of 15 item scores. The standard score also depends on the reference values. Start with one “Agree” response to see how both numbers work.",
    blocks: [
      {
        type: "cards",
        title: "Why is “Agree” scored as 4 on some items and 2 on others?",
        columns: 3,
        items: [
          {
            badge: "01",
            title: "Start with the options",
            text: "Strongly Disagree, Disagree, Neutral, Agree and Strongly Agree correspond to 1 through 5 in order. Choosing Agree records a response value of 4.",
          },
          {
            badge: "02",
            title: "Forward-keyed items keep that value",
            text: `Item 1 reads “${first.question}” Stronger agreement means you rate your awareness higher. “${first.labels[3]}” scores 4.`,
          },
          {
            badge: "03",
            title: "Reverse-keyed items use 6 minus the response",
            text: "For a statement about difficulty describing feelings, stronger agreement lowers the self-awareness score. Agree scores 6 − 4 = 2. Neutral still scores 3.",
          },
        ],
      },
      {
        type: "cards",
        title: "How can 15 items add up to 58?",
        caption: "These hypothetical item scores illustrate one way to reach the sample total. The sample’s individual responses are not shown here.",
        columns: 3,
        items: [
          {
            badge: "04",
            title: "Group items by dimension",
            text: "Self-awareness has 11 forward-keyed and 4 reverse-keyed items. Once aligned, each scores 1 to 5. The 15 items can total anywhere from 15 to 75.",
          },
          {
            badge: "05",
            title: "Add the item scores",
            text: "Suppose 4 items score 5, 5 score 4 and 6 score 3. The total is 4 × 5 + 5 × 4 + 6 × 3 = 58. Other combinations can yield the same total.",
          },
          {
            badge: "06",
            title: "Find the average per item",
            text: "58 ÷ 15 ≈ 3.87 points, between 3 and 4. This averages scores after reverse scoring. It can’t tell you how often you chose Agree.",
          },
        ],
      },
      {
        type: "scorePaths",
        raw: axes[0].raw,
        title: "Where does a raw score of 58 fall?",
        paths: [
          { title: "15 · Minimum", text: "Each item earns at least 1 point, so the scale starts at 15. Its span is 75 − 15 = 60 points." },
          { title: "58 · Sample score", text: "The gold dot is 43 points from the start, or 43 ÷ 60 ≈ 71.67% of the full span." },
          { title: "75 · Maximum", text: "The top of the scale is 100% of the range. That percentage describes a position on the scale and says nothing about how many people scored below you." },
        ],
      },
      {
        type: "cards",
        title: "Why does the report show 109?",
        caption: "This worked example uses the system’s initial reference parameters, assuming a mean of 53.5 and a standard deviation of 7.5. Scoring prioritizes matching parameters when available. The initial values do not represent national norms.",
        columns: 3,
        items: [
          {
            badge: "07",
            title: "Find the distance from the center",
            text: "58 − 53.5 = 4.5. The sample is 4.5 raw points above the assumed mean. These units still come from adding the scores for 15 items.",
          },
          {
            badge: "08",
            title: "Express the gap in standard deviations",
            text: "Divide by the reference standard deviation to get z = 4.5 ÷ 7.5 = 0.6. A raw score of 58 sits 0.6 standard deviations above this reference center.",
          },
          {
            badge: "09",
            title: "Convert to the reporting scale",
            text: "EQ60 sets the center at 100 and uses 15 points per standard deviation. Substitution gives 100 + 15 × 0.6 = 109. Reported standard scores range from 55 to 145.",
          },
        ],
      },
      {
        type: "table",
        title: "Four scores from the simulated public sample",
        columns: ["Dimension", "Raw score (15–75)", "Standard score (55–145)", "Report label"],
        rows: axes.map((a) => [a.name, String(a.raw), String(a.score), a.band]),
      },
      {
        type: "cards",
        title: "How do the four scores relate to an overall score?",
        columns: 3,
        items: [
          {
            badge: "10",
            title: "Raw scores can be added",
            text: "Across 60 completed items, the raw total ranges from 60 to 300. Adding the four raw scores in the table gives 58 + 47 + 54 + 48 = 207. This is simply the sum of the item scores.",
          },
          {
            badge: "11",
            title: "The overall standard score is calculated separately",
            text: "The system averages the four z scores, calculates 100 + 15 × mean z and limits the result to 55–145. Adding the four reported standard scores would be incorrect.",
          },
          {
            badge: "12",
            title: "Keep the four scores distinct",
            text: "This sample lists only the four dimensions. Self-awareness at 109 and emotion regulation at 87 describe how you rate recognizing feelings and adjusting reactions. An overall number would hide that contrast. If responses fail the quality checks, the report shows only quality feedback. Paying cannot reveal the four scores.",
          },
        ],
      },
      { type: "links", items: [hero.secondaryCta, guide] },
    ],
  },
  {
    number: "08",
    id: "eq-retest",
    tone: "warm",
    question: "Change and retesting",
    title: "Can EQ change, and when should I retake the test?",
    lead: "You might listen to criticism more patiently than before or rate your regulation lower after an argument. Both your behavior and your standards for judging it can change. To assess a new habit, compare what you did in similar situations before looking at two questionnaire results.",
    blocks: [
      {
        type: "cards",
        columns: 3,
        title: "Do we get better at handling emotions with age?",
        caption: "A Canadian longitudinal study followed 773 participants from late childhood into adolescence, measuring them every two years for six years. Researchers used the EQ-i:YV-Brief, a youth emotional intelligence inventory, to study two kinds of change.",
        items: [
          {
            badge: "01",
            title: "Standing among peers",
            text: "Did children with higher initial self-ratings still rank relatively high years later? Participants’ rank order tended to become more stable as they grew older.",
          },
          {
            badge: "02",
            title: "The group average",
            text: "Even if everyone keeps the same relative position, scores can rise or fall together. In this study, average scores followed a complex path with age. There was no simple yearly increase.",
          },
          {
            badge: "03",
            title: "Your own experiences",
            text: "A youth questionnaire cannot give adults an age chart for EQ60. To explore personal change, recall which part of handling disagreements used to be hardest.",
            link: link("Read the six-year study", "https://pubmed.ncbi.nlm.nih.gov/23914954/"),
          },
        ],
      },
      {
        type: "evidenceIntervals",
        title: "Do gains last after workplace training?",
        source: study,
        data: [
          { label: "Before training vs. end of training", value: 0.6, low: 0.21, high: 0.98 },
          { label: "Before training vs. follow-up", value: 0.97, low: 0.42, high: 1.52 },
        ],
        caption:
          "A 2024 meta-analysis of workplace training in emotional skills included 50 studies in its before-and-after analysis and 11 in the follow-up comparison shown here. Both charts use those 11 studies and the same pre-training baseline. Gold dots show standardized mean differences (SMDs). Lines show 95% confidence intervals. Results varied widely across studies. They cannot tell you how long to wait before taking this test again.",
      },
      {
        type: "cards",
        columns: 3,
        title: "Can I convert the follow-up effect of 0.97 into EQ points?",
        items: [
          {
            badge: "04",
            title: "Both comparisons start before training",
            text: "Average performance was higher at the end of training and at follow-up than before training. The 0.97 compares follow-up with baseline. It does not mean another 0.97 points gained after training ended.",
          },
          {
            badge: "05",
            title: "Look at the length of the line",
            text: "The follow-up confidence interval spans 0.42 to 1.52. It’s wider than at the end of training, indicating less precision. Training content and follow-up times varied across studies. Your experience may differ.",
          },
          {
            badge: "06",
            title: "Check the units",
            text: "The study used standardized mean differences to combine changes measured with different tools. Multiplying 0.97 by EQ60’s standard deviation cannot predict your gain. These data cannot establish EQ60’s test–retest reliability either.",
          },
        ],
      },
      {
        type: "cards",
        columns: 3,
        title: "What else could explain a different score?",
        items: [
          {
            badge: "07",
            title: "Your current state",
            text: "After an argument with a coworker, their sharp words might be all you can recall. Think of times you handled disagreement calmly. How typical was this argument of your working life?",
          },
          {
            badge: "08",
            title: "Your standards have changed",
            text: "You once counted listening without interrupting as success. Now you also check whether you understood the other person’s concerns. Higher standards can lower your self-rating even as you listen more carefully.",
          },
          {
            badge: "09",
            title: "Measurement varies",
            text: "The same statement may bring different examples to mind and move you one response option over. Without relevant measurement error estimates, a few points alone can’t establish lasting change.",
          },
        ],
      },
      {
        type: "cards",
        columns: 3,
        title: "How long should I wait to retest?",
        caption: "These studies set no retest interval for EQ60. Ask whether you’ve had new experiences you can compare with the last time you took it.",
        items: [
          {
            badge: "10",
            title: "Let your routine settle",
            text: "If you’ve been up several nights or are still angry after an argument, note what happened. Consider retesting once your sleep and mood return to normal.",
          },
          {
            badge: "11",
            title: "Collect comparable examples",
            text: "To see whether you can hear criticism more calmly, take notes after several similar feedback conversations. Did you defend yourself immediately or ask what concerned the other person first?",
          },
          {
            badge: "12",
            title: "Compare like with like",
            text: "Use the same version and check the dimension names, units and reference parameters. If the reference changes, compare raw scores for the same dimension first, then check your notes for changes in behavior.",
          },
        ],
      },
      { type: "links", items: [link("Check how EQ60 is scored", "#eq-scoring"), link("Choose a seven-day exercise", "#eq-practice")] },
    ],
  },
  {
    number: "09",
    id: "eq-application",
    aliases: ["trio-scenario-heading", "trio-choice-heading"],
    question: "Work, relationships and conflict",
    title: "How can I use my EQ results?",
    lead: "Choose a conversation you’d like to revisit. Recall what happened and find an EQ60 score that suggests a next step. Even a high empathy score leaves you with an impression to check with the other person. Each of these three scenarios starts with a remark that’s easy to misread.",
    blocks: [
      {
        type: "cards",
        variant: "darkAccent",
        columns: 3,
        items: [
          {
            badge: "Teamwork",
            title: "“Can you get it to us today?”",
            text: "Sales wants Friday’s report two days early. You’re worried you won’t have time to check the data. They keep asking when it’ll be ready.",
            link: link("Empathy and relationship management", "#eq-application-team"),
          },
          {
            badge: "Pressure",
            title: "“Is that number right?”",
            text: "Halfway through your presentation, a colleague questions a figure on screen. Everyone waits for your reply. All you can think is “I checked that.”",
            link: link("Self-awareness and emotion regulation", "#eq-application-pressure"),
          },
          {
            badge: "Relationships",
            title: "“I’ve asked you not to decide for me.”",
            text: "Your partner says they’re exhausted, so you decline a weekend invitation for them. You thought you were helping. They feel you took away their choice.",
            link: link("Empathy and boundaries", "#eq-application-relationship"),
          },
        ],
      },
      {
        type: "cards",
        columns: 3,
        anchor: "eq-application-team",
        title: "How can you help another team without compromising quality?",
        items: [
          {
            badge: "Listen",
            title: "Ask what decision the client needs to make",
            text: "Sales says a client needs it this afternoon. A single chart showing the trend might suffice. Ask what decision the client faces before deciding what data needs verification today.",
          },
          {
            badge: "Set limits",
            title: "Explain the trade-off",
            text: "Separate verified totals from figures you’re still checking. Identify what can’t go to the client yet so your colleague understands the cost of delivering early.",
          },
          {
            badge: "Agree",
            title: "Put the agreement in writing",
            text: "Post which version will go first, who will check it and when the breakdown will follow. Ask the recipient to confirm so “today” means the same version to both of you.",
          },
        ],
      },
      {
        type: "table",
        title: "How do you agree on what to deliver?",
        columns: ["Dimension", "Easy to misread", "What you could say", "Check afterward"],
        rows: [
          ["Empathy", "They keep asking because they don’t trust me.", "“What does the client need to decide today? Will totals do, or do they need every region?”", "Can you name the problem they need to solve first?"],
          ["Relationship management", "To be helpful, I have to deliver everything early.", "“I can send verified totals by three and the breakdown on Friday. Will that work for this afternoon?”", "Did both sides confirm the version and time?"],
        ],
      },
      {
        type: "cards",
        columns: 3,
        anchor: "eq-application-pressure",
        title: "How do you respond when someone flags a mistake in public?",
        items: [
          {
            badge: "Notice",
            title: "Identify what worries you",
            text: "Your face feels hot and you’re talking faster. Are you worried the conclusion is wrong or that people think you’re careless? Both concerns can come up at once.",
          },
          {
            badge: "Pause",
            title: "Make time to check",
            text: "Note the figure and page, then pull up the source table. If you need more time, explain which conclusions should wait and agree on when you’ll respond.",
          },
          {
            badge: "Follow up",
            title: "Share the outcome",
            text: "Once you’ve checked, explain whether the figures covered different groups or the calculation was wrong. If that changes your advice, send the revised conclusion to everyone who heard the presentation.",
          },
        ],
      },
      {
        type: "table",
        title: "What should you check first when challenged?",
        columns: ["Dimension", "Easy to misread", "What you could say", "Check afterward"],
        rows: [
          ["Self-awareness", "I feel embarrassed, so they must be targeting me.", "“I got a little flustered. Did you mean the total or the growth rate?”", "Can you separate your feelings from their exact words?"],
          ["Emotion regulation", "I just need to keep quiet.", "“These tables cover different dates. Please hold off on using that figure. I’ll send an update by four.”", "Did you follow up when you said you would?"],
        ],
      },
      {
        type: "cards",
        columns: 3,
        anchor: "eq-application-relationship",
        title: "How can you give someone their choice back after trying to help?",
        items: [
          {
            badge: "Listen",
            title: "Ask which part bothered them",
            text: "They might have wanted a quiet night but felt hurt that you replied without asking. Let them finish, then paraphrase their point to check what you missed.",
          },
          {
            badge: "Repair",
            title: "Apologize for the specific action",
            text: "Name what you did and how it affected them. You can acknowledge making the decision for them even if you meant well. Ask whether they want help changing the plans back.",
          },
          {
            badge: "Boundaries",
            title: "Decide who replies next time",
            text: "Separate individual invitations from joint plans. Each person decides on their own invitations. Talk about shared plans first. If one person hasn’t replied, leave the invitation open.",
          },
        ],
      },
      {
        type: "table",
        title: "How do you check what each person wants?",
        columns: ["Dimension", "Easy to misread", "What you could say", "Check afterward"],
        rows: [
          ["Empathy", "They said they were tired, so they wanted to cancel.", "“When you said you were tired, I assumed you wanted to skip it. What did you have in mind?”", "Did they get a chance to disagree?"],
          ["Relationship management", "Once I’ve apologized, I can change the plans back for them.", "“I’m sorry I didn’t ask first. Would you like to contact our friends yourself or have me explain?”", "Who decides, and who replies?"],
        ],
      },
      {
        type: "table",
        title: "Which test fits your communication goals?",
        columns: ["Test", "Main question", "Focus", "Useful for"],
        rows: [
          ["EQ · 60 questions", "How do I respond to emotions?", "Four self-ratings", "Practicing a feedback conversation"],
          [
            link("Big Five · 90 questions", "/en/tests/" + slugs.BIG5_OCEAN),
            "Which habits recur across settings?",
            "Continuous personality traits",
            "Understanding lasting differences",
          ],
          [
            link("MBTI · 93 / 144 questions", "/en/tests/" + slugs.MBTI),
            "How do I prefer to make decisions?",
            "Information and judgment preferences",
            "Discussing communication preferences",
          ],
          [
            link("DISC · 60 questions", "/en/tests/disc-behavioral-style-test"),
            "How do I usually work with others?",
            "Behavior frequency",
            "Adjusting teamwork",
          ],
          [
            link("Enneagram · 105 questions", "/en/tests/" + slugs.ENNEAGRAM),
            "Which motives are worth exploring?",
            "Possible motives",
            "Examining recurring concerns",
          ],
          [
            link("Holland · 60 questions", "/en/tests/" + slugs.RIASEC),
            "Which activities draw me in?",
            "Career interests",
            "Choosing tasks to try",
          ],
        ],
      },
      { type: "links", items: [practice, link("Curious about personality preferences? Explore the Jung test", "/en/tests/jung-test")] },
    ],
  },
  {
    number: "10",
    id: "eq-start",
    tone: "dark",
    question: "Three reminders before you begin",
    title: "How do I take the EQ test?",
    lead: "Read each statement and decide how closely it matches your usual behavior. Choose one of five responses from Strongly Disagree to Strongly Agree. The 60 questions take about 10 minutes. Try these three prompts if you’re unsure.",
    blocks: [
      {
        type: "cards",
        variant: "steps",
        layout: "takingFlow",
        columns: 3,
        items: [
          {
            title: "Is this what I usually do?",
            text: "Recall what you actually said or did before rating the statement. Even when you know what might work better, answer based on your usual reaction.",
            fields: [{ label: "When a friend confides in you", text: "Do you wait for them to finish or start offering advice halfway through?" }],
          },
          {
            title: "How typical was that last time?",
            text: "Recent events are often easiest to recall. Think of several similar experiences, look for the more frequent response and choose the closest option.",
            fields: [{ label: "When you disagree with a coworker", text: "Yesterday you raised your voice. Think back to the last few disagreements. Did you respond that way then, too?" }],
          },
          {
            title: "What situation does the item describe?",
            text: "If the item names a setting, think about how you act there. Otherwise, draw on situations you often encounter in daily life.",
            fields: [{ label: "Meeting someone for the first time", text: "If an item asks how you act when meeting someone for the first time, recall what you said and did." }],
          },
        ],
      },
      { type: "start" },
      { type: "trust", text: "No sign-up · About 10 minutes · Free scores and basic feedback on all four dimensions when responses pass quality checks" },
      {
        type: "cards",
        disclosure: "Unsure how to answer? See 9 everyday examples",
        columns: 3,
        items: [
          {
            badge: "What you actually do",
            title: "You meant to pause but sent the message anyway",
            text: "You tell friends to cool off first, yet often reply in anger when you’re upset. For questions about regulating emotions, recall what you did just before you hit send.",
          },
          {
            badge: "What you actually do",
            title: "You knew how you felt but kept it to yourself",
            text: "You knew you were disappointed. You just didn’t want to say so. Check whether the item asks if you recognize a feeling or are willing to share it. Your answers can differ.",
          },
          {
            badge: "What you actually do",
            title: "A friend says you’re good at comforting people",
            text: "A compliment might bring one conversation to mind. Think of a few other times friends confided in you and how you listened and responded. One compliment needn’t decide every answer.",
          },
          {
            badge: "How you’ve felt lately",
            title: "You’ve had a hectic weekend",
            text: "Several late nights can leave you more irritable than usual. If the past two days are all you can think of, wait until you’ve rested and can recall a typical day.",
          },
          {
            badge: "How you’ve felt lately",
            title: "The last conversation went especially well",
            text: "Last week you rehearsed before giving difficult feedback. Recall a few conversations you had no time to prepare for. How typical was that smooth exchange?",
          },
          {
            badge: "How you’ve felt lately",
            title: "You’ve just started a new habit",
            text: "You’ve started pausing for a few seconds before an argument. Recall times you actually tried it. Separate what you’ve already done from what you hope to do next time.",
          },
          {
            badge: "Reading the item carefully",
            title: "When you see words like “hard to”",
            text: "For “I find it hard to calm down,” decide how well the whole statement fits. Even if the wording reverses direction from the previous item, select your level of agreement. Scoring is automatic.",
          },
          {
            badge: "Reading the item carefully",
            title: "Friends and strangers see different sides of you",
            text: "You can talk for hours with old friends but rarely speak in a room full of strangers. If the question asks about first meetings, think back to when you first met.",
          },
          {
            badge: "Reading the item carefully",
            title: "Torn between two options",
            text: "Recall similar experiences. On balance, do you agree or disagree with the whole statement? If you genuinely lean neither way, choose “Neutral.”",
          },
        ],
      },
    ],
  },
  {
    number: "11",
    id: "eq-standardization",
    aliases: ["eq-quality"],
    question: "Reliability and validity · Does a point or two matter?",
    title: "How accurate are online EQ tests?",
    lead: "EQ60 helps you identify emotional and communication habits. To check how accurately you read someone’s feelings, ask them. You could give consistent answers and still misunderstand them every time.",
    blocks: [
      {
        type: "cards",
        columns: 2,
        title: "Do consistent answers mean accurate results?",
        items: [
          {
            badge: "Reliability",
            title: "How consistent are scores over time?",
            text: "To estimate test-retest reliability, researchers ask a group to repeat the questionnaire under similar conditions after an interval and compare scores. Your own two scores can’t answer that question.",
            fields: [{ label: "What can one round of testing tell us?", text: "The correlations among the 15 items in each dimension tell us about internal consistency. Stability over time requires a separate test." }],
          },
          {
            badge: "Validity",
            title: "Does a high Empathy score mean you understood?",
            text: "You might remember listening patiently but miss that the other person cared most about how you split the work. To see whether scores reflect behavior, compare self-reports with independent observations or the other person’s feedback.",
            fields: [{ label: "How can you check one conversation?", text: "Write down what you think worried the other person. Then ask them to describe it in their own words. What details did you miss?" }],
          },
        ],
      },
      {
        type: "referenceScale",
        title: "Why do 92 and 93 fall in different bands?",
        axes,
        bands,
        caption: "The public example uses standard scores from 55–145, with 100 at the center of the model. The next two scores illustrate the cutoff only. They are not sample results. Which scores are possible depends on the reference parameters. A 92 falls under “Developing” and a 93 under “Relatively steady.” Bands help you navigate the report. Crossing a cutoff alone tells you little about a change in communication skills.",
      },
      {
        type: "note",
        title: "The sample shows 87 for Emotion regulation and 89 for Relationship management. Where should you start?",
        text: "Both fall under “Developing.” We lack the measurement error data needed to interpret a two-point gap. Think back to recent arguments. If you calm down but rarely finish the conversation, try agreeing on a time to pick it up again.",
      },
      {
        type: "cards",
        columns: 2,
        items: [
          {
            title: "What evidence supports FermatMind EQ60?",
            text: "There’s preliminary evidence for the item content. Internal consistency, test-retest reliability, the four-dimensional structure and comparability across groups still need testing for this version. Research on other emotional intelligence measures can’t establish those properties for this questionnaire.",
            link: link("See how we calculate the four standard scores", "#eq-scoring"),
          },
          {
            title: "What falls outside the scope of the report?",
            text: "The provisional reference model cannot give you a national ranking. A low score cannot diagnose a mental health condition. Employers cannot use this self-report alone to judge character, leadership ability or suitability for a job.",
            link: guide,
          },
        ],
      },
    ],
  },
  {
    number: "12",
    id: "eq-practice",
    question: "What can you practice during your next disagreement?",
    title: "Can practice improve your EQ?",
    lead: "You can practice recognizing emotions, understanding concerns and managing your reactions. On average, people in training studies improved. To see what helps you, start with a disagreement. Record what you understood and what you did next.",
    blocks: [
      {
        type: "cards",
        title: "How do researchers tell whether training works?",
        columns: 2,
        items: [
          {
            badge: "2019 · 58 studies",
            title: "What evidence supports practice?",
            text: "Mattingly and Kraiger reviewed published and unpublished studies of emotional intelligence training. Both before-and-after comparisons and comparisons with control groups supported the benefits of training overall. Studies used different measures.",
            link: literature[5],
          },
          {
            badge: "2024 · Workplace training",
            title: "Why include a control group?",
            text: "Familiarity alone can improve performance the second time you do a task. Mehler and colleagues compared employees who received training with controls to estimate the additional improvement. Results varied widely, and some studies were at risk of bias.",
            link: link("Mehler et al. · Methods and limitations", "https://doi.org/10.1186/s40359-024-02198-3"),
          },
        ],
      },
      {
        type: "evidenceIntervals",
        title: "How much does workplace training help on average?",
        source: study,
        data: [
          { label: "Training vs. control · 27 studies", value: 0.47, low: 0.31, high: 0.62 },
          { label: "Before vs. after · 50 studies", value: 0.44, low: 0.29, high: 0.59 },
        ],
        caption: "The 2024 review covered training in emotional intelligence, empathy and emotion regulation. Dots show average effects and lines show 95% confidence intervals. The analyses overlap, so neither study counts nor effects can be added together. The earlier chart shows the subset included in the follow-up analysis. The intervals reflect uncertainty about the average effect. They do not predict your individual score change.",
      },
      {
        type: "note",
        title: "Does 0.47 mean a 47% improvement in EQ?",
        text: "The standardized mean difference (SMD) puts results from different scales on a common metric. Here, 0.47 means the training and control groups differed by about half a standard deviation on average. It cannot be read as a percentage or converted into points you might gain on EQ60.",
      },
      {
        type: "cards",
        title: "Track one behavior for a week",
        caption: "Pick a familiar situation and write down what you did last time. Try one change. On day seven, compare similar conversations. If you haven’t had a chance to try it, keep observing. A week gives you a convenient time to review your notes. The studies did not establish how quickly these exercises work.",
        columns: 2,
        variant: "workshop",
        items: [
          {
            badge: "Exercise A · Empathy",
            title: "Check their concern before offering advice",
            text: "“Sounds like you’re worried we won’t have enough time. Did I get that right?”",
            fields: [
              { label: "When to try it", text: "When a colleague says the project might run late, let them finish. Say what you think the problem is and give them a chance to correct you." },
              { label: "Make a note", text: "I thought the deadline was too tight for him. He said his biggest worry was that no one would maintain the project after delivery." },
              { label: "Review on day seven", text: "What did you learn this time that you missed when you went straight to advice? Did that change what you suggested?" },
            ],
          },
          {
            badge: "Exercise B · Emotion regulation and relationship management",
            title: "Pause the argument and agree on a time to return",
            text: "“I’m getting worked up. I could use ten minutes. Can we pick this up at eight?”",
            fields: [
              { label: "When to try it", text: "When dividing up chores, notice if you start talking faster or interrupting. Ask if everyone is willing to take a break before you step away." },
              { label: "Make a note", text: "We agreed to talk again at eight. When my alarm went off, I went back to the living room and listened to the rest of their weekend plans." },
              { label: "Review on day seven", text: "Think back to recent disagreements. When did you resume as agreed? If you keep missing the time, choose one that works better for both of you." },
            ],
          },
        ],
      },
      { type: "links", items: [practice] },
    ],
  },
  {
    number: "13",
    id: "faq",
    aliases: ["trio-faq-heading"],
    question: "Before you start",
    title: "Emotional intelligence test FAQ",
    lead: "The 60 questions take about 10 minutes. Open a question to see which results are free or what a score of 100 means in your report.",
    blocks: [],
  },
] as const satisfies Thirteen<SelfReportChapter>;

export const faq: FlagshipFaq = [
  {
    question: "What does an emotional intelligence test measure?",
    answer:
      "FermatMind EQ60 measures how you rate your everyday emotional responses across four dimensions: Self-awareness, Emotion regulation, Empathy and Relationship management. Recognizing that you feel hurt and explaining what you need are separate steps. Looking at each score helps you decide what to practice.",
  },
  {
    question: "How long does the EQ test take? Do results cost anything?",
    answer:
      "The 60 questions take about 10 minutes. Start without signing up. If responses pass quality checks, all four scores and basic interpretations are free. Otherwise, you get quality feedback only. Paying cannot reveal those scores. If your responses pass the checks, you can make a one-time purchase for the full report, which explains how scores fit together and offers practical suggestions. No subscription is required. The public example uses fixed simulated responses.",
  },
  {
    question: "Is an EQ score of 100 normal? What counts as excellent?",
    answer:
      "In EQ60, 100 is the center of the reference model. It cannot tell you whether you’re “normal.” Each dimension uses a standard score scale of 55–145. There’s no universal cutoff for excellence across tests. Scores from 93 up to but excluding 108 are labeled “Relatively steady.” This helps you read the report. It cannot establish that you always behave consistently or tell you your national rank.",
  },
  {
    question: "Are online EQ tests accurate?",
    answer:
      "Online self-reports can reveal your usual ways of responding. Memory, recent events and how you want to come across can all shape your answers. FermatMind EQ60 still needs further testing of its test-retest reliability and four-dimensional structure. Ask someone who knows you to recall a specific exchange and see how closely your accounts of what happened match.",
  },
  {
    question: "Does a low EQ score mean I’m a poor communicator?",
    answer:
      "A low score on one dimension tells you little about how you communicate across all settings. You might rarely disagree in a new team yet easily divide chores at home. Consider whether you had a chance to speak and what consequences worried you. Then decide whether to practice speaking up or seek better conditions for the conversation.",
  },
  {
    question: "How do EQ and IQ differ?",
    answer:
      "Emotional intelligence involves recognizing, understanding and handling emotions. Intelligence tests usually assess cognitive performance such as reasoning. FermatMind EQ60 asks about everyday reactions. Reasoning tasks have answers you can check. Even if both reports show 100, the meaning depends on each scale and reference. You can’t convert one to the other.",
  },
  {
    question: "Can I improve my EQ? How long will it take?",
    answer:
      "Some studies show average improvements after training. They can’t predict how much your score will change or when. Spend a week tracking one behavior, such as restating what you heard before offering advice. What the other person corrects may tell you more about specific changes than comparing two scores a week apart.",
  },
  {
    question: "Why do EQ scores differ so much across sites?",
    answer:
      "Check the task first. Some tests ask what you usually do. Others ask you to judge which response fits a situation best. Even self-reports can differ in items, scales and reference groups. To track change, use the same version under similar conditions and check the scoring units on both reports.",
  },
];
