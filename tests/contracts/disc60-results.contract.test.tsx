import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { DiscReport } from "@/components/disc60/DiscReport";
import { samples } from "@/components/disc60/samples";
import { discModel } from "@/components/disc60/model";
import { readings } from "@/components/disc60/readings";
import type { DiscPreviewId } from "@/components/result/disc/discPreviewProfiles";

it("preserves each existing identity while separating locked and full readings in all languages",()=>{
  expect(Object.keys(samples)).toHaveLength(15);
  for (const locale of ["en","zh","zh-TW"] as const) for (const [id,payload] of Object.entries(samples)) {
    expect(discModel.safeParse(payload).success).toBe(true);
    const full=renderToStaticMarkup(<DiscReport mode="full" locale={locale} payload={payload}/>);
    const free=renderToStaticMarkup(<DiscReport mode="free" locale={locale} payload={payload}/>);
    const chapters=readings(locale,id as DiscPreviewId);
    expect(chapters).toHaveLength(6);
    for(const ch of chapters){
      expect(full).toContain(ch.title);
      expect(free).not.toContain("<h2>"+ch.title);
      expect(ch.paragraphs.join(" ")).not.toMatch(/(?:相同次数|同分最高|並列|计数|計數|並列|equal counts|tied for|24 題|24 题)/i);
    }
    expect(free).toContain("/disc/results/"+id);
    expect(full).toContain(payload.scores_100.C.toFixed(1));
  }
});
it("rejects drift between the profile, score and raw values",()=>{
  const p=samples["tied-d-i"];
  for (const change of [{profile_id:"single-d"},{raw_sums:{...p.raw_sums,I:61}},{scores_100:{...p.scores_100,C:99}},{form_version:"1.0.0"}])
    expect(discModel.safeParse({...p,...change}).success).toBe(false);
});

it("separates exact ties from nearby scores in every language", () => {
  for (const [values, headings] of [
    [[60,60,50,40], ["同分最高","Joint highest","同分最高"]],
    [[60,60,57,40], ["得分接近","Close scores","得分接近"]],
    [[60,60,60,60], ["四项同分","All four scores are equal","四項同分"]],
    [[60,59,58,57], ["四个方向差距较小","Four closely spaced scores","四個方向分數接近"]],
  ] as const) {
    const axes = ["D","I","S","C"];
    const raw_sums = Object.fromEntries(axes.map((k,i)=>[k,values[i]]));
    const interpretation_leaders = axes.filter(k=>raw_sums[k]>=57);
    const payload = {...samples["single-d"], raw_sums, interpretation_leaders,
      exact_leaders:axes.filter(k=>raw_sums[k]===60),
      profile_id:"tied-"+interpretation_leaders.join("-").toLowerCase(),
      scores_100:Object.fromEntries(axes.map(k=>[k,(raw_sums[k]-15)*100/60]))};
    (["zh","en","zh-TW"] as const).forEach((locale,i)=>{
      const html=renderToStaticMarkup(<DiscReport mode="free" locale={locale} payload={payload}/>);
      expect(html).toContain(headings[i]);
      expect(html).not.toMatch(/[-−]0\.0\b/);
    });
  }
});
