import Scores, { generateMetadata as scoresMetadata } from "@/app/(traditional)/zh-TW/tests/play/friendship-quiz/scores/page";
import Questions, { generateMetadata as questionsMetadata } from "@/app/(traditional)/zh-TW/tests/play/friendship-quiz/questions/page";
import HowToPlay, { generateMetadata as howToPlayMetadata } from "@/app/(traditional)/zh-TW/tests/play/friendship-quiz/how-to-play/page";
import Intro, { generateMetadata as introMetadata } from "@/app/(traditional)/zh-TW/tests/play/friendship-quiz/page";
import { createEntertainmentAdPage } from "@/lib/entertainment/adPage";

const ad = createEntertainmentAdPage({
  locale: "zh-TW",
  slug: "friendship-quiz",
  resources: { "how-to-play": { render: HowToPlay, metadata: howToPlayMetadata }, "questions": { render: Questions, metadata: questionsMetadata }, "scores": { render: Scores, metadata: scoresMetadata } },
  intro: { render: Intro, metadata: introMetadata },
});

export const generateMetadata = ad.generateMetadata;
export default ad.Page;
