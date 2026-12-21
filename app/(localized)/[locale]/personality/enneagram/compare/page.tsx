import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/personality/enneagram/compare");
export const generateMetadata = route.metadata;
export default route.page;
