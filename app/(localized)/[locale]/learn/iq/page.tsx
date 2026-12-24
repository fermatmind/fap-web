import { atlasRoute } from "@/components/encyclopedia/atlas/Reader";
const route = atlasRoute("/learn/iq");
export const generateMetadata = route.metadata;
export default route.page;
