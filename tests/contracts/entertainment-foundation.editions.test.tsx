import { expect, it } from "vitest";
import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { entertainmentActivityDefinitions } from "@/lib/entertainment/activityDefinitions";
import { isEditionTarget, usesCollectionCopy } from "@/components/entertainment/landing/foundation/admission";
import { foundationEnabled } from "@/components/entertainment/landing/foundation/rollout";
import { resolveSource } from "@/components/entertainment/landing/foundation/sources";
import { parseEdition, readEdition } from "@/components/entertainment/landing/foundation/editions";
import { NativeLanding } from "@/components/entertainment/landing/foundation/Native";
import assets from "@/components/entertainment/landing/foundation/copy/assets.json";
import galleries from "@/components/entertainment/landing/foundation/copy/collectionArt.json";

const samples = ["aesthetic-core-test", "temperament"];
const entries = [...new Set([...entertainmentActivityDefinitions.map(x => x.slug), "autobattler-playstyle-quiz"])];
it("isolates eligible languages, approved content and published routes", () => {
  for (const lang of ["en", "zh-TW"]) {
    const eligible = entries.filter(s => isEditionTarget(s, lang));
    expect(eligible).toHaveLength(125);
    expect(eligible.filter(s => usesCollectionCopy(s, "zh"))).toHaveLength(100);
    for (const slug of eligible) {
      expect(["questionnaire","story","game"]).toContain(resolveSource(slug,lang));
      expect(foundationEnabled(slug, "zh")).toBe(true);
      expect(isEditionTarget(slug, "zh")).toBe(false);
      expect(foundationEnabled(slug,lang)).toBe(true);
      const pack = readEdition(slug,lang)!;
      expect(pack.samples).toHaveLength(4);
      expect(pack.faq!.length).toBeGreaterThanOrEqual(2);
      expect(pack.scoring?.art).toBeDefined();
      const files = (value: unknown) => Array.from(JSON.stringify(value).matchAll(/"(?:src|mobile)":"([^"]+)"/g), m=>m[1]);
      if (lang === "en") {
        expect(files(pack)).toEqual(files(readEdition(slug,"zh-TW")));
        for (const file of files(pack)) expect(existsSync("public"+file),file).toBe(true);
      }
    }
  }
});
for (const slug of samples) {
  it("shares reviewed files and preserves chart values for " + slug, () => {
    const original = slug === "temperament" ? galleries.temperament.charts.zh
      : assets["zh/aesthetic-core-test"].scoring.art;
    const paths = ["en", "zh-TW"].map(lang => {
      const pack = readEdition(slug,lang)!;
      const art = pack.scoring!.art!;
      if (art.type !== "bars") throw Error("Expected a chart");
      expect(art.max).toBe(original.max);
      expect(art.rows.map(r=>r[1])).toEqual(original.rows.map(r=>r[1]));
      const files = Array.from(JSON.stringify(pack).matchAll(/"(?:src|mobile)":"([^"]+)"/g), m=>m[1]);
      for(const file of files) expect(existsSync("public"+file),file).toBe(true);
      expect(new Set(files).size).toBe(files.length);
      const html = renderToStaticMarkup(<NativeLanding data={{slug,lang,engine:"archetype",title:"Test",intro:"Intro"}}><button>Start</button></NativeLanding>);
      expect(html).toContain(pack.hero!.title);
      expect(html).toContain("FAQPage");
      const page = document.createElement("div");
      page.innerHTML = html;
      expect(page.querySelector(".questions details")).toBeTruthy();
      expect(page.querySelector(".closing .go")).toBeTruthy();
      expect(page.querySelector(".questions img, .questions ~ .width .ent-media, .closing img")).toBeNull();
      expect(html).toContain("ent-bars");
      expect(html.match(/data-ent-sample-choice=/g)).toHaveLength(4);
      return files;
    });
    expect(paths[0]).toEqual(paths[1]);
  });
}
it("rejects cross-language assets and guide destinations",()=>{
  const pack=readEdition("temperament","en")!;
  const image={type:"image",alt:"Test"};
  for(const folder of ["zh","zh-TW","../zh","shared/../zh"])
    expect(()=>parseEdition("temperament","en",{...pack,closing:{...image,src:"/images/entertainment/temperament/"+folder+"/sample.webp"}})).toThrow();
  expect(()=>parseEdition("temperament","zh-TW",pack)).toThrow();
});
