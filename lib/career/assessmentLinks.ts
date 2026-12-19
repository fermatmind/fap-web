import { CAREER_ASSESSMENT_LANDING_PATH } from "./assessmentEntry";

export const testPaths = {
  riasec: "/tests/holland-career-interest-test-riasec",
  career: CAREER_ASSESSMENT_LANDING_PATH,
  mbti: "/tests/mbti-personality-test-16-personality-types",
  "big-five": "/tests/big-five-personality-test-ocean-model",
  enneagram: "/tests/enneagram-personality-test-nine-types",
  iq: "/tests/iq-test-intelligence-quotient-assessment",
  eq: "/tests/eq-test-emotional-intelligence-assessment",
  ai: "/tests/will-ai-replace-my-job",
} as const;

export const testLabels = {
  en: { mbti: "Explore my MBTI preferences", "big-five": "Explore my Big Five traits", enneagram: "Explore my Enneagram type", iq: "Try the reasoning test", eq: "Explore my emotional skills", ai: "Take the AI job impact test" },
  zh: { mbti: "了解我的 MBTI 偏好", "big-five": "查看我的大五人格特质", enneagram: "探索我的九型人格模式", iq: "测试我的推理能力", eq: "了解我的情绪能力", ai: "做 AI 职业替代测试" },
  "zh-TW": { mbti: "了解我的 MBTI 偏好", "big-five": "查看我的大五人格特質", enneagram: "探索我的九型人格模式", iq: "測試我的推理能力", eq: "了解我的情緒能力", ai: "做 AI 職業取代測驗" },
} as const;

export function isCareerAssessmentUrl(href?: string | null) {
  const path = href?.split(/[?#]/, 1)[0].replace(/^https:\/\/(?:www\.)?fermatmind\.com/u, "").replace(/^\/(en|zh|zh-TW)\//u, "/");
  return Object.values(testPaths).some(target => target === path);
}
