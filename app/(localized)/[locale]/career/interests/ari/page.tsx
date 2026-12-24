import { editionRoute } from "@/components/encyclopedia/atlas/Edition";

const route = editionRoute("/career/interests/ari");
export const generateMetadata = route.metadata;
export default route.page;
