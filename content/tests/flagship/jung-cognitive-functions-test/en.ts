import type { CognitiveGuide } from "../schema";
export const guide = {
  locale: "en",
  intro:
    "Think back over the past three months. Answer 64 questions about how you take in information and make decisions. See all eight scores, their ranking and your chart for free, with no sign-up.",
  subtitle: "Which clues do you notice first?",
  end: "Think of a decision you made this week",
  endnote:
    "Think back over the past three months and rate how often you used each approach. The 64 questions take about 13 minutes. See all eight scores and your chart for free.",
  chapters: [
    {
      id: "benefits",
      title: "What will I learn from my eight scores?",
      lead: "A changed deadline gives you a clue. The next step could be to predict which milestone will slip, check a previous project or call the person waiting. Your chart lets you compare all three habits.",
      number: "01",
      question: "01   /   Understand your result",
      variant: "layeredReport",
      cards: [
        {
          title: "Free after submission",
          text: "See the eight scores, their order, three balances and a chart. Read about your two highest processes and any ties, plus a type comparison when the scores support one.",
        },
        {
          title: "Optional full report",
          text: "Compare your strongest habits under pressure, explore five job tasks and practice a conversation. Take the five-step plan with you in a downloadable PDF.",
        },
      ],
      group: "Understand your result",
    },
    {
      id: "compare",
      title: "What are Jung’s eight cognitive functions?",
      lead: "The eight functions describe ways of taking in information and making judgments. Combine sensing, intuition, thinking or feeling with an inward or outward focus. The two letters name a process, not a whole person.",
      number: "02",
      question: "02   /   Understand your result",
      variant: "moduleBreakdown",
      cards: [
        {
          title: "Sensing · S",
          text: "What did you notice in the room or remember from the last visit?",
        },
        {
          title: "Intuition · N",
          text: "What pattern connects the changes? What other paths could open up?",
        },
        {
          title: "Thinking · T",
          text: "Does the rule hold up? Which criteria would make a decision actionable?",
        },
        {
          title: "Feeling · F",
          text: "Which values matter here? How might the people involved experience this choice?",
        },
      ],
      tone: "warm",
    },
    {
      id: "functions",
      title: "Ni, Ne, Si, Se, Ti, Te, Fi and Fe in everyday decisions",
      lead: "Imagine a project is late. Read the eight possible first questions below and pick two you would actually ask. Then check what each question might miss.",
      number: "03",
      question: "03   /   Understand your result",
      variant: "groupedDimensions",
      cards: [],
    },
    {
      id: "balance",
      title: "How do function pairs and the 16 types fit together?",
      lead: "Start with the eight independent scores. A pair compares two processes. A balance compares two averages. A type stack gives a theoretical order to check against your own experience.",
      number: "04",
      question: "04   /   Understand your result",
      variant: "relationshipMap",
      cards: [
        {
          title: "Function pairs",
          text: "Read in both directions. Ni may suggest a trend, while Se checks what is happening now. Both can be high.",
        },
        {
          title: "Three balances",
          text: "Take the mean on each side, then subtract right from left. I and E refer to the direction of attention. They cannot tell you how sociable someone is.",
        },
        {
          title: "Reference order",
          text: "The model compares all 16 patterns. Dominant, auxiliary, tertiary and inferior are positions in a model. A close result can leave several possibilities open.",
        },
      ],
      tone: "warm",
    },
    {
      id: "sample",
      title: "How to read a cognitive functions test result",
      lead: "These three comparisons use one fictional report. Open it on desktop or mobile and check the numbers yourself. The third-highest score is particularly easy to confuse with a type’s third function.",
      number: "05",
      question: "05   /   Understand your result",
      variant: "distributionCases",
      cards: [
        {
          title: "A clear lead",
          text: "Ni leads Te by 12.5 points. Think of a plan that changed. Did you anticipate a new direction before assigning the next task?",
        },
        {
          title: "A tie at the midpoint",
          text: "Ne and Fe tie. Recall two moments in one meeting. Who suggested alternatives? Who asked for a quieter colleague’s view?",
        },
        {
          title: "Third by score or third in a stack?",
          text: "Ti ranks third by score. INTJ places Fi third in this reference model. When did you check a definition, and when did a personal commitment guide you?",
        },
      ],
    },
    {
      id: "scenario",
      title: "Can one decision reveal which cognitive functions someone uses most?",
      lead: "One decision tells us too little to rank someone’s cognitive functions. We can check where Galileo recorded points of light near Jupiter each night. Those notes can’t tell us how he usually made decisions in other settings.",
      number: "06",
      question: "06   /   Eight examples of observation and inference",
      variant: "documentedActivity",
      cards: [],
      group: "Check the evidence",
      tone: "warm",
    },
    {
      id: "scoring",
      title: "How is each score calculated?",
      lead: "Each process has eight items. Each answer earns one to five points. Try changing one answer by one step and watch what happens to that process alone.",
      number: "07",
      question: "07   /   Check the evidence",
      variant: "transformScore",
      cards: [
        {
          title: "Add eight answers",
          text: "Four 4s and four 5s add up to 36. The lowest possible total is 8, the highest is 40.",
        },
        {
          title: "Convert to 0–100",
          text: "Subtract 8 and multiply by 3.125. The example yields 87.5, matching Ni in the sample.",
        },
        {
          title: "Check the midpoint",
          text: "A total of 24 gives 50. Several response patterns can produce it. It tells you nothing about how many people scored below you.",
        },
      ],
    },
    {
      id: "retest",
      title: "Why do my cognitive functions rank differently on a retest?",
      lead: "Planning a visit might draw on past experience (introverted sensing, Si). Leading the tour gives you more chances to respond to what you see (extraverted sensing, Se).",
      number: "08",
      question: "08   /   How does a change of role affect scores?",
      variant: "contextComparison",
      cards: [
        {
          title: "Planning the visit with last year’s notes",
          text: "Your notes say the walk from the station took 20 minutes last year. The new map shows two extra crossings, so you bring the meeting time forward. You’ve used a past experience to estimate how much time to allow.",
        },
        {
          title: "Changing course at the entrance",
          text: "The main entrance is closed. At the backup entrance, a line is forming at the left gate. You direct the rest of the group to the right.",
        },
        {
          title: "Compare like with like",
          text: "Compare two planning days or two visits. Check whether you had the same role, time and information before reading a change as a new habit.",
        },
      ],
      tone: "warm",
    },
    {
      id: "apply",
      title: "Cognitive functions, MBTI or Jungian archetypes?",
      lead: "Think about a disagreement at work. To retrace what you noticed and how you reached a decision, explore the eight cognitive functions. For your usual preferences across situations, try MBTI. If you wonder why you keep stepping in to mediate, start with the 12 archetypes.",
      number: "09",
      question: "09   /   Which personality test should I take?",
      variant: "assessmentBoundary",
      cards: [
        {
          title: "Cognitive functions test",
          text: "Your team has two proposals. Do you first check whether everyone means the same thing by “finished,” or ask who would have to work late? Compare Ti and Fe. When did you use each approach in recent discussions?",
        },
        {
          title: "MBTI preferences",
          text: "Think about choosing a proposal at work, planning a trip and dividing chores at home. What do you usually weigh first? MBTI describes four preference pairs. Bringing up a rule in one meeting tells you little about your overall preference for Thinking or Feeling.",
        },
        {
          title: "Jungian archetypes",
          text: "You might step in because you want to support a colleague who’s overwhelmed or because you want to restore order. Read the Caregiver and Ruler descriptions. Which motive fits your experience more closely?",
        },
      ],
    },
    {
      id: "start",
      title: "How long does the 64-question test take?",
      lead: "Set aside about 13 minutes. No account is needed. Use the same three-month window for all 64 questions so your answers describe comparable situations.",
      number: "10",
      question: "10   /   Take the test",
      variant: "threeSteps",
      cards: [
        {
          title: "Recall one event",
          text: "Choose a meeting, a trip or a small disagreement from the past three months.",
        },
        {
          title: "Rate frequency",
          text: "Pick one of five answers. There is no correct choice. Keep the same browser if you pause.",
        },
        {
          title: "Read your result",
          text: "Check all eight scores for free. Open the full interpretation and PDF only if you choose to purchase them.",
        },
      ],
      group: "Take the test",
      tone: "dark",
    },
    {
      id: "validity",
      title: "How accurate is a Jung cognitive function test?",
      lead: "The formula tells you exactly how an answer changes a score. It cannot tell you how closely that score reflects daily life. Use this example to separate a small gap from a firm conclusion.",
      number: "11",
      question: "11   /   Take the test",
      variant: "stepRuler",
      cards: [
        {
          title: "A single step",
          text: "One step on one question changes its process score by 3.125. That is the scale’s resolution. No margin of error has been established for this form.",
        },
        {
          title: "No clear lead",
          text: "If the highest and lowest scores are within 3.125 points, read the eight together. Even with a clear lead, the closest type can still be uncertain.",
        },
      ],
      tone: "warm",
    },
    {
      id: "limits",
      title: "Can I use the results at work or in relationships?",
      lead: "Use your report to design a small trial. Start with one situation you can repeat, change one action and check the outcome with another person.",
      number: "12",
      question: "12   /   Take the test",
      variant: "evidenceScope",
      cards: [
        {
          title: "A work handoff",
          text: "Write one line about what might be delayed and another about who will check it by Friday. Ask the recipient to repeat the next step. Revise the line they found unclear.",
        },
        {
          title: "A difficult conversation",
          text: "Write down what you heard and what you inferred. Read back the first line and invite a correction. Keep a note of what changed in the second line.",
        },
      ],
    },
    {
      id: "faq",
      title: "Jungian cognitive functions test FAQ",
      lead: "Questions about access, close scores and type comparisons.",
      number: "13",
      question: "13   /   Take the test",
      variant: "partiallyOpen",
      cards: [],
    },
  ],
  examples: {
    Ni: "Three missed handoffs suggest a recurring bottleneck. What evidence could disprove it?",
    Ne: "Could we ship in parts or borrow a team? Generating options and forecasting one outcome are separate moves.",
    Ti: "Do we mean coded or tested when we say done? A clear definition can still leave the deadline open.",
    Te: "Which deliverable can we verify by Friday? A deadline alone cannot resolve an ambiguous requirement.",
    Fi: "What promise would I regret breaking? My priority may differ from the team's.",
    Fe: "Who has not had a chance to object? Silence can mean several things.",
    Si: "How long did the last review take? Check whether the scope has changed.",
    Se: "Watch a live handoff. A single delay may be temporary.",
  },
  portraits: [
    {
      personId: "zhuge-liang",
      displayName: "Zhuge Liang",
      evidenceId: "e1",
      activity:
        "Before leaving on campaign, Zhuge Liang named Guo Youzhi, Fei Yi and Dong Yun in his memorial to the emperor, Chu Shi Biao, advising Liu Shan to consult them first on palace affairs.",
      interest: "Seek advice",
      prompt:
        "Whose perspective would you seek before handing over a decision?",
    },
    {
      personId: "florence-nightingale",
      displayName: "Florence Nightingale",
      evidenceId: "e1",
      activity:
        "Nightingale charted two years of military deaths by month, using color to distinguish the causes.",
      interest: "Compare records",
      prompt: "Which categories would let you check a proposed explanation?",
    },
    {
      personId: "xu-xiake",
      displayName: "Xu Xiake",
      evidenceId: "e2",
      activity:
        "Tracing the source of the Yangtze, Xu Xiake compared the Min and Jinsha rivers in his account Su Jiang Ji Yuan.",
      interest: "Check a route",
      prompt: "What observation would make you question a familiar account?",
    },
    {
      personId: "marie-curie",
      displayName: "Marie Curie",
      evidenceId: "e1",
      activity:
        "Pitchblende was more radioactive than its uranium content could explain. The Curies separated the material and measured the radioactivity of each fraction.",
      interest: "Explain a discrepancy",
      prompt: "Which part would you measure separately first?",
    },
    {
      personId: "galileo-galilei",
      displayName: "Galileo Galilei",
      evidenceId: "e1",
      activity:
        "Galileo initially thought the lights were fixed stars. In The Starry Messenger, he showed how their positions changed.",
      interest: "Revise a prediction",
      prompt: "What would you record over time to check your first guess?",
    },
    {
      personId: "rosa-parks",
      displayName: "Rosa Parks",
      evidenceId: "e1",
      activity:
        "In 1955 a Montgomery bus driver ordered Parks to give up her seat to a white passenger under segregation rules. She refused and was arrested.",
      interest: "Name a principle",
      prompt:
        "What would you want others to understand about a boundary you set?",
    },
    {
      personId: "li-qingzhao",
      displayName: "Li Qingzhao",
      evidenceId: "e1",
      activity:
        "In her afterword to the Record of Metal and Stone, Li recalled pawning clothes with her husband when money was tight to buy inscriptions at Xiangguo Temple. At home they unrolled and read them together.",
      interest: "Choose what matters",
      prompt: "When time is scarce, what would you still make time for?",
    },
    {
      personId: "nelson-mandela",
      displayName: "Nelson Mandela",
      evidenceId: "e1",
      activity:
        "On the day of his release, Mandela addressed the crowd outside Cape Town City Hall. He began by describing himself as a servant of the people.",
      interest: "Consider the audience",
      prompt: "How would you check what the audience hoped to hear?",
    },
  ],
  faq: [
    {
      question: "Is the cognitive functions test free? Can I see all eight scores?",
      answer: "Yes. You get all eight scores, rankings, a chart, three balance comparisons and a basic interpretation for free. If the pattern is clear enough, you’ll also see a possible type. A one-time purchase adds the full report with examples of communication and reactions under pressure, plus a PDF download.",
    },
    {
      question: "How long will it take? What if I act differently at work and at home?",
      answer: "Allow about 13 minutes for 64 questions. Choose one of five frequency options based on the last three months. You might routinely check who’s doing what at meetings but rarely do that on trips with friends. Use the setting in the question and recall several similar occasions before answering.",
    },
    {
      question: "Which Jung test should I take to explore my role on a team?",
      answer: "The eight functions describe how you gather information and make decisions. The archetypes explore what draws you to a role. When you volunteer to research a problem, the functions test asks how you look for clues. The archetypes test explores what you hope to get out of doing the research.",
    },
    {
      question: "Is this an official MBTI cognitive functions test? Why might my results differ?",
      answer: "No. FermatMind wrote these questions independently. MBTI® combines four pairs of preferences. Here, you rate how often you use eight approaches. The report compares those scores with 16 reference patterns. When results differ, consider which descriptions fit your recent decisions before settling on a label.",
    },
    {
      question: "If two functions tie for first, how do I identify my dominant function?",
      answer: "Keep both in view. The last time a deadline changed, did you first anticipate what else might slip or check who could take over? Look for another time when you reversed that order. Even a 3.125-point gap amounts to moving one answer by one step.",
    },
    {
      question: "Can low scores reveal my shadow functions?",
      answer: "No. A low score means you reported using an approach less often. You may have had few opportunities to use it. A fixed procedure can leave little room to suggest alternatives. Notice what you do next time there’s no established way to handle a problem.",
    },
    {
      question: "When should I retake the test after changing jobs?",
      answer: "Wait until you’ve had several comparable experiences in the new role. Look at responsibilities alongside your scores. If a colleague used to gather feedback and you now lead discussions, you have more opportunities to ask for other people’s views. That can change your answers.",
    },
    {
      question: "Do I need an account? Will friends see my scores if I share the sample?",
      answer: "No account is required. Everyone who opens the public sample sees the same fictional answers and scores. To show a friend how to read a report, share the sample link. Return to your own results in the browser you used for the test and check which link you’re sharing.",
    },
  ],
} as const satisfies CognitiveGuide;
