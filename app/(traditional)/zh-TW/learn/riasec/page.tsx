import { editionRoute } from "@/components/encyclopedia/atlas/Edition";

const route = editionRoute("/learn/riasec", "zh-TW");
export const generateMetadata = route.metadata;
export default route.page;
