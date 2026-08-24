import { Fragment, type ReactNode } from "react";
import { AboutPreview } from "@/components/home/AboutPreview";
import { BirthSupportPreview } from "@/components/home/BirthSupportPreview";
import { CarePaths } from "@/components/home/CarePaths";
import { CarePhilosophy } from "@/components/home/CarePhilosophy";
import { EducationFeature } from "@/components/home/EducationFeature";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { NurturePreview } from "@/components/home/NurturePreview";
import { PrenatalFeature } from "@/components/home/PrenatalFeature";
import { Testimonials } from "@/components/home/Testimonials";
import { type HomeSectionId } from "@/content/home";
import { siteConfig, type SiteFeatures } from "@/content/site-config";
import { getEnabledHomeSections } from "@/lib/features";

const sectionRenderers: Record<HomeSectionId, () => ReactNode> = {
  hero: () => <Hero />,
  "care-paths": () => <CarePaths />,
  about: () => <AboutPreview />,
  philosophy: () => <CarePhilosophy />,
  "prenatal-postpartum": () => <PrenatalFeature />,
  "childbirth-education": () => <EducationFeature />,
  "birth-support": () => <BirthSupportPreview />,
  testimonials: () => <Testimonials />,
  nurture: () => <NurturePreview />,
  "final-cta": () => <FinalCTA />,
};

export function HomeSections({
  features = siteConfig.features,
}: {
  features?: SiteFeatures;
}) {
  const sections = getEnabledHomeSections(features);

  return (
    <>
      {sections.map((section) => (
        <Fragment key={section.id}>{sectionRenderers[section.id]()}</Fragment>
      ))}
    </>
  );
}
