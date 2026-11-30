export const RIASEC_DIMENSIONS = ["R", "I", "A", "S", "E", "C"] as const;
export type RiasecCode = typeof RIASEC_DIMENSIONS[number];
export type ExposureTier = "broad_mainstream" | "specialized_track" | "unclassified";

type Facet = {
  text: string;
  status: "已证实" | "待确认" | "冲突待查";
  basis: { current_item_id: string; source_ids: string[]; source_item_id?: string };
};

export type Career94Occupation = {
  canonical_slug: string;
  wave: 1 | 2 | 3;
  recommend_alias_of?: string;
  tasks_status?: "missing_in_current";
  display_name_zh: string;
  major_categories: string[];
  scene_cluster: string | null;
  exposure_tier: ExposureTier;
  metadata_source: string;
  comparison_facets: { tasks: Facet[]; work_style: Facet[]; work_conditions: Facet[] };
} & ({ card_depth: "standard" } | {
  card_depth: "deep";
  micro_trial: { title: string; instruction: string; reflection_prompt: string };
  free_task_card: { first_verification_question: string };
  jd_check_questions: string[];
});

export type Career94Entry = "open" | "major_bound" | "advanced";

export type Career94Recommendation = {
  activities: readonly RiasecCode[];
  basis: string;
  experience: readonly ("analysis" | "making" | "support" | "business" | "operations")[];
  tier: Exclude<ExposureTier, "unclassified">;
  work: readonly ("desk" | "equipment" | "field" | "external")[];
  entry: Career94Entry;
  hasLocalEntrySample?: boolean;
  microProfileCompleteness?: number;
};

export type Career94Candidate = Career94Occupation & {
  slug: string;
  scene_cluster: string;
  recommendation?: Career94Recommendation;
};

export type Career94MicroProfile = {
  plain_summary: string;
  cn_search_terms: string[];
  search_evidence?: string;
  rewarding_part?: string;
  draining_part?: string;
  starter_project?: { skill_gap: string; artifact: string; instruction?: string; check: string };
  entry_requirement_note: { text: string; source?: string; status: "sample" | "pending" };
  skills: string[];
  tradeoff?: string;
};

export type Career94Figure = {
  id: string;
  name_zh: string;
  field_zh: string;
  href: string;
  matches: { canonical_slug: string; scene_cluster: string; basis: string }[];
  work?: string;
  context?: string;
};

export type Career94Archetype = {
  id: string;
  name_zh: string;
  name_en: string;
  copy_status: "pending" | "ready";
  illustration_status: "pending" | "ready";
  illustration: string;
};
