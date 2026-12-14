import { expect, it } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { score } from "@/components/questionnaires/mental122/score";
import catalog from "@/components/questionnaires/mental122/catalog.json";
import spec from "@/components/questionnaires/mental122/spec.json";

it("covers every age with actual five-choice answers and a unique shared image", () => {
  const reached = new Set<number>(), images = new Set<string>();
  expect(catalog.qs).toHaveLength(30);
  expect(catalog.rows).toHaveLength(122);
  expect(score(Array(30).fill("2"))).toEqual({ t:24, u:36, age:40 });
  expect(()=>score(["2"])).toThrow();
  expect(()=>score(Array(30).fill("5"))).toThrow();
  for(let t=0;t<=48;t++) for(let u=0;u<=72;u++){
    const left=[t,u];
    const answers=Array.from({length:30},(_,index)=>{
      const group=(spec[0] as number[]).includes(index+1)?0:1;
      const points=Math.min(4,left[group]);left[group]-=points;
      return String(index%2?points:4-points);
    });
    const result=score(answers);
    expect([result.t,result.u]).toEqual([t,u]);
    reached.add(result.age);
  }
  expect([...reached].sort((a,b)=>a-b)).toEqual(Array.from({length:122},(_,i)=>i+1));
  for(const age of reached){
    const [url]=catalog.art[String(age) as keyof typeof catalog.art];
    expect(url).toBe('/mental-age/cards/'+age+'.webp');
    images.add(createHash("sha256").update(readFileSync('public'+url)).digest("hex"));
    const row=catalog.rows[age-1];
    expect(row).toHaveLength(3);
    for(const locale of row) expect(locale.slice(0,4).filter(Boolean)).toHaveLength(4);
  }
  expect(images.size).toBe(122);
});
