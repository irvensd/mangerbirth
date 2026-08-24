import { siteImages } from "@/content/images";
import { siteConfig, type FeatureKey, type SiteFeatures } from "@/content/site-config";
import { filterByFeature } from "@/lib/features";

export type CarePath = {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: {
    src: string;
    alt: string;
  };
  href: string;
  feature?: FeatureKey;
};

const carePaths: CarePath[] = [
  {
    id: "prenatal-postpartum",
    number: "01",
    title: "Prenatal + Postpartum",
    description: "Support through pregnancy and the weeks that follow.",
    ctaLabel: "Explore",
    href: "/care/prenatal-postpartum",
    image: siteImages.prenatal,
  },
  {
    id: "childbirth-education",
    number: "02",
    title: "Childbirth Education",
    description: "Preparation for labor, birth, and early postpartum.",
    ctaLabel: "Explore",
    href: "/care/childbirth-education",
    image: siteImages.education,
  },
  {
    id: "birth-support",
    number: "03",
    title: "Birth Support Network",
    description: "Matching with a doula through a dedicated network.",
    ctaLabel: "Learn more",
    href: "/birth-support",
    feature: "birthSupportNetwork",
    image: siteImages.heroDetail,
  },
  {
    id: "nurture",
    number: "04",
    title: "Nurture Shop",
    description: "Digital and physical offerings for the care journey.",
    ctaLabel: "Discover",
    href: "/nurture",
    feature: "nurtureShop",
    image: siteImages.heroPortrait,
  },
];

export function getCarePaths(
  features: SiteFeatures = siteConfig.features,
): CarePath[] {
  return filterByFeature(carePaths, features).map((path, index) => ({
    ...path,
    number: String(index + 1).padStart(2, "0"),
  }));
}
