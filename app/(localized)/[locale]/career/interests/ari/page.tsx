import { interestReader } from "@/components/encyclopedia/atlas/interestReader";
import { editionRoute } from "@/components/encyclopedia/atlas/Edition";
import { CareerInterestPilotPage, careerInterestPilotMetadata } from "@/components/career/CareerInterestPilotPage";

const route = editionRoute("/career/interests/ari");

type Props = { params: Promise<{ locale: string }> };

export function generateMetadata({ params }: Props) {
  return interestReader(() => route.metadata({ params }), () => careerInterestPilotMetadata(params, "ari"));
}

export default function Page({ params }: Props) {
  return interestReader(() => route.page({ params }), () => CareerInterestPilotPage({ params, code: "ari" }));
}
