import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/learn/disc");
export const generateMetadata = route.metadata;
export default route.page;
