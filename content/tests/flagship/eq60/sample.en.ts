import type { ProfilePair, SelfReportAxis, Three } from "../schema";

// Public EqSampleController example. Never read a visitor's attempt for this chart.
export const axes = [
  {
    code: "SA",
    name: "Self-awareness",
    raw: 58,
    score: 109,
    reverse: 4,
    band: "Relatively prominent",
    prompt: "When you hear “Give it another pass,” what do you feel first?",
    contrast: "Some people can tell disappointment from hurt. Others notice their shoulders tense up before they can say why.",
    check: "Name one feeling, then say what matters to you.",
  },
  {
    code: "ER",
    name: "Emotion regulation",
    raw: 47,
    score: 87,
    reverse: 6,
    band: "Developing",
    prompt: "You’ve just typed an angry message. Do you hit send?",
    contrast: "Some people save a draft and reply once they’ve cooled down. Others hit send before realizing they never asked for what they needed.",
    check: "The last time you paused, how did your reply change?",
  },
  {
    code: "EM",
    name: "Empathy",
    raw: 54,
    score: 101,
    reverse: 3,
    band: "Relatively steady",
    prompt: "What do you hear when a friend says, “Whatever”?",
    contrast: "You might ask if they’re tired or take them at their word and pick a place. Either way, check what they meant.",
    check: "Did you give them a chance to correct your guess?",
  },
  {
    code: "RM",
    name: "Relationship management",
    raw: 48,
    score: 89,
    reverse: 3,
    band: "Developing",
    prompt: "What if you both want to do things your own way?",
    contrast: "Some people talk through what each person needs before agreeing on a trial run. Others say yes just to end the argument.",
    check: "Can you both describe the same next step?",
  },
] as const satisfies readonly SelfReportAxis[];
export const pairs = [
  {
    tab: "Awareness & regulation",
    axes: [0, 1],
    title: "You notice you’re rushing others",
    assumption: "Does naming a feeling mean you can control your tone?",
    explanation: "Recognizing an emotion and adjusting your response are separate skills. The first stands out in this self-report.",
    example: "Standing in line, you realize you’re in a hurry just as you hear yourself rushing someone else.",
    check: "Next time you hear yourself speeding up, could you ask how long the wait will be?",
  },
  {
    tab: "Empathy & response",
    axes: [2, 3],
    title: "You understand, but speaking up is hard",
    assumption: "Does understanding someone settle a disagreement?",
    explanation: "Once you understand their concerns, you still need to say what you need and agree on who can do what.",
    example: "You know your roommate is studying hard for exams but haven’t mentioned that you need quiet at night.",
    check: "What could you ask for so you both know what to do tonight?",
  },
  {
    tab: "Self & others",
    axes: [0, 2],
    title: "You know how you feel. What about them?",
    assumption: "Does knowing your own feelings help you read someone else’s?",
    explanation: "Both scores come from your answers. Even a high self-rating leaves room to check your impression with the other person.",
    example: "You’re excited to celebrate, but your friend wants to head home early and rest.",
    check: "Could you ask, “Want to stay a little longer or call it a night?”",
  },
] as const satisfies Three<ProfilePair>;
export const bands = [
  { min: 55, label: "To explore" },
  { min: 85, label: "Developing" },
  { min: 93, label: "Relatively steady" },
  { min: 108, label: "Relatively prominent" },
  { min: 116, label: "Very prominent" },
];
export const first = {
  question: "I am very good at identifying the emotions I am feeling.",
  labels: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
  consent: "I understand this assessment is for self-reflection and personal growth only, and is not a medical diagnosis.",
};
