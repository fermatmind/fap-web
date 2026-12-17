import { describe, expect, it } from "vitest";
import { catalog, counts, type Product } from "@/components/tests/master/catalog";
function layout(value:unknown):unknown {
  if(Array.isArray(value))return value.map(layout);
  if(value && typeof value==="object")return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,layout(v)]));
  if(typeof value==="string"&&!value.trim())throw new Error("Empty translation");
  return typeof value;
}
describe("IQ public landing master",()=>{
  it("matches every language to the same ten products and fields",()=>{
    expect(Object.keys(counts)).toHaveLength(10);
    for(const lang of Object.values(catalog)){
      expect(Object.keys(lang.products)).toEqual(Object.keys(counts));
      expect(layout(lang)).toEqual(layout(catalog.en));
      for(const k of Object.keys(counts) as Product[])expect(lang.products[k].example).toHaveLength(7);
      expect(lang.products.mbti.cards).toHaveLength(16);
    }
  });
});
