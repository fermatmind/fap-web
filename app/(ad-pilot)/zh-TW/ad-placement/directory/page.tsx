import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Directory from "@/app/(traditional)/zh-TW/tests/play/page";
import { EntertainmentAutoAds } from "@/components/entertainment/EntertainmentDisplayAd";
import { AD_PLACEMENT_HEADER } from "@/lib/entertainment/adPlacement";

export { metadata } from "@/app/(traditional)/zh-TW/tests/play/page";

export default async function Page() {
  const request = await headers();
  if (!request.has(AD_PLACEMENT_HEADER)) notFound();
  const nonce = request.get("x-nonce");
  return <>
    <Directory />
    {nonce && <EntertainmentAutoAds nonce={nonce} />}
  </>;
}
