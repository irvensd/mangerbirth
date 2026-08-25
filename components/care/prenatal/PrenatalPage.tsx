import { PostpartumSupport } from "@/components/care/prenatal/PostpartumSupport";
import { PrenatalAvailability } from "@/components/care/prenatal/PrenatalAvailability";
import { PrenatalBookingPolicy } from "@/components/care/prenatal/PrenatalBookingPolicy";
import { PrenatalCoaching } from "@/components/care/prenatal/PrenatalCoaching";
import { PrenatalComplement } from "@/components/care/prenatal/PrenatalComplement";
import { PrenatalCta } from "@/components/care/prenatal/PrenatalCta";
import { PrenatalFaq } from "@/components/care/prenatal/PrenatalFaq";
import { PrenatalHero } from "@/components/care/prenatal/PrenatalHero";
import { PrenatalPricing } from "@/components/care/prenatal/PrenatalPricing";
import { PrenatalSupport } from "@/components/care/prenatal/PrenatalSupport";
import { PrenatalVisitExperience } from "@/components/care/prenatal/PrenatalVisitExperience";

export function PrenatalPage() {
  return (
    <div data-page="prenatal-postpartum">
      <PrenatalHero />
      <PrenatalComplement />
      <PrenatalAvailability />
      <PrenatalSupport />
      <PostpartumSupport />
      <PrenatalVisitExperience />
      <PrenatalPricing />
      <PrenatalBookingPolicy />
      <PrenatalCoaching />
      <PrenatalFaq />
      <PrenatalCta />
    </div>
  );
}
