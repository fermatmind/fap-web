import { z } from "zod";
import { findDiscPreviewProfile } from "../result/disc/discPreviewProfiles";

const axis = z.enum(["D","I","S","C"]);
const totals = z.number().int().min(15).max(75);
const score = z.number().min(0).max(100);
export const discModel = z.object({
  form_code:z.literal("disc_likert_60"),form_version:z.literal("2.0.0"),
  scoring_version:z.literal("disc_likert_v2.0.0"), mapping_version:z.literal("disc_topband_v1"),
  profile_id:z.string(),raw_sums:z.object({D:totals,I:totals,S:totals,C:totals}),
  scores_100:z.object({D:score,I:score,S:score,C:score}),
  exact_leaders:z.array(axis).min(1),interpretation_leaders:z.array(axis).min(1),
  quality:z.object({level:z.enum(["standard","review","low_information"])}),
}).refine(v=>{
  const p=findDiscPreviewProfile(v.profile_id);
  const max=Math.max(...Object.values(v.raw_sums));
  const set=(diff:number)=>axis.options.filter(k=>max-v.raw_sums[k]<=diff).join("");
  return !!p && p.leaders.join("")===set(3) && v.interpretation_leaders.join("")===set(3)
    && v.exact_leaders.join("")===set(0)
    && axis.options.every(k=>Math.abs(v.scores_100[k]-(v.raw_sums[k]-15)*100/60)<1e-6);
});
