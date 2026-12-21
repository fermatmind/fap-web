import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/learn/eq/relationship-management", "zh-TW");
export const generateMetadata = route.metadata;
export default route.page;
