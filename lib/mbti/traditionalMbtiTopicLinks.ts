import type { AnswerSurfaceViewModel } from "@/lib/answer/answerSurface";

/**
 * Verified zh-TW equivalents for the legacy Simplified-Chinese targets rendered
 * by /zh-TW/topics/mbti. The ENFP and INFJ links introduce growth exercises, while
 * ENTP introduces career exploration. Keep these mappings local to this topic.
 */
export const TRADITIONAL_MBTI_TOPIC_HREF_MAP: Readonly<Record<string, string>> = {
  "/zh/career/recommendations": "/zh-TW/career/recommendations",
  "/zh/personality/entp#entp-career-exploration": "/zh-TW/personality/entp#work_style",
  "/zh/career/guides/from-mbti-to-job-fit": "/zh-TW/career/guides/from-mbti-to-job-fit",
  "/zh/personality": "/zh-TW/personality",
  "/zh/personality/infj-a": "/zh-TW/personality/infj-a",
  "/zh/personality/estp-a": "/zh-TW/personality/estp-a",
  "/zh/articles/mbti-growth-guide": "/zh-TW/articles/mbti-growth-guide",
  "/zh/personality/istj-a": "/zh-TW/personality/istj-a",
  "/zh/personality/isfj-a": "/zh-TW/personality/isfj-a",
  "/zh/articles/mbti-narrative-portrait": "/zh-TW/articles/mbti-narrative-portrait",
  "/zh/personality/enfp#enfp-career-exploration": "/zh-TW/personality/enfp#growth_edges",
  "/zh/personality/infj#infj-career-exploration": "/zh-TW/personality/infj#growth_edges",
  "/zh/tests/disc-behavioral-style-test": "/zh-TW/tests/disc-behavioral-style-test",
  "/zh/topics/mbti": "/zh-TW/topics/mbti",
};

export function localizeTraditionalMbtiTopicHref(href: string): string {
  return TRADITIONAL_MBTI_TOPIC_HREF_MAP[href] ?? href;
}

export function localizeTraditionalMbtiAnswerSurface(
  surface: AnswerSurfaceViewModel
): AnswerSurfaceViewModel {
  const mapHref = (href: string | null) =>
    typeof href === "string" ? localizeTraditionalMbtiTopicHref(href) : href;

  return {
    ...surface,
    summaryBlocks: surface.summaryBlocks.map((block) => ({ ...block, href: mapHref(block.href) })),
    compareBlocks: surface.compareBlocks.map((block) => ({ ...block, href: mapHref(block.href) })),
    sceneSummaryBlocks: surface.sceneSummaryBlocks.map((block) => ({ ...block, href: mapHref(block.href) })),
    nextStepBlocks: surface.nextStepBlocks.map((block) => ({ ...block, href: mapHref(block.href) })),
  };
}
