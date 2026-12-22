import archetypesNav from "@/content/tests/iq-master/archetypes-nav.zh.json";
import discNav from "@/content/tests/iq-master/disc-nav.zh.json";
import eqNav from "@/content/tests/iq-master/eq-nav.zh.json";
import enneagramNav from "@/content/tests/iq-master/enneagram-nav.zh.json";
import big5Nav from "@/content/tests/iq-master/big5-nav.zh.json";
import cognitiveNav from "@/content/tests/iq-master/cognitive-nav.zh.json";
import hollandNav from "@/content/tests/iq-master/holland-nav.zh.json";
import type { Edition } from "./schema";
import type { order } from "./order";
import { sections } from "./sections.zh";
import { guides } from "./guides.zh";

export const chinese = {
  // Career94 displays full chapter titles instead of short navigation labels.
  career: { navigation: {}, sections: sections.career, guide: guides.career },
  archetypes: { navigation: archetypesNav, sections: sections.archetypes, guide: guides.archetypes },
  disc: { navigation: discNav, sections: sections.disc, guide: guides.disc },
  eq: { navigation: eqNav, sections: sections.eq, guide: guides.eq },
  enneagram: { navigation: enneagramNav, sections: sections.enneagram, guide: guides.enneagram },
  big5: { navigation: big5Nav, sections: sections.big5, guide: guides.big5 },
  cognitive: { navigation: cognitiveNav, sections: sections.cognitive, guide: guides.cognitive },
  holland: { navigation: hollandNav, sections: sections.holland, guide: guides.holland },
} satisfies Record<keyof typeof order, Edition>;
