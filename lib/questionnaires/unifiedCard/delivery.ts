const productionSite = "https://fermatmind.com";
const configuredSite = process.env.NEXT_PUBLIC_SITE_URL;

export const cardRenderOrigin = "https://cards.fermatmind.com";
export const cardRenderPath = "/v1/card-preview";
export const productionCardDelivery = configuredSite === productionSite;
export const unifiedResultEnabled = process.env.NEXT_PUBLIC_UNIFIED_FIVE_RESULT_CARDS === "1";

export function cardDeliveryUrl(origin: string) {
  return origin === productionSite
    ? cardRenderOrigin + cardRenderPath
    : "/api/entertainment-card-preview";
}
