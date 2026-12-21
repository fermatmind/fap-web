import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/learn/riasec/realistic");
export const generateMetadata = route.metadata;
export default route.page;
