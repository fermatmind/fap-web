import Scores, { generateMetadata as scoresMetadata } from "@/app/(localized)/[locale]/tests/play/friendship-quiz/scores/page";
import Questions, { generateMetadata as questionsMetadata } from "@/app/(localized)/[locale]/tests/play/friendship-quiz/questions/page";
import HowToPlay, { generateMetadata as howToPlayMetadata } from "@/app/(localized)/[locale]/tests/play/friendship-quiz/how-to-play/page";
import FriendshipDesignLayout from "@/app/(localized)/[locale]/tests/play/friendship-quiz/layout";
import Intro, { generateMetadata as introMetadata } from "@/app/(localized)/[locale]/tests/play/friendship-quiz/page";
import Take, { generateMetadata as takeMetadata } from "@/app/(localized)/[locale]/tests/play/friendship-quiz/take/page";
import { createEntertainmentAdPage } from "@/lib/entertainment/adPage";

const ad = createEntertainmentAdPage({
  slug: "friendship-quiz",
  resources: { "how-to-play": { render: HowToPlay, metadata: howToPlayMetadata }, "questions": { render: Questions, metadata: questionsMetadata }, "scores": { render: Scores, metadata: scoresMetadata } },
  intro: { render: async props => <FriendshipDesignLayout>{await Intro(props)}</FriendshipDesignLayout>, metadata: introMetadata },
  take: { render: async props => <FriendshipDesignLayout>{await Take(props)}</FriendshipDesignLayout>, metadata: takeMetadata },
});

export const generateMetadata = ad.generateMetadata;
export default ad.Page;
