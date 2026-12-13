import type { ArchetypeLandingContent, FlagshipCard, FlagshipPortrait, FlagshipLink } from "../schema";

export const guide = "/en/learn/jung-archetypes";
export const sample = "/en/reports/samples/archetypes";
export const take = "/en/tests/jung-archetypes/take";
export const sources = [
  {
    label: "Jung, The Archetypes and the Collective Unconscious",
    href: "https://press.princeton.edu/books/ebook/9781400850969/the-collected-works-of-c-g-jung-volume-9-part-1",
  },
  {
    label: "Pearson, Awakening the Heroes Within",
    href: "https://books.google.com/books/about/Awakening_the_Heroes_Within.html?id=SsMUXTwQUuQC",
  },
  {
    label: "Mark and Pearson, The Hero and the Outlaw",
    href: "https://www.mheducation.com/highered/mhp/product/hero-outlaw-building-extraordinary-brands-through-power-archetypes.html",
  },
] as const;
// Keep score indices in the public report order. The atlas has its own reading order.
export const names = [
  "Hero",
  "Sage",
  "Explorer",
  "Creator",
  "Ruler",
  "Caregiver",
  "Magician",
  "Lover",
  "Jester",
  "Everyperson",
  "Innocent",
  "Rebel",
] as const;
export const families = [
  [
    "Stability and order",
    "Someone keeps canceling on Saturdays. How can the reading room open on time?",
    "Caregiver",
    "Ruler",
    "Creator",
  ],
  [
    "Independence and exploration",
    "Just one reader has asked for evening hours. Is a trial worth it?",
    "Innocent",
    "Explorer",
    "Sage",
  ],
  [
    "Change and breakthrough",
    "A child can’t borrow books without proof of a local address. What would you do?",
    "Hero",
    "Rebel",
    "Magician",
  ],
  [
    "Belonging and connection",
    "A newcomer is sitting alone in the corner. How would you help them feel at ease?",
    "Everyperson",
    "Lover",
    "Jester",
  ],
] as const;
const roles = {
  Caregiver: [
    "caregiver",
    "The Caregiver wants to share the load and worries that someone may be struggling alone.",
    "When a coworker needs time off at short notice, you ask what worries them most and cover their evening shift.",
    "You always volunteer, hoping someone will notice you need a break too. Resentment can build.",
    "The Everyperson cares about equal turns. The Caregiver notices who needs a breather most.",
  ],
  Ruler: [
    "ruler",
    "The Ruler looks for clear responsibilities and worries a task may fall through the cracks.",
    "When a coworker takes leave, you split the evening tasks between two people, agree on a handover time and name a backup contact.",
    "Even shift swaps need your approval. When you step away, nobody knows what to do.",
    "The Hero steps in personally. The Ruler wants to know who can cover the next absence.",
  ],
  Creator: [
    "creator",
    "The Creator wants to bring an idea to life and may find it frustrating to copy what already exists.",
    "Details keep getting lost at handover. You turn scattered notes into a diagram showing unfinished tasks at a glance.",
    "You keep starting over to perfect the diagram. The people on duty still can’t use it.",
    "The Magician looks for a change in how people work together. The Creator also cares about the quality of the diagram itself.",
  ],
  Innocent: [
    "innocent",
    "The Innocent values trust and may dread having to stay on guard.",
    "A friend misses your plans. You ask if something happened on the way, giving them a chance to explain.",
    "After several cancellations, you still make excuses for them and keep clearing your weekends.",
    "The Sage wants to understand each cancellation. The Innocent hopes to feel confident about meeting next time.",
  ],
  Explorer: [
    "explorer",
    "The Explorer wants room to choose a path and may feel confined by routine.",
    "When a friend cancels, you put the itinerary away and follow an unfamiliar riverbank until dark.",
    "You rush somewhere new on every trip and never get the four seasons of the same street on camera as planned.",
    "The Sage wonders why the river changed course. The Explorer wants to walk the old channel.",
  ],
  Sage: [
    "sage",
    "The Sage looks for the reasons behind events and worries about being misled by appearances.",
    "Two travel guides disagree. You check the museum notice and discover one guide still lists winter hours.",
    "Even with the hours confirmed, you keep checking reviews until you miss the last bus.",
    "The Explorer will try going there. The Sage first wants to know why the guides disagree.",
  ],
  Hero: [
    "hero",
    "The Hero wants to rise to a challenge and may fear being powerless when it matters.",
    "The system fails the day before a demo. You tackle the hardest part and restore the essential features first.",
    "Asking for help feels like defeat. You work alone until dawn, turning down even a teammate’s offer to take a shift.",
    "The Rebel questions the demo rules. The Hero wants to overcome the difficulty within them.",
  ],
  Rebel: [
    "rebel",
    "The Rebel questions unreasonable limits and worries about having to follow precedent without a choice.",
    "The demo requires the same information on three forms. You lay them side by side and propose keeping just one.",
    "In your rush to cut steps, you remove the only review that helps newcomers spot omissions.",
    "The Hero finds a way to meet the deadline. The Rebel asks whether this hurdle still serves a purpose.",
  ],
  Magician: [
    "magician",
    "The Magician hopes to change a situation and may worry that nothing will make a difference.",
    "Every demo ends in silence. You let clients try the product and hear them describe their real difficulties for the first time.",
    "Eager for change, you explain a client’s hesitation for them and miss their actual concern.",
    "The Creator wants a compelling demo. The Magician looks for a shift in the conversation.",
  ],
  Everyperson: [
    "everyperson",
    "The Everyperson values equal footing and is alert to the risk of anyone being left out.",
    "Over dinner, colleagues reminisce. You fill in the backstory so a new coworker can join in.",
    "You’d rather skip weekly dinners but nod along whenever someone suggests one for fear of seeming aloof.",
    "The Lover values a shared understanding between two people. The Everyperson notices who can’t get a word in.",
  ],
  Lover: [
    "lover",
    "The Lover seeks closeness with someone special and may worry about growing apart.",
    "A friend keeps starting to speak at dinner and stopping. You walk with them afterward and give them time to finish.",
    "You read a friend’s need for solitude as distance. The more you seek reassurance, the more pressure they feel.",
    "The Caregiver worries about a friend’s difficulties. The Lover treasures the chance to speak openly together.",
  ],
  Jester: [
    "jester",
    "The Jester wants everyone to enjoy the moment and may feel uneasy when tension builds.",
    "Two people get heated at dinner. You tell an embarrassing story about yourself, and after a laugh everyone can talk again.",
    "You rush to lighten every awkward moment, interrupting several attempts by a friend to apologize sincerely.",
    "The Everyperson wants everyone included. The Jester wants everyone to relax.",
  ],
} as const;
const cards: FlagshipCard[] = families.flatMap(([family, , ...members]) =>
  members.map((name) => {
    const [slug, drive, strength, overuse, comparison] = roles[name];
    return {
      badge: family + " · 4 items",
      title: name,
      text: drive,
      fields: [
        { label: "In daily life", text: strength },
        { label: "When overused", text: overuse },
        { label: "How the roles differ", text: comparison },
      ],
      link: { href: guide + "/" + slug, label: "Explore the " + name + " archetype" },
    };
  }),
);
const portraits: FlagshipPortrait[] = [
  {
    personId: "zhuge-liang",
    displayName: "Zhuge Liang",
    evidenceId: "e1",
    interest: families[0][0],
    alternatives: "Ruler vs Caregiver",
    activity:
      "Before leaving on campaign, Zhuge Liang named Guo Youzhi, Fei Yi and Dong Yun in his memorial to the emperor, Chu Shi Biao, advising Liu Shan to consult them first on palace affairs.",
    prompt:
      "Before leaving your team for a while, would you clarify who has final say or help your stand-in tackle the problem they dread most?",
  },
  {
    personId: "florence-nightingale",
    displayName: "Florence Nightingale",
    evidenceId: "e1",
    interest: families[0][0],
    alternatives: "Caregiver vs Ruler",
    activity:
      "How many soldiers died of disease and how many of wounds? Nightingale charted two years of deaths by month and cause, making the difference clear.",
    prompt:
      "A scheduling gap keeps a colleague working late. Would you cover a shift first or review the schedule and set a rotation?",
  },
  {
    personId: "xu-xiake",
    displayName: "Xu Xiake",
    evidenceId: "e2",
    interest: families[1][0],
    alternatives: "Explorer vs Sage",
    activity:
      "Which river should one follow upstream to trace the Yangtze? In Su Jiang Ji Yuan, his account of the river’s source, Xu Xiake compared the Min and Jinsha rivers, questioning the traditional route along the Min.",
    prompt:
      "Two maps disagree about a river’s source. Would you follow an unfamiliar tributary first or compare terrain and waterways to locate the discrepancy?",
  },
  {
    personId: "marie-curie",
    displayName: "Marie Curie",
    evidenceId: "e1",
    interest: families[1][0],
    alternatives: "Sage vs Explorer",
    activity:
      "Pitchblende was more radioactive than its uranium content could explain. The Curies separated the material and measured the radioactivity of each fraction.",
    prompt:
      "An experiment produces a surprise. Would you first rule out causes one by one or follow the discovery into an experiment you’ve never tried?",
  },
  {
    personId: "galileo-galilei",
    displayName: "Galileo Galilei",
    evidenceId: "e1",
    interest: families[2][0],
    alternatives: "Rebel vs Sage",
    activity:
      "Galileo initially took the points of light near Jupiter for fixed stars. After repeated observations, he published their changing positions in The Starry Messenger, revising his first judgment.",
    prompt:
      "New data contradict a belief your team takes for granted. Would you openly question the consensus first or run more checks?",
  },
  {
    personId: "rosa-parks",
    displayName: "Rosa Parks",
    evidenceId: "e1",
    interest: families[2][0],
    alternatives: "Rebel vs Hero",
    activity:
      "In 1955 a Montgomery bus driver ordered Parks to give up her seat to a white passenger under segregation rules. She refused and was arrested.",
    prompt:
      "An unfair rule excludes a teammate. Would you first demand the rule be abolished or speak up to secure this opportunity for them?",
  },
  {
    personId: "li-qingzhao",
    displayName: "Li Qingzhao",
    evidenceId: "e1",
    interest: families[3][0],
    alternatives: "Lover vs Everyperson",
    activity:
      "In her afterword to the Record of Metal and Stone, Li recalled pawning clothes with her husband when money was tight to buy inscriptions at Xiangguo Temple. At home they unrolled and read them together.",
    prompt:
      "You finally find a rare book. Would you set aside an evening to read it with a close friend or bring it to a book club so everyone can join in?",
  },
  {
    personId: "nelson-mandela",
    displayName: "Nelson Mandela",
    evidenceId: "e1",
    interest: families[3][0],
    alternatives: "Everyperson vs Caregiver",
    activity:
      "On the day of his release, Mandela addressed the crowd outside Cape Town City Hall. He began by describing himself as a servant of the people.",
    prompt:
      "Your neighbors elect you as their representative. Would you first call a neighborhood meeting or visit people who find it hard to attend and speak up?",
  },
];
const links = (...items: FlagshipLink[]) => ({ type: "links" as const, items });
const note = (title: string, text: string) => ({ type: "note" as const, title, text });
const three = (items: readonly FlagshipCard[]) => ({ type: "cards" as const, columns: 3 as const, items });
const bookshopScenes: Record<(typeof names)[number], readonly [string, string]> = {
  Caregiver: [
    "Lighten the load",
    "The same parent keeps asking to swap shifts. You learn they have to take a child to class. You share the shift and cover the first hour. What a relief that they no longer have to ask around every week.",
  ],
  Ruler: [
    "Clarify responsibilities",
    "You assign a backup to every shift, set a confirmation time the night before and agree on whom to call if plans change. You relax when Saturday staff know where to get the key even with your phone off.",
  ],
  Creator: [
    "Redesign the schedule",
    "Nobody can tell which shifts are open after scrolling through the chat. You make an hourly board with movable name tags. When a first-time volunteer swaps shifts unaided, you know the design works.",
  ],
  Innocent: [
    "Start with trust",
    "Some doubt the reader meant it. You take them at their word and agree to bring a book each on Friday evening. Even if only you two show up, keeping that promise makes the evening worthwhile.",
  ],
  Explorer: [
    "Try it firsthand",
    "Curious who passes the reading room after dark, you stay late one Friday. You expect students, but a shop assistant comes in before a late shift. The surprise makes you want to try opening early too.",
  ],
  Sage: [
    "Find out what readers need",
    "You ask neighbors who rarely visit. Some work late, others simply don’t know when you close. You post the hours on the door first, then check how many still need evenings.",
  ],
  Hero: [
    "Meet the challenge",
    "The library accepts a school guarantee if the paperwork arrives before the break. You contact teachers and parents and complete each step. Before school ends Friday, the child can take home the half-read book.",
  ],
  Rebel: [
    "Question the requirement",
    "Even after the child gets an exception, you wonder why borrowing a used book requires proof of address. You collect other rejected applications and propose accepting a guardian’s contact details so the next child won’t need special permission.",
  ],
  Magician: [
    "Change the relationship",
    "You invite neighbors to put used books on a swap shelf. Children can bring books too and write recommendations. A child who once waited for adult approval now introduces others to stories.",
  ],
  Everyperson: [
    "Give everyone a say",
    "Regulars are choosing next month’s book. You pass the list to a newcomer, explaining that everyone gets a vote and can add a title. Even in silence, they have an equal say.",
  ],
  Lover: [
    "Build a connection",
    "You notice the newcomer returning to a poetry collection and ask which poem they love. You remember it next time. More than introducing them to everyone, you want to pick up your unfinished conversation.",
  ],
  Jester: [
    "Ease the tension",
    "They look nervous when introductions reach them. You suggest naming a book that captures today’s mood and go first with One Hundred Years of Solitude. Once they laugh and respond, you let them finish in their own words.",
  ],
};
const sceneGroups = families.map(([family, question, ...members]) => ({
  ...three(
    members.map((title) => {
      const [badge, text] = bookshopScenes[title];
      return { title, badge, text };
    }),
  ),
  title: family + " · " + question,
}));
const plot = <T extends import("../schema").ArchetypePlot["view"]>(view: T) => ({
  type: "archetypePlot" as const,
  view,
});
const examples: ArchetypeLandingContent["examples"] = [
  {
    title: "Public sample",
    source: "Fixed public sample",
    scores: [6.25, 87.5, 75, 62.5, 56.25, 50, 43.75, 37.5, 31.25, 25, 18.75, 12.5],
    reading:
      "Sage 87.5, Explorer 75. Facing an unfamiliar problem, you may want both a credible explanation and a new way to test it yourself.",
    action:
      "Think of your last research project. Once you had a reliable answer, how much did you still want to visit the site?",
  },
  {
    title: "Joint leaders",
    source: "Illustration",
    scores: [50, 56.25, 75, 75, 43.75, 37.5, 68.75, 50, 31.25, 62.5, 43.75, 25],
    reading:
      "Explorer and Creator both score 75, with Magician just one step lower. Any of the three could draw you to a new project.",
    action: "If you could choose the format but had to use the old method, what would you miss most?",
  },
  {
    title: "Close scores",
    source: "Illustration",
    scores: [50, 56.25, 50, 56.25, 50, 50, 56.25, 50, 56.25, 50, 50, 56.25],
    reading:
      "All twelve scores fall between 50 and 56.25. You may use different roles in different situations or often choose the middle option.",
    action: "Set rankings aside. Think of something you chose to spend time on without anyone asking.",
  },
];

const sampleReadings: Record<(typeof names)[number], string> = {
  Sage: "Sage ranks first. The four-item total is 18, a raw difference of 2 from Explorer. When choosing a class, the Sage checks its foundations and past reviews. Once you know enough to try a lesson, would more research change your decision?",
  Explorer:
    "Second, 12.5 points behind Sage. With both high, you might want to learn the principle and test it firsthand. Still wanting to try another route after a teacher demonstrates the full solution points toward the Explorer.",
  Creator:
    "6.25 points above Ruler, one response step on one item. Redesigning a shift schedule might appeal because you enjoy making complexity clear or because you want clear handovers. One step alone tells you little about which matters more.",
  Ruler:
    "6.25 above the scale midpoint. New team leads may identify more than usual with assigning work and clarifying responsibilities. When someone else runs an event, do you still volunteer to check who will wrap up?",
  Caregiver:
    "The four items total 12. Four 3s or two 2s and two 4s both land at the midpoint. The same score can hide differences like offering help at home but waiting for coworkers to ask.",
  Magician:
    "One step below the midpoint. Sometimes change begins with a different question. In a dispute you suggested trying both proposals, and the group began deciding on results. Compare experiences like this with the items too.",
  Lover:
    "Agreement falls below the midpoint here. The score can’t measure depth of feeling. Someone who rarely says “I miss you” might remember a friend’s show and reserve the whole evening. How did you show appreciation the last time you met?",
  Jester:
    "One step from both Lover and Everyperson. Someone who rarely jokes in formal settings might defuse tension easily with old friends. Compare two tense moments. Who makes it easier to relax?",
  Everyperson:
    "A total of 8 across four items reflects less agreement. You might dislike following the crowd yet care deeply about everyone having a voice. Separating the wish to fit in from the value you place on equality helps explain a low score.",
  Innocent:
    "68.75 points away from Sage in the same group. Checking before committing to a new partner may fit this sample. After several on-time deliveries, can you comfortably check less? That tells you more about how trust develops.",
  Rebel:
    "Second from last. You may follow an old process because you agree with it or lack permission to change it. Recall a time you really could drop burdensome approvals. Which steps did you keep and which did you cut?",
  Hero: "Lowest in the sample, with a four-item total of 5. Rarely volunteering for the hardest task may reflect how much risk you could take then. Compare a tight deadline with a practice run you can repeat. When would you welcome a challenge?",
};
const sampleCards = names
  .map((name, index) => ({ name, score: examples[0].scores[index] }))
  .sort((a, b) => b.score - a.score)
  .map(({ name, score }) => ({ title: name, badge: score + " points", text: sampleReadings[name] }));

// Illustrative answer combinations only. The public report supplies the scores.
const workedExamples: Record<(typeof names)[number], readonly [number, number, number, number, string]> = {
  Sage: [
    5,
    4,
    4,
    5,
    "Two steps below the maximum. Change one 4 to a 5 and the report shows 93.75. Only changing both gets you to 100.",
  ],
  Explorer: [4, 4, 3, 5, "A 3 and a 5 balance out. Choosing “Mostly like me” four times gives the same score."],
  Creator: [
    5,
    4,
    3,
    2,
    "The highest and a lower response can coexist. Replacing 5 and 2 with 4 and 3 narrows the spread without changing the total.",
  ],
  Ruler: [
    3,
    3,
    4,
    3,
    "Just one response above the middle puts you 6.25 points above the midpoint. Change that 4 back to 3 and the score returns to 50.",
  ],
  Caregiver: [
    2,
    4,
    2,
    4,
    "No middle responses, yet the result lands at the midpoint. A score of 50 alone can’t distinguish four 3s from highs and lows that balance out.",
  ],
  Magician: [
    2,
    3,
    3,
    3,
    "Three of four responses are in the middle. The fourth is one step lower, putting this score 6.25 below 50 and two steps from Ruler.",
  ],
  Lover: [
    4,
    3,
    2,
    1,
    "All four responses differ. Even with one “Mostly like me,” the other three bring the score below the midpoint.",
  ],
  Jester: [
    3,
    2,
    2,
    2,
    "One response is a step above four 2s. The apparent precision of 31.25 comes from rescaling and says nothing about how often the behavior occurs.",
  ],
  Everyperson: [
    2,
    2,
    2,
    2,
    "All four answers are “A little like me.” Lower one to 1 and raise another to 3. The changes cancel out and the score stays at 25.",
  ],
  Innocent: [
    1,
    2,
    2,
    2,
    "The total is 3 above the minimum. Three 2s each add one step. One 4 and three 1s give the same result.",
  ],
  Rebel: [
    1,
    1,
    2,
    2,
    "Two steps above the minimum. Raising two answers one step each has the same effect as raising one answer two steps.",
  ],
  Hero: [
    1,
    1,
    1,
    2,
    "Just one step above the minimum. Each item scores at least 1, so a total of 5 requires three 1s and one 2. You can’t tell which item received the higher rating.",
  ],
};
const calculationCards = sampleCards.map(({ title, badge }) => {
  const [a, b, c, d, explanation] = workedExamples[title];
  return { title, badge, text: `Example total ${a} + ${b} + ${c} + ${d} = ${a + b + c + d}. ${explanation}` };
});

// Hypothetical paired scores, independent of the public sample.
export const retest = {
  Ruler: [
    75,
    68.75,
    "You booked tickets and assigned rooms on a business trip but let friends plan your vacation. With one step down, consider how often you got to plan. When everyone has a say, will you still list responsibilities first?",
  ],
  Explorer: [
    62.5,
    75,
    "Just before the second test you tried an unfamiliar route alone. A memorable trip may come to mind more readily than everyday life. Back in your neighborhood, do you still detour to see a new shop?",
  ],
  Sage: [
    68.75,
    68.75,
    "The score stayed the same, moving from sole second place to a tie with Ruler as other scores changed. To see whether you check facts more often, compare what you looked up before each decision.",
  ],
  Creator: [
    56.25,
    62.5,
    "You just designed your first display from scratch after always using templates. The extra step may reflect more creative freedom. When you could choose the format in the past, did you make several drafts too?",
  ],
  Caregiver: [
    50,
    62.5,
    "While a relative recovered, you shopped and drove them around daily. You had more occasions to help. After they recover, notice what you still offer to do without being asked.",
  ],
  Hero: [
    62.5,
    50,
    "Last time you spent several nights fixing faults near a deadline. This project ran smoothly, with few emergencies. Compare two equally difficult tasks you could have declined to see whether you welcome challenges.",
  ],
  Rebel: [
    37.5,
    50,
    "You rarely questioned arrangements before but recently proposed cutting duplicate approvals several times. A new manager may be more receptive. Think of two times you could safely disagree. Which rule would you insist on changing?",
  ],
  Everyperson: [
    43.75,
    50,
    "When you joined a team, getting into lunchtime conversations mattered a lot. Once you know everyone, do you still want everyone involved in decisions? Wanting to fit in and valuing equality can go together.",
  ],
  Lover: [
    56.25,
    43.75,
    "Working apart left you seeing your partner less. Thinking only of outings might overlook the time you spend listening every evening. Include both ways of being together before interpreting this two-step gap.",
  ],
  Innocent: [
    50,
    37.5,
    "A recent broken promise came to mind first. Compare a collaborator who delivered as agreed. Are you more cautious with one person or hedging against every promise?",
  ],
  Magician: [
    31.25,
    37.5,
    "You had people write comments before speaking at weekly meetings, and quiet members began contributing. Last time, did you count only dramatic turning points and overlook the effect of smaller adjustments?",
  ],
  Jester: [
    25,
    25,
    "The total can stay unchanged as four answers shift. One step up and another down cancel out. You may joke less in meetings yet be more willing to lighten the mood with friends.",
  ],
} as const satisfies Record<(typeof names)[number], readonly [number, number, string]>;

const retestCards = Object.entries(retest).map(([title, [before, after, text]]) => ({
  title,
  badge: before + " → " + after,
  text,
}));

export const applications = [
  [
    "Caregiver",
    "Close relationships",
    "Ask before stepping in",
    "Your partner was too busy for lunch. You want to take over every chore, but you’ve had a long day too. Offer one specific thing and leave them room to choose.",
    "Can I cook tonight?",
  ],
  [
    "Lover",
    "Close relationships",
    "Make time for two",
    "Your partner keeps looking at their phone after work. You want to talk about your day but ask who they’re texting instead. Say what time together would look like and ask how long they need to unwind.",
    "Could we take a walk before bed?",
  ],
  [
    "Jester",
    "Close relationships",
    "Give them the floor after the joke",
    "A friend didn’t get past an interview. You tell an embarrassing story and they laugh briefly, then go quiet. The relief may be fleeting. Let them finish what they were saying.",
    "What were you saying? I’d like to hear the rest.",
  ],
  [
    "Hero",
    "Teamwork",
    "Take on the hard part without taking over",
    "A colleague’s draft stalls at data analysis. You’re tempted to rewrite it overnight. Identify the hardest step and work through the first entry together so they can finish the rest independently.",
    "Shall we work out the first one together?",
  ],
  [
    "Ruler",
    "Teamwork",
    "Clarify the handover",
    "The client changes the brief and each of you assumes the other will tell the designer. Agree who will pass it on and when to reply. Set a time to check in, then give each other space to work.",
    "I’ll tell design. Can we check together at four?",
  ],
  [
    "Everyperson",
    "Teamwork",
    "Include people who haven’t spoken",
    "Everyone nods in the meeting, but a new colleague closes their notebook. Give everyone a chance to add thoughts afterward and share a reservation yourself without putting them on the spot.",
    "I still have a concern. How about you?",
  ],
  [
    "Sage",
    "Personal expression",
    "Make your conclusion stand up to questions",
    "Two sales reports differ sharply. Explain that you found different cutoff dates, then show the gap after aligning them. Keep any unexplained difference visible.",
    "We still need to verify this difference.",
  ],
  [
    "Creator",
    "Personal expression",
    "Explain your creative choices",
    "A polished portfolio piece alone leaves readers guessing what you solved. Show the first draft alongside it and point out the step you removed to help new users understand.",
    "Only one thing changed between these versions.",
  ],
  [
    "Magician",
    "Personal expression",
    "Show your contribution through a change",
    "The same few people always speak at book club. You introduce written questions before discussion. When describing the trial, share a question that finally got discussed after previously going unheard.",
    "Let’s start with the written questions this time.",
  ],
  [
    "Explorer",
    "Career experiments",
    "Try an ordinary day in a new role",
    "A job appeals to you, but you’ve heard only about its most exciting project. Ask to help with a routine task, including organizing materials and rework. Which part would you willingly repeat?",
    "Could I help with one delivery from start to finish?",
  ],
  [
    "Rebel",
    "Career experiments",
    "Identify the constraint you want to change",
    "You want to leave because every revision requires duplicate entries. Propose entering it once while keeping essential checks. If the process gets simpler, would you still want to leave?",
    "Could we combine these entries for a week?",
  ],
  [
    "Innocent",
    "Career experiments",
    "Turn expectations into a concrete agreement",
    "An interviewer promises guidance for newcomers and you look forward to it. Ask about the last hire’s first assignment and who gave feedback when they got stuck.",
    "Who usually guides me in week one?",
  ],
] as const satisfies readonly (readonly [(typeof names)[number], string, string, string, string])[];

export const answerExamples = [
  [
    "Hero",
    "Take the hardest task",
    "Only one difficult problem remained and you took it. Before assignments were made, did the challenge itself appeal? Think of a time someone else offered to take over. What did you choose?",
  ],
  [
    "Sage",
    "Check one more source",
    "You checked every source for a report. When a manager needed only a rough figure, would you still investigate a discrepancy between two datasets? Notice when you usually feel you understand enough.",
  ],
  [
    "Explorer",
    "Take a detour somewhere new",
    "Last week you took an unfamiliar road while your usual one was under construction. Picture an unhurried weekend with both roads open. Which way would you turn?",
  ],
  [
    "Creator",
    "Redesign an existing solution",
    "You designed an invitation from scratch because the old one had no room for the address. When a template last worked perfectly well, did you still draw another version to get the effect you wanted?",
  ],
  [
    "Ruler",
    "Volunteer to divide up the work",
    "You assigned every task when it was your turn to chair a meeting. Planning dinner with friends and no designated organizer, would you check who’s booking and who’s telling everyone?",
  ],
  [
    "Caregiver",
    "Do a little extra for someone",
    "You covered an evening shift for a colleague on unexpected leave because policy required it. Think of a request you could politely decline. How much were you willing to do?",
  ],
  [
    "Magician",
    "Break a deadlock another way",
    "When discussion turned into an argument, you asked both sides to act out a customer’s problem, a technique from training. With an unfamiliar problem, do you often try a fresh perspective to turn things around?",
  ],
  [
    "Lover",
    "Set aside time together",
    "You cleared an afternoon for a visiting friend. Apart from rare visits, would you rearrange even a busy day for a dinner where you could really talk?",
  ],
  [
    "Jester",
    "Help everyone relax with a joke",
    "Friends laughed at your joke at a party. When conversation stalls and nobody asks you to liven things up, do you still enjoy finding a funny detail to put everyone at ease?",
  ],
  [
    "Everyperson",
    "Bring a newcomer in",
    "You added a first-time attendee to the group chat as part of your welcome duties. As an ordinary member of another group, do you notice who hasn’t had a chance to speak?",
  ],
  [
    "Innocent",
    "Give trust another chance",
    "A collaborator delivered late last time and you agreed to work together again. What alternatives did you have? With another suitable candidate, would you still trust them to keep their promise?",
  ],
  [
    "Rebel",
    "Suggest dropping an old rule",
    "Faced with duplicate forms, you proposed merging them. Once someone else took over the paperwork, did you still question the rule? Recall a change you proposed for someone else.",
  ],
] as const satisfies readonly (readonly [(typeof names)[number], string, string])[];

export const jung = {
  locale: "en",
  swipe: "Swipe to see the full comparison",
  hero: {
    breadcrumb: {
      home: { href: "/en", label: "Home" },
      tests: { href: "/en/tests", label: "Tests" },
      label: "Breadcrumb",
    },
    eyebrow: null,
    title: "Jungian Archetypes Test —",
    titleSuffix: { prefix: " ", text: "Explore all 12 roles" },
    subtitle: " and their trade-offs.",
    subtitlePlacement: "inside",
    intro:
      "Look at your everyday choices through four themes — stability, exploration, change and belonging — to see which roles you often take on and when a strength can work against you. Answer 48 self-report items without signing up. See all twelve scores and your leading roles for free. Each score uses a 0–100 scale with a midpoint of 50. You can also purchase a full report for this assessment.",
    secondaryCta: { label: "Explore all twelve archetypes", href: "#trio-exploration" },
    trustBadges: ["About 10 minutes", "No signup or email", "All twelve scores free"],
  },
  examples,
  chapters: [
    {
      number: "01",
      id: "trio-results",
      aliases: ["how-it-works"],
      question: "Why do people help for different reasons?",
      title: "What can the Jungian 12 Archetypes Test tell you?",
      lead: "A friend is opening a shop. You check foot traffic nearby while another friend helps sort out the first day’s shifts. You both help, but choose to spend your time differently. The test gives these differences names so you can see which roles keep drawing you in.",
      blocks: [plot("rolePreview")],
    },
    {
      number: "02",
      id: "what-is-jung",
      question: "What does this test measure?",
      title: "What are Jungian archetypes, and why twelve?",
      lead: "This self-report questionnaire uses roles to explore everyday choices. FermatMind’s 48 items ask you to recall the past three months and rate how closely you identify with descriptions of twelve roles, including Hero, Sage and Caregiver.",
      blocks: [plot("origins")],
    },
    {
      number: "03",
      id: "trio-exploration",
      aliases: ["archetypes", "trio-matrix-heading"],
      question: "Four motivations, twelve everyday choices",
      title: "How do the twelve archetypes differ in everyday life?",
      lead: "A colleague needs unexpected leave. Do you cover their shift, reorganize staffing or fix the error-prone handover form first? Four groups of three organize the archetypes by motivation. When a response feels familiar, ask when it helped and when it cost you. A high score alone can’t tell you whether you overused a strength.",
      blocks: [
        three(cards),
        links(
          { href: "#profiles", label: "Compare three score patterns" },
          { href: "#trio-method", label: "See a four-item scoring example" },
        ),
      ],
    },
    {
      number: "04",
      id: "trio-insight",
      aliases: ["trio-explorer-panel"],
      question: "Twelve choices in a weekend reading room",
      title: "How do the groups work? Can one action have several motives?",
      lead: "Imagine turning an unused classroom into a weekend reading room with your neighbors. Would you keep things running as usual or change the way they work? Would you explore on your own or bring everyone together? Borrowing from Mark and Pearson’s work on brand stories, we group the twelve roles into four sets of three. Only the individual archetypes receive scores.",
      blocks: [
        plot("classificationMatrix"),
        ...sceneGroups,
        note(
          "Should I add the three scores in each group?",
          "No. The four motives draw on Mark and Pearson’s brand storytelling framework. FermatMind’s 48 items yield twelve separate scores. In the public sample, Sage scores 87.5, Explorer 75 and Innocent 18.75 in the same group. Adding them would obscure the stronger tendencies to understand readers’ needs and try things firsthand.",
        ),
        links(sources[2], { label: "Theory and measurement evidence compared", href: "#jung-evidence" }),
      ],
    },
    {
      number: "05",
      id: "profiles",
      question: "Public sample · Reading scores",
      title: "What do your twelve archetype scores mean?",
      lead: "Each archetype has 4 items scored together on a 0–100 scale. At the midpoint of 50, your responses average 3. Higher scores reflect stronger agreement with a role’s descriptions this time. The public sample appears below from highest to lowest, with the top two highlighted. A Sage score of 87.5 gives no population ranking and doesn’t mean someone is 87.5% Sage.",
      blocks: [
        { ...three(sampleCards), variant: "scoreReadings" },
        plot("caseComparison"),
        note(
          "What can your lowest score tell you?",
          "Suppose Sage comes first and Hero last, as in the sample. Next time research keeps you from starting, write down the key fact you still need. Pick a small step you can try in ten minutes. Looking back, did you lack evidence or worry about getting it right the first time? A low score alone proves neither a lack of courage nor a suppressed need.",
        ),
      ],
    },
    {
      number: "06",
      id: "history",
      question: "Historical figures and the twelve Jungian archetypes",
      title: "Which role would you take first in the same situation?",
      lead: "A colleague keeps working late. Would you cover a shift or change the rotation first? The Caregiver notices who needs help. The Ruler notices a problem with the way work is assigned. These four groups of stories draw on the documented actions of eight historical figures. You might do both things. Which do you usually do first? These comparisons are for your own reflection. They can’t identify a historical figure’s archetype.",
      blocks: [
        { type: "portraits", layout: "archetypeCases", items: portraits },
        note(
          "If you do both, which step are you most likely to skip?",
          "You’ve covered three shifts for a colleague without suggesting a schedule change. Next time ask whether they need help tonight, then agree to review the schedule tomorrow. One role handles the immediate need, the other helps prevent a repeat.",
        ),
      ],
    },
    {
      number: "07",
      id: "trio-method",
      question: "Scoring method",
      title: "How is the Jungian 12 Archetypes Test scored?",
      lead: "Each of the twelve scores on FermatMind’s 48-item test comes from four responses. In the sample, Sage scores 87.5 and Explorer 75. A gap of 12.5 on the report comes from just 2 points between four-item totals. How do the numbers match up?",
      blocks: [
        plot("fourItemRange"),
        {
          type: "table",
          title: "Four-item totals and report scores",
          columns: ["Scale position", "Four sample responses", "Total", "Report score"],
          rows: [
            ["Minimum", "1, 1, 1, 1", "4", "0"],
            ["Midpoint", "3, 3, 3, 3", "12", "50"],
            ["Explorer", "4, 4, 3, 5", "16", "75"],
            ["Sage", "5, 4, 4, 5", "18", "87.5"],
            ["Maximum", "5, 5, 5, 5", "20", "100"],
          ],
        },
        {
          ...three(calculationCards),
          variant: "scoreReadings",
          title: "How did the twelve sample scores come about?",
          caption:
            "The scores come from the public sample. The four choices on each card illustrate how to check the math. They don’t reproduce original answers. Subtract 4 from the total and multiply by 6.25 to check each heading.",
        },
        links(
          { href: sample, label: "View the twelve-archetype sample" },
          { href: "#why-choose", label: "What does a 6.25-point gap tell you?" },
        ),
      ],
    },
    {
      number: "08",
      id: "contexts",
      question: "Retesting and life stages",
      title: "Why might a different archetype come first next time?",
      lead: "Your responsibilities, surroundings and the experiences you recall can all change between tests. Even if you identify just as strongly with a role, a shift in other scores can change its rank.",
      blocks: [
        plot("roleShift"),
        {
          ...three(retestCards),
          variant: "scoreReadings",
          title: "What should you check when each archetype score changes?",
          caption:
            "A fictional retest. Each card shows first and second scores from left to right, including the three in the chart above. Compare these possible explanations with your own experiences.",
        },
      ],
    },
    {
      number: "09",
      id: "jung-application",
      aliases: ["trio-scenario-heading", "trio-choice-heading"],
      question: "Everyday applications",
      title: "How can archetypes help you communicate at home, at work and when introducing yourself?",
      lead: "A colleague misses a deadline. Are you keen to take over to ease their load, solve a tough problem or get the schedule under control? One action may have several reasons. Each card starts with a specific incident. Find a familiar response, then put it into words the other person can respond to.",
      blocks: [
        plot("roleApplications"),
        {
          type: "table",
          collapsible: true,
          title: "Why do I rush to offer advice when my partner says work was exhausting?",
          columns: ["My first response", "What may matter", "What to ask", "What to try after listening"],
          rows: [
            [
              "Immediately organize their tasks",
              "The Caregiver wants to ease the load. The Ruler wants to restore order.",
              "“Would you like me to take something on or plan tomorrow with you?”",
              "If they just want rest, pause the planning. What’s still worrying you?",
            ],
            [
              "Ask how it all happened",
              "You might be looking for the cause, like the Sage, or trying to understand which moment hurt most, like the Lover.",
              "“Would you like to say more about that part? I can just listen.”",
              "Reflect their feelings back and wait for confirmation before discussing causes.",
            ],
            [
              "Distract them with a joke",
              "You might be trying to ease the tension, as the Jester would, or you might be unsure what to say.",
              "“I wanted to cheer you up. Did I interrupt?”",
              "If they want to continue, let them finish in their own words.",
            ],
          ],
        },
        {
          type: "table",
          collapsible: true,
          title: "Why do I want to take over when work falls behind?",
          columns: ["Situation", "Possible motives", "What you could say", "How to check"],
          rows: [
            [
              "A colleague misses two deadlines",
              "The Hero welcomes a challenge. The Ruler wants predictable handovers.",
              "“Which part is hardest? Shall we revise it together or agree on a deadline first?”",
              "Once the date is set, see if you still want to tackle the hard part yourself. The challenge may appeal in its own right.",
            ],
            [
              "An old process slows delivery",
              "The Rebel questions needless restrictions. The Creator wants a better tool.",
              "“Could we skip one duplicate entry for a week before deciding on a new form?”",
              "After removing the duplicate step, do you still want to design a tool?",
            ],
            [
              "An unfamiliar job appeals",
              "The Explorer wants a new environment. The Creator looks forward to making something independently.",
              "“Could I help with a whole assignment, from brief to delivery?”",
              "Once the novelty wears off, would you still revise the same piece repeatedly?",
            ],
          ],
        },
        {
          type: "table",
          collapsible: true,
          title:
            "Team roles and personal expression · How would you describe your contribution to the same project?",
          columns: [
            "Perspective",
            "Your part in the team",
            "Portfolio or presentation wording",
            "Details to include",
          ],
          rows: [
            [
              "Ruler · Set rules",
              "Make assignments traceable",
              "“Client feedback often got lost at handover. I put the owner and deadline on one sheet.”",
              "Who applied the rule? Did it duplicate paperwork?",
            ],
            [
              "Rebel · Change conventions",
              "Identify unnecessary constraints",
              "“I compared three duplicate approvals and suggested removing one first.”",
              "Which essential checks stayed?",
            ],
            [
              "Sage · Show evidence",
              "Explain conflicting data",
              "“The reports used different cutoff dates. I aligned the dates and checked the remaining gap.”",
              "Which differences remain unexplained?",
            ],
            [
              "Magician · Shift perspective",
              "Involve more people in decisions",
              "“I replaced speaking in turns with anonymous written suggestions and asked everyone to pick one worth trying.”",
              "Who started speaking? Whose idea got adopted?",
            ],
          ],
        },
        plot("toolChoice"),
        {
          type: "table",
          title: "What questions do these seven assessments answer?",
          columns: ["Assessment", "Focus", "Question to ask", "What to verify"],
          rows: [
            [
              "Jungian archetypes · 48 items",
              "Roles and motives",
              "What role do I usually take?",
              "Choices you actually made",
            ],
            [
              { label: "Enneagram · 105 items", href: "/en/tests/enneagram-personality-test-nine-types" },
              "Motives and concerns",
              "What do I fear losing most?",
              "Different reasons for similar behavior",
            ],
            [
              { label: "Big Five · 90 items", href: "/en/tests/big-five-personality-test-ocean-model" },
              "Continuous personality traits",
              "How organized am I typically?",
              "Consistency across situations",
            ],
            [
              { label: "MBTI · 93 / 144 items", href: "/en/tests/mbti-personality-test-16-personality-types" },
              "Cognitive preferences · Shared roots with the eight orientations of Jung’s cognitive functions, different interpretation",
              "How do I take in information and decide?",
              "Preferences versus actual skills",
            ],
            [
              "DISC · 60 items",
              "Behavioral style",
              "How do I move work forward with others?",
              "Influence of the team environment",
            ],
            [
              { label: "Holland · 60 items", href: "/en/tests/holland-career-interest-test-riasec" },
              "Career interests",
              "Which specific tasks do I enjoy?",
              "Time spent on those tasks at work",
            ],
            [
              { label: "Career94 · 94 items", href: "/en/tests/career-planning-and-work-style-test" },
              "Career choices",
              "Which directions should I try first?",
              "Pay, hours and entry requirements",
            ],
          ],
        },
        plot("careerPractice"),
        note(
          "A trial tells you more than a role name",
          "If Creator ranks high, try a task from your Holland interests for half an hour. Note when you want to continue and where you need help. Check pay, hours and entry requirements with Career94. Archetype scores can’t choose a career for you and are unsuitable for screening applicants or judging partner compatibility.",
        ),
      ],
    },
    {
      number: "10",
      id: "choose-version",
      tone: "dark",
      question: "From your answers to your report",
      title: "How do I take the Jungian 12 Archetypes Test?",
      lead: "Set aside about 10 minutes and recall everyday choices over the last three months. Read each statement and choose the closest of five options for your usual behavior. After 48 items, see all twelve scores free and explore which roles often appear together.",
      blocks: [
        {
          type: "cards",
          variant: "steps",
          columns: 3,
          items: [
            {
              title: "Recall a choice you could make freely",
              text: "Think about the choices you made for yourself at work, in your studies and in everyday life over the past three months. If something was required at work, compare it with a time you had a choice.",
              fields: [
                {
                  label: "Practice example",
                  text: "Your manager assigned you the hardest task last time. Would you still pick it if everyone chose freely?",
                },
              ],
            },
            {
              title: "Choose how well it usually fits",
              text: "The five options range from “Not at all like me” to “Very much like me.” Consider how well the whole statement describes you. If it varies by situation, think about the past three months overall. Choose “Somewhat like me” or either end of the scale when it fits. ",
              link: { label: "See scoring rules", href: "#trio-method" },
            },
            {
              title: "Read the pattern, then compare the leaders",
              text: "Each archetype has four items converted to a score from 0–100. Check how far apart all twelve scores are, then compare the two leading roles in the same situation.",
              fields: [
                {
                  label: "Sample report",
                  text: "In the public sample, Sage scores 87.5 and Explorer 75. When learning a skill, do you still want to try it yourself once you understand the principle? ",
                },
              ],
              link: { label: "Compare the public sample", href: sample },
            },
          ],
        },
        { type: "start", reassurance: "No signup · No email · All twelve scores free" },
      ],
    },
    {
      number: "11",
      id: "why-choose",
      aliases: ["why-choose-title"],
      question: "Measurement evidence and limits",
      title: "How accurate is this test? Reliability, validity and score gaps",
      lead: "FermatMind’s 48 items help you identify roles that fit your account of the past three months. This page provides no reliability or validity estimates for the English form and cannot give an accuracy rate. To assess consistency and distinguish similar motives, we need studies of this version in the people it is intended for.",
      blocks: [plot("discreteSteps")],
    },
    {
      number: "12",
      id: "jung-evidence",
      question: "What has research found?",
      title: "Can archetypes predict performance and job satisfaction?",
      lead: "The research listed here is insufficient to predict an individual’s job performance or satisfaction from archetype scores. One study found associations between archetypal themes and satisfaction with one’s own employability. Feeling able to find work, liking your current job and performing well are three different questions.",
      blocks: [
        plot("sourceScope"),
        {
          type: "cards",
          variant: "days",
          columns: 3,
          title: "Sage 87.5 × Explorer 75 · When should I stop researching?",
          caption:
            "This fictional teaching example uses public sample scores. The diary contains no real user records or evidence of effectiveness.",
          items: [
            {
              title: "Monday · A missed decision",
              text: "I insisted on three months of data before picking a pilot site. We finished the meeting without choosing a store. More analysis let me put off the risk of choosing poorly.",
            },
            {
              title: "Tuesday · A counterexample",
              text: "I found the stores counted foot traffic at different times. More information really could change this decision. Checking facts isn’t always procrastination.",
            },
            {
              title: "Wednesday · Set a limit",
              text: "I listed six questions. Only whether staff could back out during the trial would affect tomorrow’s test. I’ll check that first.",
            },
            {
              title: "Thursday · Try the Explorer role",
              text: "I gave myself 20 minutes to research, then took my sketch to the store. A staff member pointed out the button was too small. No report showed that.",
            },
            {
              title: "Friday · Try the Hero role",
              text: "I asked a colleague who opposed the last proposal to pick the hardest step. After talking, we changed just one button.",
            },
            {
              title: "Saturday · See the other side",
              text: "Choosing a hike, I wanted to compare ten travel diaries again. I checked weather and closures, then set out, leaving part of the route open.",
            },
            {
              title: "Sunday · Keep one decision rule",
              text: "The Sage helped me catch the different counting periods. Once I knew we could reverse the pilot, further checking became a delay. Before Monday’s meeting I’ll write down what evidence would change my mind. If I can’t answer, I’ll schedule a small reversible trial.",
            },
          ],
        },
      ],
    },
    {
      number: "13",
      id: "faq",
      aliases: ["assessment-faq", "trio-faq-heading"],
      question: "Taking the test and reading your report",
      title: "Jungian 12 Archetypes Test FAQ",
      lead: "Are you exploring your roles and motives or Jung’s eight cognitive functions? Check you have the right questionnaire, then learn about free results, ties and changes on retesting.",
      blocks: [],
    },
  ],
  faq: [
    {
      question: "What does the Jungian 12 Archetypes Test measure?",
      answer:
        "This 48-item self-report explores stability, exploration, change and belonging to help identify roles you’ve often taken in the past three months. A Sage might spot gaps in the evidence yet postpone action for one more source. Look for the cost of overusing a strength. Your answers can’t identify what Jung called the shadow.",
    },
    {
      question: "How long does it take? What’s free? Do I need a subscription?",
      answer:
        "Answer 48 items in about 10 minutes without registering or giving an email. You can see all twelve scores and the highest-ranking archetypes for free. For role combinations, risks of overuse and situational exercises, preview the public sample before deciding on a one-time purchase of the full report. No subscription is required. Neither version includes a clinical diagnosis.",
    },
    {
      question: "How do archetypes differ from the eight orientations of Jung’s cognitive functions? Is this the official PMAI?",
      answer:
        "Jung’s cognitive functions describe how you take in information and make judgments. The twelve archetypes focus on recurring roles in your life. Jung developed archetype theory. Pearson and others later developed the twelve-role framework. FermatMind wrote the original 48-item questionnaire in Chinese. You’re viewing the English version. Its items and scoring differ from the official 72-item PMAI, whose research findings don’t transfer directly to this test.",
    },
    {
      question: "Why do scores add up to more than 100? Is 50 average?",
      answer:
        "Each of the twelve archetypes can independently reach 100, so the sum can exceed 100. The scale midpoint is 50. Choosing the middle option on all four items or choosing 2, 3, 3 and 4 gives the same total of 12, which converts to 50. This number alone reveals neither your population standing nor where you identify especially strongly with the role.",
    },
    {
      question: "What if two roles tie for first or all twelve scores are close?",
      answer:
        "Compare the highest and lowest first. If the gap is at most 6.25, the report names no primary archetype. Start with something you did voluntarily recently. With a wider spread and two tied leaders, keep both interpretations. For a Sage–Explorer tie, recall having a reliable answer but still wanting to try for yourself.",
    },
    {
      question: "Can my MBTI type tell me my main archetype?",
      answer:
        "No. The four MBTI preference pairs have no one-to-one correspondence with the twelve role scores. Two people who both like to plan ahead may have different priorities. One wants clear responsibilities. The other wants teammates to have time to rest. When plans change suddenly, what do you most want to preserve? That tells you more than guessing from four letters.",
    },
    {
      question: "Why did my top score change after switching jobs?",
      answer:
        "A new job can change everyday tasks and the experiences you recall first. Leading a team and assigning work daily may raise your Ruler score. Compare each score across tests, then ask whether you still plan every activity on vacation. A single rank reversal can’t establish personality change or estimate reliability across repeated administrations.",
    },
    {
      question: "Can I choose a career or judge a relationship from these scores?",
      answer:
        "Use your scores to design a small experiment. They can’t establish job or partner fit alone. If Caregiver ranks high, mentor a newcomer and notice whether you enjoy solving problems, explaining methods or keeping someone company. Look at skills, duties and hours when choosing work. In relationships, ask whether your partner wants listening or help. Don’t let an archetype answer for them.",
    },
  ],
  closing: {
    title: "See which role you tend to take on and when it can get in your way",
    subtitle: "Answer 48 items in about 10 minutes and see your twelve-archetype profile free.",
    trustBadges: ["About 10 minutes", "No signup or email", "All twelve scores free"],
  },
} as const satisfies ArchetypeLandingContent;
