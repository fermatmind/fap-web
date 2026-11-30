import page0 from "@/core-encyclopedia-kb/entities/career-planning/learn/career-change-risk-ladder.en.json";
import page1 from "@/core-encyclopedia-kb/entities/career-planning/learn/career-change-risk-ladder.zh-TW.json";
import page2 from "@/core-encyclopedia-kb/entities/career-planning/learn/career-change-risk-ladder.zh.json";
import page3 from "@/core-encyclopedia-kb/entities/enneagram/types/type-4.en.json";
import page4 from "@/core-encyclopedia-kb/entities/enneagram/types/type-4.zh-TW.json";
import page5 from "@/core-encyclopedia-kb/entities/enneagram/types/type-4.zh.json";
import page6 from "@/core-encyclopedia-kb/entities/enneagram/wings/4w5.en.json";
import page7 from "@/core-encyclopedia-kb/entities/enneagram/wings/4w5.zh-TW.json";
import page8 from "@/core-encyclopedia-kb/entities/enneagram/wings/4w5.zh.json";
import page9 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/caregiver.en.json";
import page10 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/caregiver.zh-TW.json";
import page11 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/caregiver.zh.json";
import page12 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/sage.en.json";
import page13 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/sage.zh-TW.json";
import page14 from "@/core-encyclopedia-kb/entities/jung-archetypes/archetypes/sage.zh.json";
import page15 from "@/core-encyclopedia-kb/entities/jung-archetypes/overview.en.json";
import page16 from "@/core-encyclopedia-kb/entities/jung-archetypes/overview.zh-TW.json";
import page17 from "@/core-encyclopedia-kb/entities/jung-archetypes/overview.zh.json";
import page18 from "@/core-encyclopedia-kb/entities/riasec/combos/sia.en.json";
import page19 from "@/core-encyclopedia-kb/entities/riasec/combos/sia.zh-TW.json";
import page20 from "@/core-encyclopedia-kb/entities/riasec/combos/sia.zh.json";
import page21 from "@/core-encyclopedia-kb/entities/riasec/singles/s.en.json";
import page22 from "@/core-encyclopedia-kb/entities/riasec/singles/s.zh-TW.json";
import page23 from "@/core-encyclopedia-kb/entities/riasec/singles/s.zh.json";
import zhus from "@/core-encyclopedia-kb/evidence-shards/zh/us.2026-11.json";
import zhtw from "@/core-encyclopedia-kb/evidence-shards/zh/tw.2026-11.json";
import zhcn from "@/core-encyclopedia-kb/evidence-shards/zh/cn.2026-11.json";
import zhTWus from "@/core-encyclopedia-kb/evidence-shards/zh-TW/us.2026-11.json";
import zhTWtw from "@/core-encyclopedia-kb/evidence-shards/zh-TW/tw.2026-11.json";
import zhTWcn from "@/core-encyclopedia-kb/evidence-shards/zh-TW/cn.2026-11.json";
import enus from "@/core-encyclopedia-kb/evidence-shards/en/us.2026-11.json";
import entw from "@/core-encyclopedia-kb/evidence-shards/en/tw.2026-11.json";
import encn from "@/core-encyclopedia-kb/evidence-shards/en/cn.2026-11.json";

export const localizedSeedFiles: Record<string, unknown> = {
  "career-change-risk-ladder:en": page0,
  "career-change-risk-ladder:zh-TW": page1,
  "career-change-risk-ladder:zh": page2,
  "type-4:en": page3,
  "type-4:zh-TW": page4,
  "type-4:zh": page5,
  "4w5:en": page6,
  "4w5:zh-TW": page7,
  "4w5:zh": page8,
  "caregiver:en": page9,
  "caregiver:zh-TW": page10,
  "caregiver:zh": page11,
  "sage:en": page12,
  "sage:zh-TW": page13,
  "sage:zh": page14,
  "overview:en": page15,
  "overview:zh-TW": page16,
  "overview:zh": page17,
  "sia:en": page18,
  "sia:zh-TW": page19,
  "sia:zh": page20,
  "s:en": page21,
  "s:zh-TW": page22,
  "s:zh": page23,
};

export const staticEvidenceShards = {
  "zh": { us: zhus, tw: zhtw, cn: zhcn },
  "zh-TW": { us: zhTWus, tw: zhTWtw, cn: zhTWcn },
  "en": { us: enus, tw: entw, cn: encn },
};
