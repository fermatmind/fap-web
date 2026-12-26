import { expect,it,vi } from "vitest";
import { apiClient } from "@/lib/api-client";
import { startAttempt, fetchAttemptQuestions } from "@/lib/api/v0_3";
import { assessmentForms } from "@/lib/i18n/assessmentRelease";

vi.mock("@/lib/api-client", () => ({apiClient:{post:vi.fn(),get:vi.fn()},ApiError:class extends Error{}}));
vi.mock("@/lib/commerce/guestOwnership",()=>({careerGuestHeaders:()=>({})}));
vi.mock("@/lib/account/storage",()=>({saveOwnershipProof:vi.fn()}));

for (const product of Object.values(assessmentForms)) {
  const scaleCode=product.scale;
  if (!scaleCode) continue;
  for(const formCode of Object.keys(product.forms)) {
    it(formCode+" preserves language and revision across API requests",async()=>{
      const binding = {locale:"pt",release:"R1",formCode,anonId:"test"};
      const response = { ok:true,attempt_id:"a",locale:"pt",form_code:formCode,release:"R1",questions:{items:[]} };
      vi.mocked(apiClient.post).mockResolvedValueOnce(response);
      await startAttempt({...binding,scaleCode});
      expect(apiClient.post).toHaveBeenLastCalledWith("/v0.3/attempts/start",expect.objectContaining({locale:"pt",form_code:formCode,release:"R1"}),expect.anything());
      const read={...binding,attemptId:"a",index:0};
      vi.mocked(apiClient.get).mockResolvedValueOnce(response);
      await fetchAttemptQuestions(read);
      expect(apiClient.get).toHaveBeenLastCalledWith("/v0.3/attempts/a/questions?index=0&locale=pt&release=R1",expect.anything());
      for(const mismatch of [{release:"R2"},{locale:"en"},{form_code:"wrong"}]) {
        vi.mocked(apiClient.post).mockResolvedValueOnce({...response,...mismatch});
        await expect(startAttempt({...binding,scaleCode})).rejects.toThrow("ASSESSMENT_RELEASE_MISMATCH");
        vi.mocked(apiClient.get).mockResolvedValueOnce({...response,...mismatch});
        await expect(fetchAttemptQuestions(read)).rejects.toThrow("ASSESSMENT_RELEASE_MISMATCH");
      }
    });
  }
}
