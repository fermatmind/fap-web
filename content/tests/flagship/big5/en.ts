import sample from "@/lib/reports/fixed-samples/en-big5_90.json";
import type { EditorialBlock, Slot } from "../editorial";
import type { FlagshipPortrait, FlagshipFaq, Three } from "../schema";

const projection = sample.big5_public_projection_v1;
const norm = sample.big5_report_engine_v2.norm_evidence;
const names: Record<string,string> = {
  "N1": "Anxiety",
  "E1": "Friendliness",
  "O1": "Imagination",
  "A1": "Trust",
  "C1": "Self Efficacy",
  "N2": "Anger",
  "E2": "Gregariousness",
  "O2": "Artistic Interests",
  "A2": "Morality",
  "C2": "Orderliness",
  "N3": "Depression",
  "E3": "Assertiveness",
  "O3": "Emotionality",
  "A3": "Altruism",
  "C3": "Dutifulness",
  "N4": "Self Consciousness",
  "E4": "Activity Level",
  "O4": "Adventurousness",
  "A4": "Cooperation",
  "C4": "Achievement Striving",
  "N5": "Immoderation",
  "E5": "Excitement Seeking",
  "O5": "Intellect",
  "A5": "Modesty",
  "C5": "Self Discipline",
  "N6": "Vulnerability",
  "E6": "Cheerfulness",
  "O6": "Liberalism",
  "A6": "Sympathy",
  "C6": "Cautiousness"
};
if (!norm.comparison_allowed || !norm.show_precise_percentiles || norm.age_range !== "18-60" ||
  norm.sample_n !== 120000 || norm.norm_version !== "big5.norms.2026Q2.form90.v1") throw Error("Review Big Five sample reference");
export const reference = norm.sample_n.toLocaleString("en-US") + " global IPIP-NEO responses (ages 18–60)";
function score(key: string) {
  const vector = key.length === 1 ? projection.trait_vector : projection.facet_vector;
  const value = vector.find(row => row.key === key)?.percentile;
  if (typeof value !== "number" || !Number.isFinite(value)) throw Error("Missing sample percentile " + key);
  return value;
}
function facet(axis: string) {
  if (!names[axis]) throw Error("Missing facet "+axis);
  return {axis, value:score(axis), label:names[axis]};
}

export const traits = [
  ["O","Openness","Openness","openness","enjoys new experiences and asks what else might be possible","starts with familiar methods and draws on experience","When a task is unfamiliar, would you try a new approach or reach for a proven one? "],
  ["C","Conscientiousness","Conscientiousness","conscientiousness","plans ahead and follows through on commitments","adjusts along the way and relies more on reminders","Once you have a goal, do you follow a plan or work out the details as you go? "],
  ["E","Extraversion","Extraversion","extraversion","joins conversations and enjoys lively events","prefers smaller groups and enjoys time alone","After a group gathering, do you feel energized or ready for some time alone? "],
  ["A","Agreeableness","Agreeableness","agreeableness","considers the other person’s perspective and looks for common ground","holds a position and asks others to explain theirs","When you disagree, do you look for common ground first or state your position right away? "],
  ["N","Neuroticism","Neuroticism","neuroticism","notices signs of stress quickly and may worry for longer","feels less tense under pressure and tends to recover quickly","When plans change suddenly or someone criticizes your work, do you keep thinking about what might go wrong or quickly regain your composure? "],
] as const;

const contrasts = [
  ["Picture the scene as a story unfolds","Focus on what actually happened"],
  ["Stop to admire the colors in a window display","Walk by without noticing the color scheme"],
  ["Can describe the mix of feelings at a reunion","Find it easier to describe what everyone did"],
  ["Try an unfamiliar activity on a day off","Choose a familiar pastime"],
  ["Read several articles to understand one idea","Look up the theory when you need it"],
  ["Reconsider a rule after hearing a different view","Stick with principles that have stood the test of time"],
  ["Trust yourself to figure out an unfamiliar task","Check what guidance is available before judging your chances"],
  ["Return tools to their usual places","Keep tools wherever they’re within reach"],
  ["Deliver on time without a reminder","Put off sending work until someone asks"],
  ["Set a harder goal once you meet the brief","Move on once you meet the agreed standard"],
  ["Start even tedious tasks on schedule","Need a deadline or a nudge to get started"],
  ["Weigh the time and cost before saying yes","Decide first and adjust if problems arise"],
  ["Chat about your life with someone you’ve just met","Wait until you know someone before sharing personal news"],
  ["Get a group together when you have time off","Spend free time alone or with one or two friends"],
  ["Suggest a next step when everyone hesitates","Hear everyone out before taking a position"],
  ["Enjoy packing several activities into a day","Leave breathing room between activities"],
  ["Seek out thrills on vacation","Prefer familiar, low-risk activities on vacation"],
  ["Can’t wait to share exciting news","Feel a quieter sense of satisfaction"],
  ["Give a new colleague the benefit of the doubt","Wait to see how they follow through"],
  ["Disclose facts that could weaken your negotiating position","Tend to leave out facts that could hurt your case"],
  ["Offer to take work off a busy teammate’s plate","Wait until someone asks for help"],
  ["Look for a compromise as tempers rise","Keep debating the issue even when things get tense"],
  ["Downplay your role in a success","Say what you did especially well"],
  ["Feel someone else’s distress as they describe it","Focus first on the facts and possible solutions"],
  ["Dwell on what could go wrong before anything happens","Wait for concrete signs before planning a response"],
  ["Get angry quickly at unfair treatment","Rarely lose your temper over a slight"],
  ["Feel discouraged for days after a setback","Shift your attention soon after a disappointment"],
  ["Replay a conversation and wonder how you came across","Rarely dwell on a verbal slip"],
  ["Plan to watch one episode and end up watching more","Stop as planned even at a cliffhanger"],
  ["Feel overwhelmed when several urgent tasks collide","Can usually set priorities under pressure"],
] as const;
const marked = new Set(["O6","C2","C5","E2","E3","E5"]);
const groups = traits.map(([axis, name, english, slug, high, low], index) => ({
  overview: english + " · Higher scores: " + high + ". Lower scores: " + low + ".",
  title: axis + " · " + name, href: "/en/personality/big-five/" + slug,
  rows: contrasts.slice(index*6, index*6+6).map(([high,low], j) => {
    const id = axis + (j+1);
    return { id, label: id + " " + facet(id).label, high, low, mark: marked.has(id) };
  }),
}));
const readings = traits.map(([axis, name,,,,,behavior]) => ({ label: axis + " " + name, value: score(axis), behavior }));
const profile = (axis: string, ids: Three<string>) => ({
  baseline: { label: traits.find(t => t[0] === axis)![1], value: score(axis) },
  facets: ids.map(facet),
});
export const slots = {
  1: { type: "layeredReport", readings,
    free: { title: "Free, no account required", items: ["See all five scores and your overall profile","Read a brief interpretation of each trait"] },
    paid: { title: "Optional full report, one-time purchase", items: ["Compare all 30 facets within their respective traits","Explore everyday examples and practical next steps"] },
    next: { label: "05  Low Extraversion, yet decisive in meetings?", href: "#trio-insight" } },
  2: {
    type: "timeline",
    question: "How did researchers find five traits in a dictionary?",
    context: [
      "In 1936, Gordon Allport and Henry Odbert collected 17,953 terms for describing people from an English dictionary. Consider “talkative,” “sociable” and “bold.” When people rate someone they know, which words tend to describe the same person?",
      "In 1961, Ernest Tupes and Raymond Christal found five recurring factors in trait ratings across eight samples. Later studies using peer nominations and personality adjectives found similar patterns, giving researchers a common framework for describing individual differences. ",
    ],
    reading:{
      comparison:{
        labels:["Split at the midpoint","A continuous scale"],
        example:"Introvert or extrovert", point:{label:"Extraversion",value:51}, peer:49, peerJoiner:" and ",
        unit:"Reference percentile", caption:"Illustration using a single reference group. The 49th and 51st percentiles are two percentile points apart.",
      },
      historyLink:{label:"Explore the Big Five model ↗",href:"/en/personality/big-five"},
      interpretation:{
        title:"Do the 49th and 51st percentiles mean different personalities?",
        text:"Imagine two people who take the same Extraversion questionnaire and rank at the 49th and 51st percentiles. A cutoff at the 50th would put them in separate categories. A continuous score preserves the distance between them so you can see just how close they are.",
      },
      takeaway:{
        title:"Do similar scores mean similar habits?",
        text:"Two people with similar Conscientiousness scores may approach work quite differently. One loves making lists. The other sticks with tedious tasks until they’re done. Compare Orderliness and Self Discipline to see where their habits diverge.",
      },
      glossary:{label:"What OCEAN stands for ↗",href:"/en/articles/ocean-traits-what-the-five-letters-mean"},
    },
    nodes: [
      { year:1936, title:"Personality lexicon", text:"Collected descriptive terms from an English dictionary", source:{label:"Allport & Odbert",href:"https://doi.org/10.1037/h0093360"} },
      { year:1961, title:"Eight samples", text:"Five factors recurred across eight samples", source:{label:"Tupes & Christal",href:"https://books.google.com/books/about/Recurrent_Personality_Factors_Based_on_T.html?id=HlGIjgEACAAJ"} },
      { year:1963, title:"Peer ratings", text:"Peer nominations yielded five factors", source:{label:"Norman",href:"https://pubmed.ncbi.nlm.nih.gov/13938947/"} },
      { year:1990, title:"Lexical studies", text:"Tested the five-factor pattern with multiple methods", source:{label:"Goldberg",href:"https://doi.org/10.1037/0022-3514.59.6.1216"} },
      { year:1992, title:"NEO PI-R manual", text:"Six facets per domain", source:{label:"Costa & McCrae",href:"https://books.google.com/books/about/Revised_NEO_Personality_Inventory_NEO_PI.html?id=H_jXtgAACAAJ"} },
      { year:2014, title:"IPIP-NEO-120", text:"120 items measuring 30 facets", source:{label:"Johnson",href:"https://doi.org/10.1016/j.jrp.2014.05.003"} },
    ],
    scrollHint:"Swipe to explore all six milestones →",
    caption:"From dictionary entries to five-factor inventories, 1936–2014. Select a milestone to read the source.",
    measures:{title:"A cutoff separates close neighbors",text:"Labels alone can exaggerate the difference between two people close to the midpoint."},
    limits:{title:"See both positions",text:"Both scores sit near the middle. That small gap tells you little about who enjoys socializing more."},
    design:{title:"Does every Big Five test have 90 questions?",text:"The model sets no fixed length. FermatMind covers six facets per trait with three items each, for 90 in all. The mix of 49 positively keyed and 41 reverse-keyed items aims to reduce the effect of agreeing out of habit."},
    scoring:{label:"How scoring works →",href:"#big5-scoring"},
  },
  3: { type: "groupedDimensions", headers: ["Facet","Higher scores","Lower scores"], groups },
  4: {
    type:"measurementHierarchy",
    structure:"Why can extraversion look different from person to person?",
    levels:[
      {title:"18 items per trait",text:"Extraversion covers enjoying company, speaking up and seeking excitement, among other tendencies. Asking “Are you outgoing?” leaves it unclear which one you have in mind."},
      {title:"Six facets per trait",text:"You might love traveling with friends and happily skip whitewater rafting. Asking separately about Gregariousness and Excitement Seeking preserves that distinction."},
      {title:"Three angles on each facet",text:"One item might describe a situation you rarely encounter. Three prompts reduce reliance on a single setting. The 49 positively keyed and 41 reverse-keyed items help account for habitual agreement. Respond to each statement as written."},
    ],
    scope:"What comes from research, and what did FermatMind design?",
    framework:{title:"The public item pool and the facet framework",text:"IPIP is a public collection of personality items. FermatMind draws on the NEO framework of five domains and 30 facets. Other Big Five questionnaires may use different facets and lengths.",source:{label:"Browse the IPIP item pool ↗",href:"https://ipip.ori.org/"}},
    implementation:{title:"FermatMind’s 90-item questionnaire",text:"FermatMind selected the items, developed English and Chinese wording and built its scoring and reports. This version differs from the NEO-PI-R and IPIP-NEO-120. Evidence for those instruments cannot establish reliability or validity for this one."},
    reference:{title:"How we use 120,000 responses",text:" The public example uses a broader global IPIP-NEO open-data reference sample of adults aged 18–60. It does not represent the population of any one country."},
  },
  5: { type: "profileCases", cases: [
    { ...profile("E",["E2","E3","E5"]), title: "Low Extraversion, yet decisive in meetings?",
      misconception: "A low Extraversion score might make you expect someone to wait for others to speak.",
      truth: "In the sample report, Assertiveness and Gregariousness are high while Excitement Seeking is low. Someone can enjoy leading a group decision and have little appetite for thrills.",
      scene: "Imagine a teammate who sketches three routes on a whiteboard and rallies everyone around a group hike. When someone suggests a zip line, he opts to wait at the bottom.",
      question: "At your last group outing, did you volunteer to organize it? Would you still join in if the activity involved more risk?" },
    { ...profile("C",["C2","C3","C5"]), title: "Detailed plans on paper, yet stuck at step one?",
      misconception: "A midrange Conscientiousness score can make planning and follow-through look equally unremarkable.",
      truth: "Here, Orderliness is high, Dutifulness falls near the middle and Self Discipline is low. Organizing work and sticking with repetitive tasks can pose quite different challenges.",
      scene: "On Monday, he sorts his travel receipts by date. The expense form stays blank for three days. On Thursday a colleague offers to check the figures with him, and he finally enters the first receipt.",
      question: "Think of something you put off. Were you unsure what to do first, or did you know the next step and still struggle to start?" },
    { ...profile("O",["O1","O2","O6"]), title: "Average Openness, yet willing to rethink a rule?",
      misconception: "The overall score gives few clues about which ideas someone might reconsider.",
      truth: "Imagination and Artistic Interests fall near the middle, while Liberalism is higher. Hearing another perspective might prompt this person to question a long-held principle.",
      scene: "He once thought it fair to schedule every meeting on headquarters time. After learning that remote colleagues always had to join at dawn, he proposes rotating the inconvenient time slot.",
      question: "Whose perspective last changed your mind about a rule you supported? Which detail made you reconsider?" },
  ] },
  9: { type: "behaviorComparison", scenes: [
    { dilemma: "You settle on a plan before hearing the brief", explanation: "With higher Assertiveness, you may offer advice early and take silence as agreement.", boundary: "Has the other team checked capacity? Who else needs a say?", action: "Ask what can’t change, then ask “If we deliver on Friday, what would have to wait?”" },
    { dilemma: "You accept a rush job despite a full calendar", explanation: "A strong preference for cooperation may lead you to put their concerns ahead of your own.", boundary: "Can you say no? If your manager sets priorities, check with them first.", action: "Spell out the trade-off. “We can deliver the essentials on Friday or everything on Tuesday. Which works better?”" },
    { dilemma: "Three outlines, still no first draft", explanation: "High Orderliness might make you want every heading in place before you write.", boundary: "If the purpose of the weekly update is unclear, ask the reader what they need.", action: "Write three lines covering progress, obstacles and next steps. Give yourself ten minutes before you touch the formatting." },
    { dilemma: "The draft is done, the figures are unchecked", explanation: "Repetitive checks can be especially hard to sustain with lower Self Discipline.", boundary: "Are any figures missing? List the gaps and who can fill them.", action: "Split the figures into thirds. Check the first batch as soon as you finish writing and schedule the other two." },
    { dilemma: "A complaint puts you on the defensive", explanation: "Neuroticism reflects sensitivity to stress. In a tense moment, criticism of one action can feel like a rejection of you.", boundary: "What exactly did your partner say? If you face threats or abuse, put safety first. You don’t have to blame your sensitivity.", action: "Take a break and agree on a time to return. “I’m feeling tense. Can we talk at eight about splitting tonight’s chores?”" },
    { dilemma: "You say yes and feel resentful", explanation: "Cooperation, a facet of Agreeableness, may lead you to spare your partner’s feelings and hold back your own needs.", boundary: "Did you agree freely or worry about what might happen if you objected? Can you negotiate on equal terms?", action: "Acknowledge their feelings and set a limit. “I know you’re tired. I can do the dishes. I need you to get groceries tomorrow morning.”" },
  ], headers: { tool:"Assessment",question:"Question it answers",difference:"How it compares",use:"When to use it" },
  tools: [
    { tool:"Big Five · 90 items",question:"Which behaviors recur across situations?",difference:"Continuous scores capture five broad traits and differences within each.",use:"Understand seemingly conflicting habits" },
    { tool:"MBTI · 93 / 144 items",question:"How do I prefer to take in information and decide?",difference:"The four classic preference pairs omit a separate Neuroticism scale. Type letters cannot be converted to Big Five scores.",use:"Discuss preferences and communication" },
    { tool:"DISC · 60 items",question:"How do I usually work with others?",difference:"Focuses more narrowly on how often you use four styles of behavior.",use:"Adjust team communication and feedback" },
    { tool:"Enneagram · 105 items",question:"Which motives sound familiar?",difference:"Offers possible motives to consider. Behavior frequency alone cannot establish intent.",use:"Explore recurring concerns" },
    { tool:"Holland · 60 items",question:"Which activities attract me at work?",difference:"Measures six interests. Enjoying a task and how you approach it are separate questions.",use:"Choose tasks to try" },
    { tool:"Career test · 94 items",question:"How do interests, work style and practical constraints fit together?",difference:"Adds practical constraints to career exploration. Traits provide only part of the picture.",use:"Weigh specific job options" },
  ] },
  11: { type: "interpretationBands", accuracy: "The public example places Extraversion at the 28th percentile. The model estimates that this score exceeds about 28% of the reference group’s scores. A different group could put the same answers at a different percentile.",
    points: readings, focus: "E Extraversion",
    bands: [
      { label: "0–30 · Lower", end:30, meaning:"Look for occasions when you act differently from your usual low-end pattern." },
      { label: "31–69 · Middle", end:69, meaning:"Both patterns may feel familiar. What changes your choice?" },
      { label: "70–100 · Higher", end:100, meaning:"When does this tendency help, and when does it become a burden?" },
    ],
    critical:" 30 and 31 sit one point apart. Crossing a label boundary hardly makes two people different kinds of company.",
    sample:{title:"Who are the 120,000 people in the sample?",text:"The example draws on global IPIP-NEO open data for adults aged 18–60. This broader sample is not nationally representative. Without a suitable reference, the report maps the mean to a linear 0–100 score. It tells you where you fall on the scale, without ranking you against people."},
    limits:{title:"What requires other evidence?",items:["Openness describes how you approach experience. It cannot establish IQ.","Higher Neuroticism reflects stress sensitivity. It cannot diagnose a mental disorder.","Conscientiousness cannot replace a work sample or serve as a hiring cutoff."]} },
  12: { type:"effectChart", studies:[
    {summary:"Conscientiousness and performance · 54 meta-analyses",statistic:"ρ",values:[{label:"Work",value:.20},{label:"School",value:.28}],
      scope:"In this review, the correlation with academic performance exceeded that with job performance by 0.08.",
      interpretation:"Both correlations were positive. The gap describes the strength of association and cannot predict an individual’s extra grade points.",
      source:{label:"Zell & Lesick (2022) · PMID 34687041",href:"https://pubmed.ncbi.nlm.nih.gov/34687041/"} },
    {summary:"Occupational outcomes · 92 meta-analyses, 175 variables",statistic:"ρ̄M",values:[{label:"Mean across variables",value:.20}],
      scope:"Researchers synthesized 92 meta-analyses, aligning the direction of associations with 175 occupational variables so favorable outcomes counted in the same direction before averaging.",
      interpretation:"This 0.20 spans many outcomes beyond job performance. It describes an overall trend and cannot predict your next performance rating.",
      source:{label:"Wilmot & Ones (2019) · PMID 31666330",href:"https://doi.org/10.1073/pnas.1908430116"} },
  ],
  experiment:{action:"Experiment A · A tidy list and a late start",example:"“Tomorrow at nine I’ll enter the first invoice. I’ll wait ten minutes before organizing the folders.”",output:"For seven days, track similar tasks. Note planned and actual start times, whether you had everything you needed and where you got stuck.",check:"On day seven, compare tasks under similar conditions. If missing materials kept delaying you, gather them first next time. One instance is too little to go on."} },
} satisfies Record<Slot, EditorialBlock>;

export const socialExperiment = {action:"Experiment B · Worried you’ll run out of energy",example:"“I’d love to see you. Could we sit somewhere quiet? I’m planning to head home at eight.”",output:"For each outing this week, note your worries beforehand, noise levels and how long you stayed. Rate your fatigue before leaving home and again as you leave the event.",check:"On day seven, compare outings of similar length and group size. Where did fatigue change most? If nothing is comparable, leave the question open."};

export const faq: FlagshipFaq = [
  {question:"Do I need all 30 facets once I know my five scores?",answer:"The five scores give you an overview. If one feels surprising, look at the facets behind it. In the sample report, Conscientiousness sits at the 43rd percentile, Orderliness at the 77th and Self Discipline at the 5th. Someone who organizes every task carefully may still struggle to get started on time."},
  {question:"Is the Big Five test free? Do I need an account?",answer:"You can answer all 90 questions and see your five scores and basic interpretations for free without registering. The optional full report adds your 30 facet scores and detailed interpretations for a one-time payment, with no subscription. You can preview the format for free using the public report based on example answers."},
  {question:"Does high Neuroticism mean I have a mental health condition?",answer:"A score alone cannot tell you that. Neuroticism describes how readily you tend to feel worried, tense or discouraged. A high score cannot diagnose an anxiety disorder, and a low score cannot rule out distress. If worry regularly disrupts sleep, work or relationships, you can seek professional support at any score."},
  {question:"Is the sample’s Extraversion score of 28 the same as 28 out of 100?",answer:"No. The 28th percentile means this score is estimated to exceed about 28% of scores in the global reference sample. A linear score of 28/100 only tells you where the score falls on the scale. Before comparing two reports, check both the units and the reference populations."},
  {question:"Which is more stable, the Big Five or MBTI? Can my result change?",answer:"Both results can change. Comparing test-retest reliability requires evidence for specific versions in similar populations over comparable intervals. A small shift near an MBTI preference boundary may change a letter. Big Five scores preserve the distance, so a move from lower to middle can be as little as one percentile point."},
  {question:"Can I use this test to choose a career or make a hiring decision?",answer:"Use it to explore work preferences. This self-report alone cannot determine a career or a hiring decision. Someone who prefers small groups may thrive in sales. Ask how much time the role involves cold calling versus following up with existing clients. Skills, work samples and performance provide more direct evidence of suitability."},
  {question:"Why do I enjoy public speaking if my Extraversion is low?",answer:"Extraversion combines Gregariousness, Assertiveness, Excitement Seeking and other facets. You may enjoy making a case on stage and routinely skip the reception. Think of occasions when you had a choice. How often did you volunteer to speak, and how often did you stay to mingle?"},
  {question:"Are the Big Five, OCEAN and IPIP-NEO the same questionnaire?",answer:"The Big Five is a personality model. OCEAN stands for its five traits. IPIP is a public item pool, and IPIP-NEO refers to a family of questionnaires built from it. FermatMind uses its own 90-item version. Even reports listing 30 facets can differ in wording, scoring and reference groups, so scores aren’t interchangeable."},
];

export const stories = [
  {"personId": "c-v-raman", "sourceTitle": "1921 · Bring a voyage observation into optical research", "evidenceId": "e1", "interest": "Asking why", "activity": "The deep blue Mediterranean led Raman to ask how light scattering affects the color of water. When you spot something unfamiliar, do you investigate immediately or jot it down and wait for it to recur?", "shortName": "C. V. Raman"},
  {"personId": "maria-sibylla-merian", "sourceTitle": "1705 · Show insects and host plants on the same plate", "evidenceId": "e1", "interest": "Showing connections", "activity": "Merian drew a pineapple and stages of a butterfly’s development on one plate. Do you describe observations one at a time or line them up to look for connections?", "shortName": "Maria Sibylla Merian"},
  {"personId": "ada-lovelace", "sourceTitle": "1843 · Use Bernoulli numbers to specify operations", "evidenceId": "e1", "interest": "Sequencing a task", "activity": "In Note G, Lovelace tabulated the steps for calculating Bernoulli numbers. Faced with a complex task, do you map out the steps or try a first run?", "shortName": "Ada Lovelace"},
  {"personId": "yi-sun-sin", "sourceTitle": "1592–1598 · Keep a dated record of daily observations during wartime", "evidenceId": "e1", "interest": "Keeping records", "activity": "Yi’s seven-volume wartime diary contains almost daily entries from 1592 to 1598. When life gets busy, do you write a little each day or look back at the weekend?", "shortName": "Yi Sun-sin"},
  {"personId": "nelson-mandela", "sourceTitle": "1990 · Define a role of service in his release address", "evidenceId": "e1", "interest": "Public speaking", "activity": "Mandela addressed a crowd from the balcony of Cape Town City Hall. With an unfamiliar audience, would you open the conversation or let someone else introduce the topic?", "shortName": "Nelson Mandela"},
  {"personId": "khama-iii", "sourceTitle": "1895 · Bring a joint appeal to public meetings in Britain", "evidenceId": "e1", "interest": "Sharing the floor", "activity": "Khama III traveled to Britain with two other chiefs and spoke in Halifax. In a joint presentation, do you divide up the material or build on what the previous speaker said?", "shortName": "Khama III"},
  {"personId": "savitribai-phule", "sourceTitle": "Mid-nineteenth century · Combine school leadership with outreach to families", "evidenceId": "e1", "interest": "Offering support", "activity": "Phule and her husband opened a school for girls and urged families to send their daughters. When a friend hesitates, do you ask about their concerns or offer to go along the first time?", "shortName": "Savitribai Phule"},
  {"personId": "marie-de-rabutin-chantal-marquise-de-sevigne", "sourceTitle": "1671 · Continue a relationship in writing after departure", "evidenceId": "e1", "interest": "Noticing emotions", "activity": "Madame de Sévigné wrote about changes in daily life after her daughter left. When do you miss someone most, at goodbye or as familiar routines resume?", "shortName": "Madame de Sévigné"},
] as const satisfies readonly (FlagshipPortrait & { shortName: string; sourceTitle: string })[];

export const dimensionGuide = {
  intro:{
    lead:"Each trait has its own 0–100 scale. FermatMind labels 0–30 lower, 31–69 middle and 70–100 higher. These ",
    bands:"score ranges",
    explanation:" help you find your bearings without judging your personality. Two people with the same Conscientiousness score may excel at different things, from setting priorities to finishing tedious work. To see ",
    facets:"what an overall score can hide",
    closing:", think about planning an event. How do you choose a format, divide the work and handle surprises?",
  },
  examples:{
    O:["How do you pick a format?","Higher scorers might try something the group has never done. Lower scorers might start with last year’s plan and keep what worked.","What would you choose with plenty of time and money?"],
    C:["How do you keep things moving?","Higher scorers might draw up a checklist and track each task. Lower scorers might set a few key dates and adapt day by day.","How do you decide what to do next without reminders?"],
    E:["How do you join the first meeting?","Higher scorers might introduce themselves to several new people. Lower scorers might listen first and catch up with one or two afterward.","Do you start more conversations with familiar people?"],
    A:["How do you handle disagreement?","Higher scorers might ask about everyone’s concerns and seek a compromise. Lower scorers might name the sticking point and press for reasons.","What were your first words the last time you disagreed?"],
    N:["What if the venue cancels?","Higher scorers may keep worrying even after securing a replacement. Lower scorers may feel a jolt of tension and settle once the new plan is in place.","How long do you keep thinking about a problem once it’s solved?"],
  },
  sample:["Why the late start with a complete checklist?"," Putting tasks in order and starting on time involve different facets of Conscientiousness.","Where did you get stuck the last time you put something off?"],
} as const;

export const modelDiagram = {
  "lead": "FermatMind’s 90-item test uses the Five-Factor Model.",
  "title": "How do five traits translate into 90 questions?",
  "traits": "5 traits",
  "facets": "6 facets per trait",
  "items": "3 items per facet",
  "company": "Enjoys traveling with friends",
  "adventure": "Would rather skip whitewater rafting",
  "examples": "One everyday example for each highlighted facet.",
  "caption": "5 traits × 6 facets × 3 items = 90 items",
  "next": "See how to read your Big Five results"
};

export const measurementLeads = {
  2:"Most Big Five tests ask you to describe your usual thoughts, feelings and behavior. Five continuous scales capture how you approach new experiences, follow through, socialize, cooperate and respond to stress. The initials of Openness, Conscientiousness, Extraversion, Agreeableness and Neuroticism spell OCEAN.",
  3:"Each trait has six facets. Compare the two examples and consider where you usually fall. Amber links take you to the sample analysis in section 05.",
  4:"Certain personality descriptions tend to go together. People who enjoy meeting new friends may also seek out group activities. The model groups related tendencies into five broad traits. Each trait is a continuum, and you have a score on each one.",
};
export const chapterMeta = [
  {"id": "how-it-works", "label": "Why take the test?", "title": "What can the Big Five tell you?", "aliases": ["trio-results"], "variant": "resultShowcase"},
  {"id": "why-choose", "label": "Why five?", "title": "What is a Big Five personality test?", "aliases": ["why-choose-title"], "variant": "structure"},
  {"id": "trio-exploration", "label": "Is higher better?", "title": "What do the five trait scores mean?", "aliases": ["trio-matrix-heading"], "variant": "dimensionSpectrum"},
  {"id": "big5-model", "label": "How do 30 facets fit into five traits?", "title": "What theory underlies the Big Five test?", "aliases": ["big5-method"], "variant": "framework"},
  {"id": "trio-insight", "label": "Why can a facet score differ from the overall trait score?", "title": "How do I read my Big Five results?", "aliases": ["trio-explorer-panel"], "variant": "comparisonCards"},
  {"id": "big5-stories", "label": "Can one act define us?", "title": "What can eight historical records teach us about personality?", "aliases": [], "variant": "showcaseGrid"},
  {"id": "big5-scoring", "label": "From mean to percentile", "title": "How are Big Five scores calculated?", "aliases": ["trio-method", "trio-method-heading"], "variant": "scoring"},
  {"id": "big5-retest", "label": "What if I retest years later?", "title": "Do personality traits change with age?", "aliases": [], "variant": "stageComparison"},
  {"id": "big5-application", "label": "After the report", "title": "How can you use the Big Five at work and in relationships?", "aliases": ["trio-scenario-heading", "trio-choice-heading"], "variant": "toolsCompare"},
  {"id": "big5-start", "label": "From answers to results", "title": "How do I take the Big Five test?", "aliases": [], "variant": "steps"},
  {"id": "big5-standardization", "label": "Reliability and validity", "title": "How accurate is an online Big Five test?", "aliases": [], "variant": "evidenceBoundary"},
  {"id": "big5-action", "label": "What does research show?", "title": "Can Conscientiousness predict grades and job performance?", "aliases": [], "variant": "actionPlan"},
  {"id": "faq", "label": "Before you begin", "title": "Big Five test FAQs", "aliases": ["trio-faq-heading"], "variant": "faq"},
] as const;

export const more = {
  3: [{"label": "Explore all 30 facets", "href": "/en/personality/big-five/facets"}],
  4: [{"label": "Read the scoring method", "href": "/en/personality/big-five/methodology"}],
  5: [{"label": "Why do facets differ across models?", "href": "/en/articles/big-five-30-facets-explained-with-model-caveats"}],
  8: [{"label": "When is it worth retaking the Big Five?", "href": "/en/articles/when-to-retest-big-five-and-what-a-score-change-means"}],
  11: [{"label": "Recognize self-report bias", "href": "/en/articles/big-five-self-report-bias-and-response-context"}, {"label": "How do reliability and validity differ?", "href": "/en/reliability-validity"}],
  12: [{"label": "Continue with a 30-day observation plan", "href": "/en/articles/big-five-30-day-observation-and-review-plan"}],
} as const;
export const toolLinks = ["", "/en/articles/big-five-personality-test-vs-mbti", "/en/articles/big-five-vs-disc-measurement-and-workplace-language", "/en/articles/big-five-vs-enneagram-traits-and-motivation-stories", "/en/articles/big-five-vs-riasec-personality-traits-and-career-interests"];
