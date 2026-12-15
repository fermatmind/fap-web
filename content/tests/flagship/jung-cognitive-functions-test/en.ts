import type { CognitiveGuide } from "../schema";
export const guide = {
  locale: "en",
  intro:
    "When plans change, do you look for a pattern or check what just happened? Rate 64 everyday situations. Get eight independent scores and a free chart without signing up. A full report with PDF is optional.",
  subtitle: "Which clues do you notice first?",
  end: "Think of a decision you made this week",
  endnote:
    "Recall what you actually did over the past three months. You can start with one question and return in this browser.",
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
      title: "Eight documented decisions, eight questions for you",
      lead: "Each portrait links to a recorded episode. Read what happened and decide what you would have checked. The questions are for you. We have no test scores for these people.",
      number: "06",
      question: "06   /   Check the evidence",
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
      title: "Why might my ranking change on a retest?",
      lead: "Compare what your role required on each occasion. You may plan a visit one week and guide people around the next. Those jobs give you different opportunities to use the same process.",
      number: "08",
      question: "08   /   Check the evidence",
      variant: "contextComparison",
      cards: [
        {
          title: "Before the visit",
          text: "The route has changed twice. Compare the latest map with last year’s notes. Record which difference changed your schedule.",
        },
        {
          title: "On the day",
          text: "The entrance is blocked. Walk the alternative route and check where the group slows down. Note what you could only discover on site.",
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
      lead: "Think about a disagreement at work. Are you trying to understand which information you trusted, how you generally prefer to decide or why you took a particular role?",
      number: "09",
      question: "09   /   Check the evidence",
      variant: "assessmentBoundary",
      cards: [
        {
          title: "Cognitive functions",
          text: "Which clues did I use? Eight scores let you compare checking a rule with noticing how a decision affects someone.",
        },
        {
          title: "MBTI preferences",
          text: "Which approach do I tend to prefer across situations? Use the four preference pairs to explore a broader pattern.",
        },
        {
          title: "Jungian archetypes",
          text: "Which role draws me in, and why? Explore motives behind taking charge, caring for someone or looking for answers.",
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
      title: "Frequently asked questions about the test",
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
        "How many soldiers died of disease and how many of wounds? Nightingale charted two years of deaths by month and cause, making the difference clear.",
      interest: "Compare records",
      prompt: "Which categories would let you check a proposed explanation?",
    },
    {
      personId: "xu-xiake",
      displayName: "Xu Xiake",
      evidenceId: "e2",
      activity:
        "Which river should one follow upstream to trace the Yangtze? In Su Jiang Ji Yuan, his account of the river’s source, Xu Xiake compared the Min and Jinsha rivers, questioning the traditional route along the Min.",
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
        "Galileo initially took the points of light near Jupiter for fixed stars. After repeated observations, he published their changing positions in The Starry Messenger, revising his first judgment.",
      interest: "Revise a prediction",
      prompt: "How many observations would make you revise your first guess?",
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
      question: "What does a Jung cognitive function test measure?",
      answer:
        "It asks how often you use eight ways of noticing information and making judgments. The 12 archetypes explore roles and motives instead.",
    },
    {
      question: "Is this an official Myers-Briggs cognitive functions test?",
      answer:
        "No. FermatMind wrote these items independently. MBTI® describes four preference pairs. Here you get eight scores and a tentative comparison with 16 type patterns.",
    },
    {
      question: "How long does the test take?",
      answer:
        "Allow about 13 minutes for 64 items. Answer for the past three months and use all five frequency options as needed.",
    },
    {
      question: "Is the full cognitive functions test free?",
      answer:
        "All eight scores, the chart, three balances and initial explanations are free. A one-time purchase adds a full interpretation and PDF.",
    },
    {
      question: "What if two functions share the top score?",
      answer:
        "Ties share a rank. A gap of 3.125 is only one response step. A flat profile may have no type suggestion.",
    },
    {
      question: "Can low scores reveal my shadow functions?",
      answer:
        "No. A rarely used process might reflect your circumstances. The report offers alternatives to try under pressure.",
    },
    {
      question: "When is it worth taking the test again?",
      answer:
        "After your routine changes, collect fresh examples before retaking it. Compare similar situations and note any change in responsibilities.",
    },
    {
      question: "Do I need an account to see my results?",
      answer:
        "No. Keep this browser available to return to your private result. The public sample uses fictional answers.",
    },
  ],
} as const satisfies CognitiveGuide;
