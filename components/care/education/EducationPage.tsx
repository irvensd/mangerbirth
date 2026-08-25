import { EducationAvailability } from "@/components/care/education/EducationAvailability";
import { EducationCoaching } from "@/components/care/education/EducationCoaching";
import { EducationCoachingFits } from "@/components/care/education/EducationCoachingFits";
import { EducationCta } from "@/components/care/education/EducationCta";
import { EducationFaq } from "@/components/care/education/EducationFaq";
import { EducationHero } from "@/components/care/education/EducationHero";
import { EducationPricing } from "@/components/care/education/EducationPricing";
import { EducationTopics } from "@/components/care/education/EducationTopics";
import { EducationVideoCourse } from "@/components/care/education/EducationVideoCourse";
import { EducationWhy } from "@/components/care/education/EducationWhy";

export function EducationPage() {
  return (
    <div data-page="childbirth-education">
      <EducationHero />
      <EducationWhy />
      <EducationTopics />
      <EducationCoaching />
      <EducationCoachingFits />
      <EducationVideoCourse />
      <EducationAvailability />
      <EducationPricing />
      <EducationFaq />
      <EducationCta />
    </div>
  );
}
