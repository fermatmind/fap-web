import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/learn/riasec/investigative");
export const generateMetadata = route.metadata;
export default route.page;
