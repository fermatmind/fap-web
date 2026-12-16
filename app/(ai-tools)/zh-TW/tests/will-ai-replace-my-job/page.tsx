import { JobPage } from "@/components/ai-suite/job45/JobPage";
import { aiRoute } from "@/components/ai-suite/route";
const { generateMetadata } = aiRoute("zh-TW", "will-ai-replace-my-job");
export { generateMetadata };
export default function Page() {
  return <JobPage locale="zh-TW" />;
}
