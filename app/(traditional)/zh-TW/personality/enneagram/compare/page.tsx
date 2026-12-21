import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/personality/enneagram/compare", "zh-TW");
export const generateMetadata = route.metadata;
export default route.page;
