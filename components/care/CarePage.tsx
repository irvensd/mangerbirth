import { CareArea } from "@/components/care/CareArea";
import { CareBooking } from "@/components/care/CareBooking";
import { CareCta } from "@/components/care/CareCta";
import { CareHero } from "@/components/care/CareHero";
import { CareIntro } from "@/components/care/CareIntro";
import { CareOfferings } from "@/components/care/CareOfferings";
import { CarePricing } from "@/components/care/CarePricing";
import { CareVisits } from "@/components/care/CareVisits";

export function CarePage() {
  return (
    <>
      <CareHero />
      <CareIntro />
      <CareArea />
      <CareOfferings />
      <CareVisits />
      <CarePricing />
      <CareBooking />
      <CareCta />
    </>
  );
}
