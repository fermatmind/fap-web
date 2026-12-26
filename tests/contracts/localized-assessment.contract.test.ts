import { expect, it } from "vitest";
import { assessmentForms, resolveAssessmentRelease, startBinding, type AssessmentRelease } from "@/lib/i18n/assessmentRelease";
import { assessmentPaths, type AssessmentKey } from "@/lib/i18n/assessmentPaths";

const home = { object:"home", locale:"es", path:"/es", revision:"R1", source:"fixture", published:true, index:false, recommend:false } as const;
for (const object of Object.keys(assessmentForms) as AssessmentKey[]) {
  const product = assessmentForms[object];
  for (const [form,count] of Object.entries(product.forms)) {
    it(object + " " + form + " separates start, withdrawal, history and authorization", () => {
      const landing = { ...home, object, path: "/es" + assessmentPaths[object] };
      const pages = [home, landing];
      const key = { locale: home.locale, object, form };
      const first: AssessmentRelease = { ...key, count, questions:"q1", scoring:"s1", result:"f1", revision:"R1", newAttempt:true, oldRead:true };
      const resolve = (r: AssessmentRelease) => resolveAssessmentRelease(key,[r],pages);
      expect(resolve(first)).toEqual(first);
      expect(startBinding(first)).toEqual(product.scale ? {scale_code:product.scale,locale:"es",form_code:form,release:"R1"} : null);
      for (const partial of [[home], [landing], [home, {...landing,published:false}]]) {
        expect(resolveAssessmentRelease(key,[first],partial)).toBeNull();
      }
      for (const invalid of [{locale:"pt" as const},{count:0},{scoring:""},{result:""},{oldRead:false},{questions:""},{revision:""},{newAttempt:false}]) {
        expect(resolve({...first,...invalid})).toBeNull();
      }
      const old = {...first,newAttempt:false};
      const current = {...first,revision:"R2",questions:"q2"};
      expect(resolveAssessmentRelease(key,[old,current],pages)).toEqual(current);
      const read = {revision:"R1",authorized:true};
      expect(resolveAssessmentRelease(key,[old,current],[],read)).toEqual(old);
      expect(resolveAssessmentRelease(key,[old,current],[],{...read,authorized:false})).toBeNull();
      expect(resolveAssessmentRelease(key,[{...old,oldRead:false},current],[],read)).toBeNull();
      expect(resolveAssessmentRelease(key,[current],[],read)).toBeNull();
    });
  }
}
